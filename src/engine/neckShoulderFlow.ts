import score from '../../docs/references/EP03/choreography.json'
import { neckShoulder } from '../exercises/neckShoulder'

type Stage = (typeof neckShoulder.stages)[number]

// Normalized phase only. The player supplies engine elapsed time, including the coda.
export function neckShoulderFlow(stage: Stage, elapsedMs: number) {
  const seconds = elapsedMs / 1000
  const local = Math.max(0, seconds - stage.start)
  const next = neckShoulder.stages[stage.index + 1]
  const preview =
    next && stage.end - seconds <= score.previewSeconds ? next.title : null
  if (!stage.cycleSeconds)
    return { preview, side: null, phase: 'rest', progress: 0 } as const
  const cycle = Math.floor(local / stage.cycleSeconds)
  const t = local % stage.cycleSeconds
  const side = stage.first
    ? (stage.first === 'left') === (cycle % 2 === 0)
      ? 'left'
      : 'right'
    : null
  if (!stage.phases)
    return {
      preview,
      side,
      phase: 'roll',
      progress: t / stage.cycleSeconds,
    } as const
  const [enter, hold, release] = stage.phases
  if (t < enter!)
    return { preview, side, phase: 'enter', progress: t / enter! } as const
  if (t < enter! + hold!)
    return { preview, side, phase: 'hold', progress: 1 } as const
  const remaining = enter! + hold! + release! - t
  return {
    preview,
    side,
    phase: remaining > 0 ? 'release' : 'rest',
    progress: Math.max(0, remaining / release!),
  } as const
}
