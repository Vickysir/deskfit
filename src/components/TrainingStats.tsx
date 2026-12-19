import { useEffect } from 'react'
import { refreshStats, useStats } from '../stores/stats'
import { completionPrefix } from '../storage/completions'

export function TrainingStats() {
  const stats = useStats((state) => state.stats)
  useEffect(() => {
    let timer: number
    function sync() {
      refreshStats()
      clearTimeout(timer)
      const now = new Date()
      const midnight = new Date(now).setHours(24, 0, 0, 0)
      timer = window.setTimeout(sync, midnight - now.getTime())
    }
    function onStorage(event: StorageEvent) {
      if (event.key === null || event.key.startsWith(completionPrefix))
        refreshStats()
    }
    sync()
    window.addEventListener('storage', onStorage)
    window.addEventListener('pageshow', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('pageshow', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])
  const metrics = [
    { label: '今日训练', value: stats?.count, unit: '次' },
    { label: '今日时长', value: stats?.todayMinutes, unit: '分钟' },
    { label: '累计时长', value: stats?.totalMinutes, unit: '分钟' },
  ]
  return (
    <dl
      aria-label="训练统计"
      className="mt-4 grid grid-cols-3 rounded-card bg-surface py-3 text-support text-secondary"
    >
      {metrics.map(({ label, value, unit }, index) => (
        <div key={label} className="pl-3">
          <dt>{label}</dt>
          <dd className="mt-1 flex flex-wrap items-baseline gap-x-1">
            <strong
              className={
                index === 0
                  ? 'text-title text-brand'
                  : 'text-title text-primary'
              }
            >
              {value === undefined ? '—' : Number(value.toFixed(1))}
            </strong>
            {unit}
          </dd>
        </div>
      ))}
    </dl>
  )
}
