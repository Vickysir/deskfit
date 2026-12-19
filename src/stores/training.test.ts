import { neckShoulder } from '../exercises/neckShoulder'
import { anklePump } from '../exercises/anklePump'
import { expect, it, vi, afterEach, beforeEach } from 'vitest'
import {
  useTraining,
  start,
  pause,
  exit,
  observeInterruptions,
} from './training'
import * as audio from '../engine/audio'
import { eyeRest } from '../exercises/eyeRest'
import { readStats } from '../storage/completions'
import { restoreSession } from '../storage/session'

beforeEach(() => {
  vi.useFakeTimers()
  const data = new Map<string, string>()
  vi.stubGlobal('window', Object.assign(new EventTarget(), { setTimeout }))
  vi.stubGlobal('document', new EventTarget())
  vi.stubGlobal('localStorage', {
    get length() {
      return data.size
    },
    key: (index: number) => Array.from(data.keys())[index] ?? null,
    getItem: (key: string) => data.get(key) ?? null,
    removeItem: (key: string) => data.delete(key),
    setItem: (key: string, value: string) => data.set(key, value),
  })
})
afterEach(() => {
  exit()
  vi.restoreAllMocks()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

it('speaks once per preparation and ticks once per countdown number', () => {
  const tick = vi.spyOn(audio, 'countdownTick')
  const speak = vi.spyOn(audio, 'speak')
  const guide = vi.spyOn(audio, 'guide')
  start()
  vi.advanceTimersByTime(900)
  expect(tick).toHaveBeenCalledTimes(1)
  pause()
  vi.advanceTimersByTime(4000)
  expect(tick).toHaveBeenCalledTimes(1)
  start()
  expect(speak).toHaveBeenCalledTimes(2)
  expect(speak).toHaveBeenLastCalledWith(
    eyeRest.preparationCue,
    expect.any(Function),
  )
  for (const remaining of [3, 2, 1]) {
    expect(useTraining.getState().player?.countdown).toBe(remaining)
    expect(tick).toHaveBeenCalledTimes(5 - remaining)
    expect(guide).not.toHaveBeenCalled()
    vi.advanceTimersByTime(1000)
  }
  expect(tick).toHaveBeenCalledTimes(4)
  expect(guide).toHaveBeenCalledTimes(1)
})

it('can finish once without audio, clears the snapshot and updates stats', () => {
  start()
  expect(useTraining.getState().audioWarning).toBe(true)
  vi.advanceTimersByTime(62900)
  expect(readStats()?.count).toBe(0)
  vi.advanceTimersByTime(100)
  expect(useTraining.getState().player?.status).toBe('completed')
  expect(restoreSession()).toBeUndefined()
  expect(readStats()?.count).toBe(1)
  start()
  vi.advanceTimersByTime(65000)
  expect(readStats()?.count).toBe(1)
})

it('checkpoints on pagehide and never resumes or records on its own', () => {
  const stop = observeInterruptions()
  start()
  vi.advanceTimersByTime(8000)
  window.dispatchEvent(new Event('pagehide'))
  expect(restoreSession()?.elapsed).toBe(5000)
  vi.advanceTimersByTime(80000)
  expect(useTraining.getState().player?.status).toBe('interrupted')
  exit()
  expect(restoreSession()).toBeUndefined()
  expect(readStats()?.count).toBe(0)
  stop()
})

it('restores EP02 in the stagger, completes without audio and counts both courses', () => {
  start(anklePump)
  vi.advanceTimersByTime(54000)
  pause(true)
  expect(restoreSession()).toMatchObject({ course: anklePump, elapsed: 51000 })
  vi.advanceTimersByTime(30000)
  start()
  vi.advanceTimersByTime(3000)
  expect(useTraining.getState().player?.elapsed).toBe(51000)
  vi.advanceTimersByTime(28980)
  expect(readStats()?.count).toBe(0)
  vi.advanceTimersByTime(20)
  expect(restoreSession()).toBeUndefined()
  expect(readStats()?.totalMinutes).toBe(80 / 60)
  exit()
  start()
  vi.advanceTimersByTime(63000)
  expect(readStats()).toMatchObject({ count: 2, totalMinutes: 140 / 60 })
})

it('plays EP03 preparation cues, resumes the coda, and saves only movement time', () => {
  const speak = vi.spyOn(audio, 'speak')
  const guide = vi.spyOn(audio, 'guide')
  const stop = observeInterruptions()
  const tick = vi.spyOn(audio, 'countdownTick')
  start(neckShoulder)
  for (const remaining of [3, 2, 1]) {
    expect(useTraining.getState().player?.countdown).toBe(remaining)
    expect(tick).toHaveBeenCalledTimes(4 - remaining)
    vi.advanceTimersByTime(1000)
  }
  expect(speak).toHaveBeenCalledWith(
    neckShoulder.preparationCue,
    expect.any(Function),
  )
  vi.advanceTimersByTime(65000)
  window.dispatchEvent(new Event('pagehide'))
  expect(restoreSession()).toMatchObject({
    course: neckShoulder,
    elapsed: 65000,
  })
  vi.advanceTimersByTime(10000)
  expect(useTraining.getState().player?.status).toBe('interrupted')
  start()
  vi.advanceTimersByTime(5360)
  expect(readStats()?.count).toBe(0)
  vi.advanceTimersByTime(20)
  expect(readStats()).toMatchObject({ count: 1, totalMinutes: 64 / 60 })
  expect(restoreSession()).toBeUndefined()
  expect(speak).toHaveBeenCalledTimes(2)
  expect(tick).toHaveBeenCalledTimes(6)
  expect(guide).not.toHaveBeenCalled()
  stop()
})
