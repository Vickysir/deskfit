import { create } from 'zustand'
import {
  readStats,
  saveCompletion,
  type Completion,
} from '../storage/completions'

export const useStats = create(() => ({ stats: readStats() }))

export function refreshStats() {
  useStats.setState({ stats: readStats() })
}

export function recordCompletion(record: Completion) {
  const saved = saveCompletion(record)
  if (saved) refreshStats()
  return saved
}
