import score from '../../docs/references/EP02/choreography.json'
import { anklePump } from '../exercises/anklePump'

const rest = { angle: 0, label: '放松' }
const labels = ['抬脚尖', '放下脚尖', '抬脚跟', '放下脚跟']
function pose(seconds: number) {
  let t = seconds % score.cycleSeconds
  let from = 0
  for (const [i, target] of score.phaseTargets.entries()) {
    const to = target.pose === 'toeUp' ? -20 : target.pose === 'heelUp' ? 18 : 0
    if (t < target.seconds) {
      const eased = (1 - Math.cos((Math.PI * t) / target.seconds)) / 2
      return { angle: from + (to - from) * eased, label: labels[i]! }
    }
    from = to
    t -= target.seconds
  }
  return rest
}

export function choreography(seconds: number) {
  const stage = anklePump.stages.find(
    (s) => seconds >= s.start && seconds < s.end,
  )
  if (!stage) return { left: rest, right: rest, cue: '自然呼吸，放松双脚' }
  const local = seconds - stage.start
  const foot = (side: 'left' | 'right') => {
    if (stage.mode === 'offset') {
      const [start, end] = (
        side === 'left' ? stage.leftActive : stage.rightActive
      )!
      return seconds >= start! && seconds < end! ? pose(seconds - start!) : rest
    }
    if (stage.mode === 'single') {
      const activeSide = seconds < stage.switchAt! ? 'left' : 'right'
      if (side !== activeSide) return rest
    }
    if (stage.mode === 'alternate') {
      const first = Math.floor(local / stage.switchEverySeconds!) % 2 === 0
      if ((stage.first === side) !== first) return rest
    }
    return pose(local)
  }
  const next = anklePump.stages[stage.index + 1]
  const cue =
    next && stage.end - seconds <= 2
      ? '即将切换 · ' + next.title
      : '保持上身稳定，自然呼吸'
  return { left: foot('left'), right: foot('right'), cue }
}
