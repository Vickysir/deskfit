import { expect, it } from 'vitest'
import { Training } from './training'

it('uses elapsed time across preparation, each stage boundary and completion', () => {
  const session = new Training()
  session.start(100)
  session.tick(3099)
  expect(session.countdown).toBe(1)
  expect(session.elapsed).toBe(0)
  for (const elapsed of [0, 14999, 15000, 44999, 45000, 59999]) {
    session.tick(3100 + elapsed)
    expect(session.status).toBe('playing')
    expect(session.stage.start).toBe(
      elapsed < 15000 ? 0 : elapsed < 45000 ? 15 : 45,
    )
  }
  session.tick(63100)
  expect(session.status).toBe('completed')
  session.start(70000)
  session.tick(90000)
  expect(session.elapsed).toBe(60000)
  expect(session.status).toBe('completed')
})

it('excludes interruption, pause and repeated preparation time', () => {
  const session = new Training()
  session.start(0)
  session.pause(2000, true)
  expect(session.status).toBe('interrupted')
  session.start(10000)
  session.pause(28001)
  expect(session.elapsed).toBe(15001)
  session.tick(80000)
  expect(session.elapsed).toBe(15001)
  const restored = new Training(session)
  expect(restored.status).toBe('interrupted')
  expect(restored.sessionId).toBe(session.sessionId)
  restored.start(90000)
  restored.tick(93000)
  expect(restored.elapsed).toBe(15001)
  expect(restored.stage.start).toBe(15)
  restored.tick(137999)
  expect(restored.status).toBe('completed')
})

it('keeps an aborted session terminal', () => {
  const session = new Training()
  session.start(0)
  session.abort()
  session.tick(90000)
  session.start(91000)
  expect(session.status).toBe('aborted')
})
