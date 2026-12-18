import { useReducedMotion } from 'motion/react'

function WindowView() {
  return (
    <>
      <rect x="46" y="10" width="148" height="132" rx="28" fill="#426961" />
      <clipPath id="pane">
        <rect x="54" y="18" width="132" height="112" rx="21" />
      </clipPath>
      <g clipPath="url(#pane)">
        <rect width="200" height="140" fill="#8fc9c3" />
        <circle cx="147" cy="52" r="15" fill="#f9e6b3" />
        <path d="M45 86L85 50 129 95 164 70 200 91V140H45Z" fill="#569896" />
        <path d="M42 86Q89 67 135 106L202 118V140H42Z" fill="#39716c" />
        <path d="M43 137Q123 85 193 89V141Z" fill="#26544f" />
        <path d="M120 10V140" stroke="#d1ede1" strokeWidth="5" />
      </g>
      <rect
        x="54"
        y="18"
        width="132"
        height="112"
        rx="21"
        fill="none"
        stroke="#d1ede1"
        strokeWidth="6"
      />
      <rect x="35" y="132" width="170" height="8" rx="4" fill="#99cbbd" />
    </>
  )
}

export function EyeScene({
  scene,
  elapsed,
}: {
  scene: string
  elapsed: number
}) {
  const reduced = useReducedMotion()
  const closed = scene === 'rest'
  const pulse = reduced ? 0 : Math.sin(elapsed / 1000)
  const distance = Math.min(
    ...[2600, 6400, 9700, 13600].map((time) => Math.abs(time - elapsed)),
  )
  const openness = closed ? 0 : reduced ? 1 : Math.min(1, distance / 210)
  const top = 116 - 116 * openness
  const bottom = 116 + 40 * openness
  const lid = 'M38 76 Q120 ' + top + ' 202 76'
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 156"
      className="mx-auto my-4 w-full max-w-60 [@media(max-height:680px)]:my-1 [@media(max-height:680px)]:max-h-20"
    >
      {scene === 'window' ? (
        <WindowView />
      ) : (
        <>
          <circle
            cx="120"
            cy="78"
            r={70 + (closed ? pulse * 3 : 0)}
            fill="#65dbce"
            opacity=".07"
          />
          <circle
            cx="120"
            cy="78"
            r="60"
            stroke="#65dbce"
            opacity=".32"
            strokeDasharray="3 6"
            fill="none"
          />
          <clipPath id="eyelids">
            <path d={lid + ' Q120 ' + bottom + ' 38 76Z'} />
          </clipPath>
          <g clipPath="url(#eyelids)">
            <rect width="240" height="156" fill="#d5f2e9" />
            <circle cx="120" cy="76" r="39" fill="#3f9b91" />
            <circle cx="120" cy="76" r="29" fill="#50b6a7" />
            <circle cx="120" cy="76" r="22" fill="#132e2e" />
            <circle cx="133" cy="62" r="8" fill="white" />
            <circle cx="108" cy="86" r="3" fill="#bce9df" />
          </g>
          <path
            d={lid}
            stroke="#84d9c8"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          {closed && (
            <path
              d="M62 87l-8 9m36 0-4 10m34-10v12m30-12 4 10m24-19 8 9"
              stroke="#84d9c8"
              strokeWidth="4"
              strokeLinecap="round"
            />
          )}
        </>
      )}
    </svg>
  )
}
