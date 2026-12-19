import { useReducedMotion } from 'motion/react'
import { choreography } from '../engine/choreography'
import { anklePump } from '../exercises/anklePump'

function Leg({ right = false, angle }: { right?: boolean; angle: number }) {
  const x = right ? 258 : 217,
    y = right ? 296 : 298
  // Rotate the ankle around the grounded heel or forefoot, keeping the knee fixed.
  const pivot = angle < 0 ? -12 : 44,
    rad = (angle * Math.PI) / 180
  const ax = x + pivot - pivot * Math.cos(rad) + 16 * Math.sin(rad)
  const ay = y - pivot * Math.sin(rad) - 16 * Math.cos(rad)
  return (
    <g>
      <path
        d={`M${right ? 237 : 217} 205 L${ax} ${ay}`}
        stroke={right ? '#526e90' : '#a6c9ff'}
        strokeWidth={right ? 23 : 25}
        strokeLinecap="round"
      />
      <g transform={`translate(${x} ${y}) rotate(${angle} ${pivot} 0)`}>
        <path
          d="M-12 -25 Q0 -32 12 -20 L39 -8 Q49 -3 44 0 H-12Z"
          fill={right ? '#65dbce' : '#c8f65b'}
        />
      </g>
    </g>
  )
}

export function AnklePumpScene({
  elapsed,
  countdown,
  heading,
  index,
}: {
  elapsed: number
  countdown: number
  heading: string
  index: number
}) {
  const reduced = useReducedMotion()
  const seconds = elapsed / 1000
  const { left, right, cue } = choreography(countdown ? -1 : seconds)
  const phase =
    left.label === right.label
      ? '双脚 · ' + left.label
      : left.label === '放松'
        ? '右脚 · ' + right.label
        : right.label === '放松'
          ? '左脚 · ' + left.label
          : '左右错峰'
  return (
    <>
      <div
        className="mt-4 flex gap-1"
        role="progressbar"
        aria-label="训练进度"
        aria-valuenow={Math.floor(seconds)}
        aria-valuemin={0}
        aria-valuemax={anklePump.duration}
      >
        {anklePump.stages.map(({ start, end }) => (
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
      <section className="mt-4 mb-2 rounded-feature bg-ankle-surface px-3 py-3 text-center">
        <div className="flex items-center justify-between text-brand">
          <h1 className="font-bold" aria-live="polite">
            {index + 1} / {anklePump.stages.length} · {heading}
          </h1>
          <span className="text-title font-bold tabular-nums">
            {countdown || Math.ceil(anklePump.duration - seconds)} 秒
          </span>
        </div>
        <svg
          viewBox="0 0 360 320"
          className="mx-auto h-[clamp(150px,36dvh,340px)] [@media(max-height:680px)]:h-[28dvh] w-full"
          role="img"
          aria-label="完整坐姿和双脚动作示意"
        >
          <ellipse cx="195" cy="298" rx="135" ry="7" fill="#10141c" />
          <path
            d="M112 130 L120 215 M125 220 V296 M205 220 V296"
            stroke="#56667c"
            strokeWidth="10"
            fill="none"
            strokeLinecap="round"
          />
          <rect x="95" y="108" width="22" height="100" rx="11" fill="#6c87a7" />
          <rect x="105" y="207" width="119" height="17" rx="8" fill="#809fbe" />
          <circle cx="130" cy="30" r="13" fill="#363e60" />
          <path
            d="M130 25 Q150 8 174 20 Q190 30 187 49 L177 69 Q149 77 135 57Z"
            fill="#363e60"
          />
          <path
            d="M151 32 Q170 24 181 34 L184 45 L190 51 L184 57 Q181 72 166 73 L151 65Z"
            fill="#f5cfb7"
          />
          <path
            d="M140 29 Q161 12 181 29 Q177 43 151 45 L145 57Z"
            fill="#363e60"
          />
          <circle cx="178" cy="45" r="2" fill="#363e60" />
          <path d="M153 65 V84 L172 89 L170 68" fill="#efc0a7" />
          <path
            d="M151 78 Q176 83 180 105 L178 178 H132 Q134 150 130 117 Q127 90 151 78"
            fill="#91b7ef"
          />
          <path
            d="M132 176 Q150 172 178 179 L225 183 Q243 185 245 202 L243 218 H151 Q128 217 128 197Z"
            fill="#526e90"
          />
          <path
            d="M145 190 Q146 181 165 181 L221 184 Q235 185 235 199 L231 215 H161 Q143 215 145 190"
            fill="#7495b9"
          />
          <path d="M143 94 Q150 86 160 95 L168 124 L145 130Z" fill="#a6c9ff" />
          <path
            d="M146 126 L164 121 L170 153 Q172 159 181 161 L213 173 L210 184 L163 173 Q154 170 151 158Z M209 173 Q223 170 235 177 L243 183 Q244 188 237 188 L213 184Z"
            fill="#f5cfb7"
          />
          <Leg right angle={reduced ? 0 : right.angle} />
          <Leg angle={reduced ? 0 : left.angle} />
          <path d="M190 299 H315" stroke="#6a7789" />
          <rect x="10" y="10" width="95" height="108" rx="10" fill="#10141c" />
          {[left, right].map(({ angle, label }, i) => {
            const color = i ? '#65dbce' : '#c8f65b'
            return (
              <g key={i} transform={`translate(${i ? 78 : 35} 0)`}>
                <g
                  opacity={label === '放松' ? 0.4 : 1}
                  transform={`translate(0 ${reduced ? 0 : -Math.abs(angle) / 5})`}
                >
                  <path
                    d="M0 25 V61"
                    stroke="#a6c9ff"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  <rect
                    x="-11"
                    y="57"
                    width="22"
                    height="25"
                    rx="8"
                    fill={color}
                  />
                </g>
                <text y="101" fill={color} fontSize="15" textAnchor="middle">
                  {i ? '右' : '左'}
                </text>
              </g>
            )
          })}
        </svg>
        <p className="text-title font-bold">
          {countdown ? '双脚自然着地' : phase}
        </p>
        <div className="mx-auto my-1 grid max-w-xs grid-cols-2">
          <span className="text-brand">左 · {left.label}</span>
          <span className="text-[#65dbce]">右 · {right.label}</span>
        </div>
        <p className="text-support text-secondary">
          {countdown ? '准备进入 · ' + anklePump.stages[index]?.title : cue}
        </p>
      </section>
    </>
  )
}
