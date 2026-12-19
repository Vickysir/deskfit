import { MovementPanel } from './MovementPanel'
import { NeckShoulderScene } from '../animations/NeckShoulderScene'
import { AnklePumpScene } from '../animations/AnklePumpScene'
import { exit, pause, start, useTraining } from '../stores/training'
import { PageContainer } from './PageContainer'
import { EyeScene } from '../animations/EyeScene'
import { MusicControls } from './MusicControls'
import { TrainingStats } from './TrainingStats'

export function Player() {
  const { player, audioWarning, storageWarning } = useTraining()
  if (!player) return null
  const { course, status, stage, elapsed, active, countdown } = player
  const theme =
    'tag' in course
      ? '[--color-eye:var(--color-neck)] [--color-eye-surface:var(--color-neck-surface)]'
      : 'scene' in stage
        ? ''
        : '[--color-eye:var(--color-brand)] [--color-eye-surface:var(--color-ankle-surface)]'
  const done = status === 'completed'
  if (done)
    return (
      <PageContainer className={theme}>
        <p className="text-eye">{course.label}</p>
        <section className="mt-6 rounded-feature bg-eye-surface px-4 py-8 text-center">
          <svg
            className="mx-auto mb-5 size-20 text-eye"
            viewBox="0 0 80 80"
            fill="none"
            stroke="currentColor"
            aria-hidden="true"
          >
            <circle cx="40" cy="40" r="36" strokeWidth="2" />
            <path
              d="M23 40l12 12 22-25"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <h1 className="text-heading font-bold">训练完成</h1>
          <p className="mt-3 text-eye">
            {course.title} · {Math.round(course.duration)} 秒
          </p>
          <p className="mt-4">{course.finish}</p>
        </section>
        {storageWarning ? (
          <p role="status" className="mt-4">
            本次记录未能保存。
          </p>
        ) : (
          <TrainingStats />
        )}
        <button
          className="mt-6 min-h-12 w-full cursor-pointer rounded-pill bg-brand font-bold text-background"
          onClick={exit}
        >
          返回首页
        </button>
      </PageContainer>
    )
  const labels = {
    countdown: '准备',
    playing: stage.title,
    paused: '已暂停',
    interrupted: '训练已中断',
    completed: '训练完成',
    ready: '准备',
    aborted: '已结束',
  }
  return (
    <PageContainer className={theme}>
      <header className="flex items-center justify-between">
        <span className="text-eye">
          {'tag' in course ? 'EP.03 · ' + course.tag : course.label}
        </span>
        <span className="text-support text-secondary">{course.title}</span>
      </header>
      {'scene' in stage ? (
        <MovementPanel
          course={course}
          elapsed={elapsed}
          countdown={status === 'countdown' ? countdown : 0}
          heading={labels[status]}
          index={course.stages.findIndex((item) => item.start === stage.start)}
        >
          <div className="flex items-center justify-center h-[calc(clamp(150px,36dvh,340px)+2rem)] [@media(max-height:680px)]:h-[28dvh]">
            <EyeScene scene={stage.scene} elapsed={elapsed} />
          </div>
          <p className="text-title font-bold max-[360px]:text-base">
            {status === 'playing' ? stage.cue : '接下来 · ' + stage.title}
          </p>
          <p className="mt-1 min-h-5 text-support text-secondary">
            {!active && `继续后将重新准备 ${course.preparation} 秒`}
          </p>
        </MovementPanel>
      ) : 'flow' in stage ? (
        <NeckShoulderScene
          elapsed={elapsed}
          countdown={status === 'countdown' ? countdown : 0}
          heading={labels[status]}
          stage={stage}
        />
      ) : (
        <AnklePumpScene
          elapsed={elapsed}
          countdown={status === 'countdown' ? countdown : 0}
          heading={labels[status]}
          index={stage.index}
        />
      )}
      <MusicControls course={course} />
      {audioWarning && 'scene' in stage && (
        <p role="status" className="mb-4 text-support">
          部分声音提示不可用。若听不到提示，请先暂停。
        </p>
      )}
      {storageWarning && (
        <p role="status" className="mb-4">
          无法保存进度，刷新后可能无法恢复。
        </p>
      )}
      <div className="gap-3 [@media(max-height:680px)]:grid [@media(max-height:680px)]:grid-cols-2 [@media(max-height:680px)]:[&>button]:mt-0">
        <button
          className="min-h-12 w-full cursor-pointer rounded-pill bg-brand font-bold text-background"
          onClick={active ? () => pause() : () => start()}
        >
          {active ? '暂停' : '继续训练'}
        </button>
        <button
          className="mt-3 min-h-12 w-full cursor-pointer rounded-pill bg-surface"
          onClick={exit}
        >
          结束训练
        </button>
      </div>
    </PageContainer>
  )
}
