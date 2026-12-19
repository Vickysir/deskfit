import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { completionPrefix, readStats, type Completion } from './completions'
import { recordCompletion, useStats } from '../stores/stats'

const midnight = new Date(2026, 11, 18)
const record: Completion = {
  sessionId: 'one',
  courseId: 'EP01',
  version: 1,
  activeSeconds: 60,
  completedAt: midnight.toISOString(),
}

beforeEach(() => {
  const data = new Map<string, string>()
  vi.stubGlobal('localStorage', {
    get length() {
      return data.size
    },
    key: (index: number) => Array.from(data.keys())[index] ?? null,
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  })
})
afterEach(() => vi.unstubAllGlobals())

it('counts unique full sessions across local midnight', () => {
  expect(readStats(midnight)).toEqual({
    count: 0,
    todayMinutes: 0,
    totalMinutes: 0,
  })
  const before = new Date(midnight.getTime() - 1).toISOString()
  recordCompletion({ ...record, completedAt: before })
  recordCompletion(record)
  recordCompletion({ ...record, sessionId: 'two' })
  expect(readStats(midnight)).toEqual({
    count: 1,
    todayMinutes: 1,
    totalMinutes: 2,
  })
  expect(useStats.getState().stats?.totalMinutes).toBe(2)
})

it('skips damaged, mismatched and partial sessions', () => {
  localStorage.setItem(completionPrefix + 'bad', '{')
  localStorage.setItem(completionPrefix + 'copy', JSON.stringify(record))
  expect(recordCompletion({ ...record, activeSeconds: 59 })).toBe(false)
  expect(recordCompletion({ ...record, courseId: 'preview' })).toBe(false)
  expect(readStats(midnight)?.count).toBe(0)
  expect(recordCompletion(record)).toBe(true)
  expect(readStats(midnight)?.count).toBe(1)
})

it('handles denied access and quota errors', () => {
  localStorage.setItem = () => {
    throw new Error('quota')
  }
  expect(recordCompletion(record)).toBe(false)
  vi.stubGlobal('localStorage', undefined)
  expect(readStats()).toBeNull()
  expect(recordCompletion(record)).toBe(false)
})

it('counts EP03 once and excludes its musical coda', () => {
  const ep03 = { ...record, courseId: 'EP03', activeSeconds: 64 }
  expect(recordCompletion({ ...ep03, activeSeconds: 67.368 })).toBe(false)
  recordCompletion(ep03)
  recordCompletion(ep03)
  expect(readStats(midnight)).toMatchObject({ count: 1, totalMinutes: 64 / 60 })
})
