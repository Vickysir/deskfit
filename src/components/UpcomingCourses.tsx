import { useRef } from 'react'
import icon from '../../docs/references/EP02/course-icon.svg'
import { anklePump } from '../exercises/anklePump'
import { start } from '../stores/training'
const upcoming = [
  {
    title: '肩颈舒缓',
    color: 'text-neck',
    icon: (
      <>
        <circle cy="-8" r="2" />
        <path d="M0-4V3L-5 10M0 3L5 10M-8-2L0 0L8-4" />
      </>
    ),
  },
  {
    title: '腰背放松',
    color: 'text-back',
    icon: (
      <>
        <circle r="10" />
        <circle r="6" />
        <circle r="2" />
      </>
    ),
  },
  {
    title: '全身唤醒',
    color: 'text-body',
    icon: (
      <>
        <circle cy="-8" r="2" />
        <path d="M0-4V3L-5 10M0 3L5 10M-8-2L0 0L8-4" />
      </>
    ),
  },
]

export function UpcomingCourses() {
  return (
    <section aria-labelledby="upcoming" className="mt-4">
      <div className="mb-4 flex items-center justify-between">
        <h2 id="upcoming" className="font-bold">
          更多训练
        </h2>
      </div>
      <ul className="grid grid-cols-2 gap-2">
        <AnklePumpCard />
        {upcoming.map(({ title, color, icon }) => (
          <li key={title} className="rounded-card bg-surface p-3">
            <div className="mb-2 flex justify-between" aria-hidden="true">
              <svg
                className={color}
                width="24"
                height="24"
                viewBox="-12 -12 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                {icon}
              </svg>
              <svg
                width="16"
                height="16"
                viewBox="-8 -8 16 16"
                fill="none"
                className="text-secondary"
                stroke="currentColor"
              >
                <rect x="-4" y="-1" width="8" height="7" rx="1" />
                <path d="M-2-1V-4A2 2 0 0 1 2-4V-1" />
              </svg>
            </div>
            <h3 className="font-bold">{title}</h3>
            <p className="mt-2 text-support text-secondary">即将推出</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

function AnklePumpCard() {
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <li className="rounded-card bg-ankle-surface">
      <button
        className="flex h-full w-full cursor-pointer flex-col items-start gap-1 rounded-card p-3 text-left"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <span className="flex w-full items-center justify-between text-caption text-brand">
          <img src={icon} width="32" height="32" alt="" />
          EP.02
        </span>
        <span className="font-bold">{anklePump.title}</span>
        <span className="text-caption text-brand">
          {anklePump.description} · {anklePump.duration} 秒
        </span>
        <span className="text-caption text-secondary">{anklePump.music}</span>
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="ankle-instructions"
        className="m-auto w-[calc(100%-2rem)] max-w-sm space-y-4 rounded-feature bg-surface p-5 text-primary backdrop:bg-black/60"
      >
        <h2 id="ankle-instructions" className="text-title font-bold">
          {anklePump.title} · 动作说明
        </h2>
        <p>{anklePump.instructions}</p>
        <p>{anklePump.safety}</p>
        <p className="text-support text-secondary">
          如需配乐，请关闭手机静音模式并调高媒体音量。也可静音跟随画面训练。
        </p>
        <form method="dialog">
          <button
            type="button"
            onClick={() => start(anklePump)}
            className="min-h-11 w-full cursor-pointer rounded-pill bg-brand font-bold text-background"
          >
            开始准备
          </button>
          <button className="mt-2 min-h-11 w-full cursor-pointer rounded-pill">
            返回首页
          </button>
        </form>
      </dialog>
    </li>
  )
}
