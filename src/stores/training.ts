import { create } from 'zustand'
import { Training } from '../engine/training'
import { countdownTick, guide, speak, silence, unlock } from '../engine/audio'
import { eyeRest } from '../exercises/eyeRest'
import { persistSession, restoreSession } from '../storage/session'
import { recordCompletion } from './stats'
import { loadMusic, stopMusic, syncMusic } from '../engine/music'

let audio: AudioContext | undefined

const restored = restoreSession()
let session = restored ? new Training(restored) : undefined
let timer: number | undefined
let lastCheckpoint = -1

function view() {
  if (!session) return null
  const { status, stage, elapsed, countdown, active } = session
  return { status, stage, elapsed, countdown, active }
}

export const useTraining = create(() => ({
  player: view(),
  audioWarning: false,
  storageWarning: false,
  musicEnabled: true,
  volume: 0.35,
  musicFailed: false,
}))

function applyMusic() {
  const { musicEnabled, volume, musicFailed } = useTraining.getState()
  if (!audio || session?.status !== 'playing' || !musicEnabled || musicFailed) {
    stopMusic()
    return
  }
  try {
    syncMusic(audio, session.elapsed / 1000, volume)
  } catch {
    stopMusic()
    useTraining.setState({ musicFailed: true })
  }
}

export function changeMusic(
  settings: { volume: number } | { musicEnabled: boolean },
) {
  useTraining.setState(settings)
  applyMusic()
}

function audioWarning() {
  useTraining.setState({ audioWarning: true })
}

function update() {
  clearTimeout(timer)
  if (!session) return
  applyMusic()
  const { status, elapsed, sessionId, stage, active } = session
  const previous = useTraining.getState().player
  let storageWarning = useTraining.getState().storageWarning
  if (status === 'completed') {
    const saved = recordCompletion({
      sessionId,
      courseId: eyeRest.id,
      version: eyeRest.version,
      completedAt: new Date().toISOString(),
      activeSeconds: eyeRest.duration,
    })
    persistSession(session, true)
    storageWarning = !saved
    guide(eyeRest.finish, eyeRest.stages.length + 1, audioWarning)
  } else {
    const second = Math.floor(elapsed / 1000)
    if (!active || second !== lastCheckpoint) {
      storageWarning = !persistSession(session)
      lastCheckpoint = second
    }
    if (!active) silence()
    else {
      if (
        status === 'countdown' &&
        (previous?.status !== 'countdown' ||
          previous.countdown !== session.countdown)
      ) {
        countdownTick(audioWarning)
      }
      if (
        status === 'playing' &&
        (previous?.status !== 'playing' || previous.stage !== stage)
      ) {
        guide(stage.cue, eyeRest.stages.indexOf(stage) + 1, audioWarning)
      }
      timer = window.setTimeout(() => {
        session?.tick(performance.now())
        update()
      }, 100)
    }
  }
  useTraining.setState({ player: view(), storageWarning })
}

export function start() {
  session ??= new Training()
  if (session.active || session.status === 'completed') return
  useTraining.setState({ audioWarning: false })
  audio = unlock(interrupt, audioWarning)
  useTraining.setState({ musicFailed: !audio })
  const current = session
  if (audio)
    void loadMusic(audio).catch(() => {
      if (current === session) useTraining.setState({ musicFailed: true })
    })
  session.start(performance.now())
  speak(eyeRest.preparationCue, audioWarning)
  lastCheckpoint = -1
  update()
}

export function pause(interrupted = false) {
  if (!session?.active) return
  session.pause(performance.now(), interrupted)
  update()
}

function interrupt() {
  pause(true)
}

export function exit() {
  stopMusic()
  clearTimeout(timer)
  silence()
  if (session) {
    session.abort()
    persistSession(session, true)
  }
  session = undefined
  useTraining.setState({
    player: null,
    storageWarning: false,
    audioWarning: false,
  })
}

export function observeInterruptions() {
  function visibility() {
    if (document.hidden) interrupt()
  }
  window.addEventListener('pagehide', interrupt)
  document.addEventListener('visibilitychange', visibility)
  return () => {
    window.removeEventListener('pagehide', interrupt)
    document.removeEventListener('visibilitychange', visibility)
  }
}
