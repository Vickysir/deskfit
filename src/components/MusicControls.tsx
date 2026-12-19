import { useTraining, changeMusic } from '../stores/training'
import type { Course } from '../exercises/courses'

export function MusicControls({ course }: { course: Course }) {
  const { musicEnabled, volume, musicFailed } = useTraining()
  return (
    <div className="mb-5 text-support">
      {musicFailed ? (
        <p role="status">配乐不可用，可继续无音乐训练。</p>
      ) : (
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            aria-label="背景音乐"
            aria-pressed={musicEnabled}
            onClick={() => changeMusic({ musicEnabled: !musicEnabled })}
            className="flex min-h-11 cursor-pointer items-center gap-2"
          >
            <span
              className={
                'flex h-5 w-9 items-center rounded-pill p-0.5 ' +
                (musicEnabled ? 'justify-end bg-eye' : 'bg-secondary')
              }
              aria-hidden="true"
            >
              <span className="size-4 rounded-full bg-background" />
            </span>
            {musicEnabled ? course.music : '音乐已关闭'}
          </button>
          <input
            type="range"
            min="0"
            max="100"
            value={Math.round(volume * 100)}
            disabled={!musicEnabled}
            onChange={(event) =>
              changeMusic({ volume: event.currentTarget.valueAsNumber / 100 })
            }
            aria-label="音乐音量"
            className={
              'h-11 w-1/3 max-w-40 accent-eye disabled:opacity-40 ' +
              (course.id === 'EP03' ? 'max-[360px]:w-1/4' : '')
            }
          />
        </div>
      )}
      {course.id === 'EP03' ? (
        <p className="text-caption text-secondary">
          <a
            className="underline"
            href="https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=519"
            target="_blank"
            rel="noreferrer"
          >
            N. Kouremenos 编配
          </a>{' '}
          · DeskFit 90 BPM 改编 ·{' '}
          <a
            className="underline"
            href="https://creativecommons.org/licenses/by-sa/4.0/"
            style={{ whiteSpace: 'nowrap' }}
            target="_blank"
            rel="noreferrer"
          >
            CC BY-SA 4.0
          </a>
        </p>
      ) : course.id === 'EP02' ? (
        <p className="text-caption text-secondary">
          莫扎特 K.331 ·{' '}
          <a
            className="underline"
            href="https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=108"
            target="_blank"
            rel="noreferrer"
          >
            Mutopia
          </a>{' '}
          · DeskFit 缩编 · Upright Piano KW
        </p>
      ) : (
        <p className="text-caption text-secondary">
          <a
            href="https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100301"
            target="_blank"
            rel="noreferrer"
            className="underline"
          >
            Kevin MacLeod
          </a>{' '}
          ·{' '}
          <a
            href="https://creativecommons.org/licenses/by/4.0/"
            target="_blank"
            rel="noreferrer"
            className="underline"
          >
            CC BY 4.0
          </a>{' '}
          · 节选及淡化
        </p>
      )}
    </div>
  )
}
