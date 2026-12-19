import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import { neckShoulder } from '../exercises/neckShoulder'
import { anklePump } from '../exercises/anklePump'
import { MovementPanel } from './MovementPanel'

it('shows preparation and remaining seconds in the same header for both courses', () => {
  for (const course of [anklePump, neckShoulder]) {
    const render = (elapsed: number, countdown = 0) =>
      renderToStaticMarkup(
        <MovementPanel
          course={course}
          elapsed={elapsed}
          countdown={countdown}
          heading="训练"
          index={0}
        >
          <svg />
        </MovementPanel>,
      )
    for (const n of [3, 2, 1])
      expect(render(0, n)).toContain('>' + n + ' 秒</span>')
    expect(render(0)).toContain(
      '>' + Math.round(course.duration) + ' 秒</span>',
    )
    expect(render(course.duration * 1000 - 1001)).toContain('>2 秒</span>')
    expect(render(course.duration * 1000 - 1)).toContain('>1 秒</span>')
  }
})
