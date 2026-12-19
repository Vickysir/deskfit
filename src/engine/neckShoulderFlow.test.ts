import { expect, it } from 'vitest'
import { neckShoulder } from '../exercises/neckShoulder'
import { activeSeconds } from '../exercises/courses'
import { Training } from './training'
import { neckShoulderFlow } from './neckShoulderFlow'

// No audio is loaded by the engine.
const course = neckShoulder
function at(ms: number) {
  const engine = new Training(undefined, course)
  engine.start(0)
  engine.tick(3000 + ms)
  const stage = course.stages.find((s) => s === engine.stage)!
  return neckShoulderFlow(stage, engine.elapsed)
}
it('keeps seven contiguous stages with two-second previews', () => {
  let time = 0
  for (const s of course.stages) {
    expect(s.start).toBe(time)
    time = s.end
    expect(at(time * 1000 - 2001).preview).toBeNull()
    expect(at(time * 1000 - 2000).preview).toBe(
      course.stages[s.index + 1]?.title ?? null,
    )
  }
  expect(time).toBe(67.368)
})
it('follows the roll cycles and switches user sides', () => {
  for (const ms of [2000, 6000, 10000, 14000, 60000])
    expect(at(ms)).toMatchObject({ progress: 0.5, phase: 'roll' })
  expect(at(8000).side).toBe('left')
  expect(at(12000).side).toBe('right')
  for (const ms of [16000, 20000, 24000, 28000, 32000, 36000]) {
    expect(at(ms + 500).progress).toBe(0.5)
    expect(at(ms + 1000).phase).toBe('hold')
    expect(at(ms + 2500)).toMatchObject({ phase: 'release', progress: 0.5 })
    expect(at(ms + 3000)).toMatchObject({ phase: 'rest', progress: 0 })
  }
  for (const ms of [40000, 48000]) {
    expect(at(ms).side).toBe(ms === 40000 ? 'left' : 'right')
    expect(at(ms + 1000).progress).toBe(0.5)
    expect(at(ms + 5999).phase).toBe('hold')
    expect(at(ms + 7000).progress).toBe(0.5)
  }
})
it('restores in the coda and completes after 67368ms with 64 active seconds', () => {
  const engine = new Training(undefined, course)
  engine.start(0)
  engine.tick(2999)
  expect(engine.status).toBe('countdown')
  engine.tick(67000)
  expect(engine.status).toBe('playing')
  expect(at(engine.elapsed).phase).toBe('rest')
  engine.pause(68000, true)
  const restored = new Training(engine, course)
  expect(restored.status).toBe('interrupted')
  restored.start(90000)
  restored.tick(95367)
  expect(restored.status).toBe('playing')
  restored.tick(95368)
  expect(restored.status).toBe('completed')
  expect(activeSeconds(restored.course)).toBe(64)
})
