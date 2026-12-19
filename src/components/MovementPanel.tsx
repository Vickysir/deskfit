import type { ReactNode } from 'react'
import type { anklePump } from '../exercises/anklePump'
import type { neckShoulder } from '../exercises/neckShoulder'

export function MovementPanel({
  course,
  elapsed,
  countdown,
  index,
  heading,
  children,
}: {
  course: typeof anklePump | typeof neckShoulder
  elapsed: number
  countdown: number
  index: number
  heading: string
  children: ReactNode
}) {
  const seconds = elapsed / 1000
  return (
    <>
      <div
        className="mt-4 flex gap-1"
        role="progressbar"
        aria-label="训练进度"
        aria-valuenow={Math.floor(seconds)}
        aria-valuemin={0}
        aria-valuemax={course.duration}
      >
        {course.stages.map(({ start, end }) => (
          <div
            key={start}
            className="h-1 overflow-hidden rounded-pill bg-border"
            style={{ flex: end - start }}
          >
            <div
              className="h-full bg-brand"
              style={{
                width:
                  100 *
                    Math.min(
                      1,
                      Math.max(0, (seconds - start) / (end - start)),
                    ) +
                  '%',
              }}
            />
          </div>
        ))}
      </div>
      <section
        className={
          'mt-4 mb-2 rounded-feature px-3 py-3 text-center ' +
          (course.id === 'EP03' ? 'bg-neck-surface' : 'bg-ankle-surface')
        }
      >
        <div className="flex items-center justify-between text-brand">
          <h1 className="font-bold" aria-live="polite">
            {index + 1} / {course.stages.length} · {heading}
          </h1>
          <span className="text-title font-bold tabular-nums">
            {countdown ||
              Math.min(
                Math.round(course.duration),
                Math.ceil(course.duration - seconds),
              )}{' '}
            秒
          </span>
        </div>
        {children}
      </section>
    </>
  )
}
