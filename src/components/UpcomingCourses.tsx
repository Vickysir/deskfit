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
    title: '下肢激活',
    color: 'text-brand',
    icon: (
      <>
        <ellipse cx="-5" cy="-2" rx="3" ry="8" transform="rotate(15)" />
        <ellipse cx="5" cy="3" rx="3" ry="8" transform="rotate(-15)" />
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
        <span className="text-support text-secondary">COMING SOON</span>
      </div>
      <ul className="grid grid-cols-2 gap-2">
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
