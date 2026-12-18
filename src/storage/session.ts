import type { Snapshot } from '../engine/training'
import { eyeRest } from '../exercises/eyeRest'
import { completionPrefix } from './completions'

const key = 'deskfit:session:v1:' + eyeRest.id + ':' + eyeRest.version

export function restoreSession(): Snapshot | undefined {
  try {
    const { sessionId, elapsed } = JSON.parse(localStorage.getItem(key) ?? '{}')
    if (
      typeof sessionId === 'string' &&
      sessionId.trim() &&
      Number.isFinite(elapsed) &&
      elapsed >= 0 &&
      elapsed < eyeRest.duration * 1000 &&
      !localStorage.getItem(completionPrefix + sessionId)
    ) {
      return { sessionId, elapsed }
    }
  } catch {
    return undefined
  }
}

export function persistSession(
  { sessionId, elapsed }: Snapshot,
  clear = false,
) {
  try {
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
