import { useRef } from 'react'
import { eyeRest } from '../exercises/eyeRest'
import { start } from '../stores/training'

export function EyeRestCard() {
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <section
      aria-labelledby="eye-title"
      className="mt-4 rounded-feature bg-eye-surface p-4"
    >
      <div className="flex items-center justify-between text-caption text-mint">
        <span>EP.01 · EYE REST</span>
        <span className="text-support text-secondary">
          {eyeRest.duration / 60} MIN
        </span>
      </div>
      <div className="my-3 flex items-center justify-between gap-1">
        <div className="space-y-2 text-support text-secondary">
          <h2 id="eye-title" className="text-heading font-bold text-primary">
            {eyeRest.title}
          </h2>
          <p>{eyeRest.description}</p>
          <p>
            <span aria-hidden="true">♫ </span>
            {eyeRest.music}
          </p>
        </div>
        <div className="grid w-[30%] max-w-25 aspect-square shrink-0 place-items-center">
          <svg
            viewBox="-50 -50 100 100"
            className="w-full text-eye"
            aria-hidden="true"
          >
            <circle r="49" fill="currentColor" opacity=".06" />
            <circle
              r="40"
              fill="none"
              stroke="currentColor"
              strokeOpacity=".25"
              strokeDasharray="3 5"
            />
            <path d="M-44 0 Q0 -43 44 0 Q0 43 -44 0" fill="#bce9df" />
            <circle r="21" fill="#429c92" />
            <circle r="12" fill="#152d2b" />
            <circle cx="7" cy="-8" r="5" fill="#fff" />
          </svg>
        </div>
      </div>
      <button
        type="button"
        aria-haspopup="dialog"
        className="min-h-12.5 w-full cursor-pointer rounded-pill bg-brand font-bold text-background"
        onClick={() => dialog.current?.showModal()}
      >
        开始训练
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="instructions"
        className="m-auto w-[calc(100%-2rem)] max-w-sm space-y-4 rounded-feature bg-surface p-5 text-primary backdrop:bg-black/60"
      >
        <h2 id="instructions" className="text-title font-bold">
          {eyeRest.title} · 动作说明
        </h2>
        <p>{eyeRest.instructions}</p>
        <p>{eyeRest.safety}</p>
        <p className="text-support text-secondary">
          请关闭手机静音模式，调高媒体音量，确保能听清提示。1 声眨眼、2
          声远眺、3 声闭眼、4 声结束。若听不到提示，请暂停并安排其他可靠提醒。
        </p>
        <form method="dialog">
          <button
            type="button"
            onClick={() => start()}
            className="min-h-11 w-full cursor-pointer rounded-pill bg-brand font-bold text-background"
          >
            开始准备
          </button>
          <button className="mt-2 min-h-11 w-full cursor-pointer rounded-pill">
            返回首页
          </button>
        </form>
      </dialog>
    </section>
  )
}
