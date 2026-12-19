import { activeSeconds, type Course } from '../exercises/courses'
import { create } from 'zustand'
import { Training } from '../engine/training'
import { countdownTick, guide, speak, silence, unlock } from '../engine/audio'
import { eyeRest } from '../exercises/eyeRest'
import { persistSession, restoreSession } from '../storage/session'
import { recordCompletion } from './stats'
import { loadMusic, stopMusic, syncMusic } from '../engine/music'

let audio: AudioContext | undefined

const restored = restoreSession()
let session = restored ? new Training(restored, restored.course) : undefined
let timer: number | undefined
let lastCheckpoint = -1
let userVolume: number | undefined

function view() {
  if (!session) return null
  const { status, stage, elapsed, countdown, active } = session
  return { course: session.course, status, stage, elapsed, countdown, active }
}

export const useTraining = create(() => ({
  player: view(),
  audioWarning: false,
  storageWarning: false,
  musicEnabled: true,
  volume:
    restored && 'defaultVolume' in restored.course
      ? restored.course.defaultVolume
      : 0.35,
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
  if ('volume' in settings) userVolume = settings.volume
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
  const { course, status, elapsed, sessionId, stage, active } = session
  const previous = useTraining.getState().player
  let storageWarning = useTraining.getState().storageWarning
  if (status === 'completed') {
    const saved = recordCompletion({
      sessionId,
      courseId: course.id,
      version: course.version,
      completedAt: new Date().toISOString(),
      activeSeconds: activeSeconds(course),
    })
    persistSession(session, true)
    storageWarning = !saved
    if (course === eyeRest)
      guide(course.finish, course.stages.length + 1, audioWarning)
  } else {
    const second = Math.floor(elapsed / 1000)
    if (!active || second !== lastCheckpoint) {
      storageWarning = !persistSession(session)
      lastCheckpoint = second
    }
    if (!active) silence()
    else {
      if (
        course.preparationCue &&
        status === 'countdown' &&
        (previous?.status !== 'countdown' ||
          previous.countdown !== session.countdown)
      ) {
        countdownTick(audioWarning)
      }
      if (
        'scene' in stage &&
        status === 'playing' &&
        (previous?.status !== 'playing' || previous.stage !== stage)
      ) {
        guide(stage.cue, eyeRest.stages.indexOf(stage) + 1, audioWarning)
      }
      timer = window.setTimeout(
        () => {
          session?.tick(performance.now())
          update()
        },
        course === eyeRest ? 100 : 20,
      )
    }
  }
  useTraining.setState({ player: view(), storageWarning })
}

export function start(course: Course = session?.course ?? eyeRest) {
  session ??= new Training(undefined, course)
  if (session.course !== course) return
  if (session.active || session.status === 'completed') return
  useTraining.setState({
    audioWarning: false,
    volume:
      userVolume ?? ('defaultVolume' in course ? course.defaultVolume : 0.35),
  })
  audio = unlock(interrupt, audioWarning)
  useTraining.setState({ musicFailed: !audio })
  const current = session
  if (audio)
    void loadMusic(audio, course.track).catch(() => {
      if (current === session) useTraining.setState({ musicFailed: true })
    })
  session.start(performance.now())
  if (course.preparationCue) speak(course.preparationCue, audioWarning)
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
