import { expect, it } from 'vitest'
import { choreography } from './choreography'
import { anklePump } from '../exercises/anklePump'

it('covers all six stages and warns during the final two seconds only', () => {
  let end = 0
  expect(anklePump.stages).toHaveLength(6)
  for (const stage of anklePump.stages) {
    expect(stage.start).toBe(end)
    end = stage.end
    expect(choreography(end - 2.001).cue).not.toContain('即将切换')
    const next = anklePump.stages[stage.index + 1]
    if (next) expect(choreography(end - 2).cue).toContain(next.title)
    else expect(choreography(end - 1).cue).not.toContain('即将切换')
  }
  expect(end).toBe(80)
})
it('matches V4 foot pivots and the two second stagger', () => {
  for (const [t, l, r] of [
    [1, -20, -20],
    [9, -20, 0],
    [17, 0, -20],
    [25, -20, 0],
    [29, 0, -20],
    [33, -20, 0],
    [37, 0, -20],
    [41, -20, -20],
    [49, -20, 0],
    [51, 18, -20],
    [53, -20, 18],
    [69, -20, 18],
    [71, 0, -20],
    [73, -20, -20],
  ] as const) {
    const { left, right } = choreography(t)
    expect([left.angle, right.angle]).toEqual([l, r])
  }
  for (const t of [0, 8, 16, 24, 40, 48, 50, 70, 72, 80]) {
    const { left, right } = choreography(t)
    expect(Math.abs(left.angle) + Math.abs(right.angle)).toBe(0)
  }
  expect(choreography(49).right.label).toBe('放松')
  expect(choreography(70).left.label).toBe('放松')
  expect(choreography(72).left.label).toBe('抬脚尖')
})
it('balances both sides including the last half cycle', () => {
  for (const side of ['left', 'right'] as const) {
    const angles = Array.from(
      { length: 80 },
      (_, t) => choreography(t)[side].angle,
    )
    expect(angles.filter((a) => a === -20)).toHaveLength(16)
    expect(angles.filter((a) => a === 18)).toHaveLength(15)
  }
})
