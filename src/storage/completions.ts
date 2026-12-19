import { courses, activeSeconds } from '../exercises/courses'

export interface Completion {
  sessionId: string
  courseId: string
  version: number
  completedAt: string
  activeSeconds: number
}

export const completionPrefix = 'deskfit:completion:v1:'

function isComplete(value: unknown): value is Completion {
  if (!value || typeof value !== 'object') return false
  const record = value as Partial<Completion>
  return (
    typeof record.sessionId === 'string' &&
    !!record.sessionId.trim() &&
    courses.some(
      (c) =>
        record.courseId === c.id &&
        record.version === c.version &&
        record.activeSeconds === activeSeconds(c),
    ) &&
    typeof record.completedAt === 'string' &&
    Number.isFinite(Date.parse(record.completedAt)) &&
    new Date(record.completedAt).toISOString() === record.completedAt
  )
}

function parseRecord(raw: string | null, key: string) {
  if (!raw) return
  try {
    const record: unknown = JSON.parse(raw)
    if (isComplete(record) && key === completionPrefix + record.sessionId)
      return record
  } catch {
    // Ignore only the damaged entry.
  }
}

export function saveCompletion(record: Completion) {
  if (!isComplete(record)) return false
  try {
    const key = completionPrefix + record.sessionId
    if (!parseRecord(localStorage.getItem(key), key)) {
      localStorage.setItem(key, JSON.stringify(record))
    }
    return true
  } catch {
    return false
  }
}

export function readStats(now = new Date()) {
  let count = 0
  let totalSeconds = 0
  let todaySeconds = 0
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (!key?.startsWith(completionPrefix)) continue
      const record = parseRecord(localStorage.getItem(key), key)
      if (!record) continue
      totalSeconds += record.activeSeconds
      if (new Date(record.completedAt).toDateString() === now.toDateString()) {
        count++
        todaySeconds += record.activeSeconds
      }
    }
    return {
      count,
      todayMinutes: todaySeconds / 60,
      totalMinutes: totalSeconds / 60,
    }
  } catch {
    return null
  }
}
