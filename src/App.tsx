import { useEffect } from 'react'
import { Player } from './components/Player'
import { observeInterruptions, useTraining } from './stores/training'
import { PageContainer } from './components/PageContainer'
import { EyeRestCard } from './components/EyeRestCard'
import { TrainingStats } from './components/TrainingStats'
import { UpcomingCourses } from './components/UpcomingCourses'

export function App() {
  const training = useTraining((state) => state.player !== null)
  useEffect(observeInterruptions, [])
  if (training) return <Player />
  return (
    <PageContainer>
      <p className="text-body text-brand">DESKFIT.</p>
      <h1 className="mt-5 text-heading font-bold">今天，动一动。</h1>
      <p className="mt-1 text-support text-secondary">给身体一点休息时间</p>
      <TrainingStats />
      <EyeRestCard />
      <UpcomingCourses />
      <footer className="mt-6 border-t border-border pt-6 text-center text-caption text-mint">
        <p>SCIENCE · CLASSICS · DELIGHT</p>
        <p className="mt-1 text-support text-secondary">
          让运动像听一首歌一样自然
        </p>
      </footer>
    </PageContainer>
  )
}
