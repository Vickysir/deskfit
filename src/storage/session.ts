import type { Snapshot } from '../engine/training'
import { courses, type Course } from '../exercises/courses'
import { completionPrefix } from './completions'

function sessionKey(course: Course) {
  return 'deskfit:session:v1:' + course.id + ':' + course.version
}

export function restoreSession() {
  for (const course of courses) {
    const snapshot = read(course)
    if (snapshot) return { ...snapshot, course }
  }
}
function read(course: Course): Snapshot | undefined {
  const key = sessionKey(course)
  try {
    const { sessionId, elapsed } = JSON.parse(localStorage.getItem(key) ?? '{}')
    if (
      typeof sessionId === 'string' &&
      sessionId.trim() &&
      Number.isFinite(elapsed) &&
      elapsed >= 0 &&
      elapsed < course.duration * 1000 &&
      !localStorage.getItem(completionPrefix + sessionId)
    ) {
      return { sessionId, elapsed }
    }
  } catch {
    return undefined
  }
}

export function persistSession(
  { sessionId, elapsed, course }: Snapshot & { course: Course },
  clear = false,
) {
  try {
    const key = sessionKey(course)
    if (clear) {
      const raw = localStorage.getItem(key)
      if (raw && JSON.parse(raw)?.sessionId === sessionId)
        localStorage.removeItem(key)
    } else localStorage.setItem(key, JSON.stringify({ sessionId, elapsed }))
    return true
  } catch {
    return false
  }
}
