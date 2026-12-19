import { useReducedMotion } from 'motion/react'
import { neckShoulder } from '../exercises/neckShoulder'
import { neckShoulderFlow } from '../engine/neckShoulderFlow'

type Stage = (typeof neckShoulder.stages)[number]
export function NeckShoulderScene({
  stage,
  elapsed,
  countdown,
  heading,
}: {
  stage: Stage
  elapsed: number
  countdown: number
  heading: string
}) {
  const { phase, side, progress, preview } = neckShoulderFlow(stage, elapsed)
  const reduced = useReducedMotion()
  const t = countdown || reduced ? 0 : progress
  const eased = (1 - Math.cos(Math.PI * t)) / 2
  const roll = phase === 'roll'
  const lift = roll ? (-9 * (1 - Math.cos(2 * Math.PI * t))) / 2 : 0
  // V4 mirrors the user's left shoulder on the right of the illustration.
  const l = side === 'left' ? 0 : lift,
    r = side === 'right' ? 0 : lift
  const ly = 134 + l,
    ry = 134 + r
  const shoulders = roll || stage.mode === 'scapularGlide'
  const z = roll ? Math.sin(2 * Math.PI * t) * 5 : 5 * eased
  const chin = 6 * eased
  const angle =
    stage.mode === 'neckSideBend' ? (side === 'left' ? 12 : -12) * eased : 0
  let insetTitle, inset, cue
  switch (stage.mode) {
    case 'scapularGlide':
      insetTitle = '背面 · 肩胛'
      cue = '肩胛轻轻靠拢，再缓慢放松'
      inset = (
        <>
          <path d="M30 96V48Q54 33 78 48V96" fill="#58718f" />
          <path
            d={`M${34 + z} 51l13 8 -8 23 -8 -20Z M${74 - z} 51l-13 8 8 23 8 -20Z`}
            fill="currentColor"
          />
          <path d="M54 43V94" stroke="#c0cada" strokeDasharray="3 3" />
        </>
      )
      break
    case 'chinTuck':
      insetTitle = '侧面 · 下巴'
      cue = '视线水平，下巴轻轻向后收'
      inset = (
        <>
          <path
            d="M42 96V65"
            stroke="#7896ba"
            strokeWidth="23"
            strokeLinecap="round"
          />
          <g transform={`translate(${-chin} 0)`}>
            <path d="M42 68V53" stroke="currentColor" strokeWidth="12" />
            <path
              d="M30 48Q25 29 45 30Q59 30 59 44L65 51L58 54L56 62L41 63Z"
              fill="#d4b59e"
            />
          </g>
          <path d="M80 48H68l5 -4m-5 4 5 4" stroke="currentColor" fill="none" />
        </>
      )
      break
    case 'neckSideBend':
      insetTitle = '正面 · 侧倾'
      cue = (side === 'left' ? '向左' : '向右') + '轻柔侧倾，不用手施压'
      inset = (
        <>
          <path d="M25 96V79Q54 65 83 79V96" fill="#7896ba" />
          <g transform={`rotate(${angle} 54 72)`}>
            <rect x="49" y="59" width="10" height="16" fill="currentColor" />
            <circle cx="54" cy="46" r="17" fill="#d4b59e" />
          </g>
        </>
      )
      break
    default:
      insetTitle = '侧面 · 肩部'
      cue =
        stage.mode === 'neutral'
          ? '回到自然坐姿，保持呼吸'
          : side
            ? (side === 'left' ? '左肩' : '右肩') + '轻柔绕动，另一侧放松'
            : '双肩向上、向后、向下，轻柔绕动'
      inset = (
        <>
          <path
            d="M45 98V64"
            stroke="#7896ba"
            strokeWidth="24"
            strokeLinecap="round"
          />
          <circle cx="45" cy="43" r="15" fill="#d4b59e" />
          <ellipse
            cx="46"
            cy="72"
            rx="13"
            ry="12"
            fill="none"
            stroke="#7896ba"
            strokeDasharray="3 3"
          />
          <circle cx={46 - z} cy={72 + (l + r) / 2} r="6" fill="currentColor" />
        </>
      )
  }
  return (
    <section className="mt-3 text-center">
      <svg
        role="img"
        aria-label={'镜像坐姿 · ' + insetTitle}
        viewBox="0 0 340 330"
        className="mx-auto h-[min(40dvh,360px)] w-full rounded-feature bg-surface text-neck"
      >
        <path d="M65 310H275" stroke="#455268" />
        <rect
          x="99"
          y="119"
          width="142"
          height="123"
          rx="18"
          fill="#293342"
          stroke="#47556a"
        />
        <path
          d="M117 240V308M223 240V308"
          stroke="#64738a"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <rect x="94" y="229" width="152" height="14" rx="6" fill="#45546b" />
        <path
          d="M128 211Q170 200 212 211L228 252Q230 266 211 266H185L170 243L155 266H129Q110 266 112 252Z"
          fill="#3d506a"
        />
        <path
          d="M132 260L128 300M208 260L212 300"
          stroke="#536c89"
          strokeWidth="25"
          strokeLinecap="round"
        />
        <path
          d="M111 307H142M198 307H229"
          stroke="#a6b5c8"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          fill="#6885a6"
          d={`M149 113Q130 ${ly - 17} 121 ${ly}L129 217Q170 229 211 217L219 ${ry}Q210 ${ry - 17} 191 113Z`}
        />
        <path
          fill="none"
          stroke="#7896ba"
          strokeWidth="22"
          strokeLinecap="round"
          strokeLinejoin="round"
          d={`M126 ${ly}Q109 150 108 185L119 218 M214 ${ry}Q231 150 232 185L221 218`}
        />
        <path
          d="M119 218L143 229M221 218L197 229"
          stroke="#c7a992"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <circle
          cx="126"
          cy={ly}
          r="8"
          fill="currentColor"
          opacity={shoulders ? (side === 'left' ? 0.15 : 0.9) : 0.12}
        />
        <circle
          cx="214"
          cy={ry}
          r="8"
          fill="currentColor"
          opacity={shoulders ? (side === 'right' ? 0.15 : 0.9) : 0.12}
        />
        <g transform={`rotate(${angle} 170 113)`}>
          <rect x="157" y="94" width="26" height="30" rx="9" fill="#c7a992" />
          <ellipse cx="170" cy="76" rx="30" ry="35" fill="#d4b59e" />
          <path
            d="M140 77Q127 37 167 38Q208 37 200 77L190 62Q166 75 149 61Z"
            fill="#39475c"
          />
          <circle cx="170" cy="36" r="13" fill="#39475c" />
          <path
            d="M154 78h5M181 78h5"
            stroke="#596170"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path d="M165 94Q170 97 175 94" stroke="#9b7868" fill="none" />
        </g>
        <g>
          <rect x="8" y="8" width="92" height="103" rx="10" fill="#10141c" />
          <text
            x="54"
            y="22"
            textAnchor="middle"
            fontSize="10"
            fill="currentColor"
          >
            {insetTitle}
          </text>
          {inset}
        </g>
        <text x="170" y="325" textAnchor="middle" fontSize="10" fill="#9baac0">
          镜像跟练 · 双手保持在大腿上
        </text>
      </svg>
      <h1 className="mt-2 text-heading font-bold text-neck" aria-live="polite">
        {heading}
        {countdown > 0 ? ' ' + countdown : ''}
      </h1>
      <p className="text-support">
        {countdown ? '双脚着地，双手放在大腿上' : cue}
      </p>
      <p className="min-h-5 text-support text-neck">
        {!countdown && preview ? '下一步 · ' + preview : ''}
      </p>
      <div
        role="progressbar"
        aria-label="训练进度"
        aria-valuemin={0}
        aria-valuemax={neckShoulder.duration}
        aria-valuenow={elapsed / 1000}
        className="mt-1 flex gap-1"
      >
        {neckShoulder.stages.map(({ start, end }) => (
          <div
            key={start}
            className="h-1.5 overflow-hidden rounded-pill bg-border"
            style={{ flex: end - start }}
          >
            <div
              className="h-full bg-neck"
              style={{
                width:
                  100 *
                    Math.min(
                      1,
                      Math.max(0, (elapsed / 1000 - start) / (end - start)),
                    ) +
                  '%',
              }}
            />
          </div>
        ))}
      </div>
      <div className="mt-1 flex justify-between text-caption text-secondary tabular-nums">
        <span>
          {stage.index + 1} / {neckShoulder.stages.length}
        </span>
        <span>
          剩余 {Math.max(1, Math.round(neckShoulder.duration - elapsed / 1000))}{' '}
          秒
        </span>
      </div>
    </section>
  )
}
