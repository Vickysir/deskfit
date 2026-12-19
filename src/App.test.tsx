import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import { MovementPanel } from './components/MovementPanel'
import { eyeRest } from './exercises/eyeRest'
import { App } from './App'
import { PageContainer } from './components/PageContainer'

it('renders the brand and a single page heading', () => {
  const html = renderToStaticMarkup(<App />)
  expect(html).toContain('DESKFIT.')
  expect(html.match(/<h1\b/g)).toHaveLength(1)
  expect(html).toMatch(/<h1[^>]*>今天，动一动。<\/h1>/)
  expect(html).toContain('给身体一点休息时间')
})

it('places children inside the main landmark', () => {
  const html = renderToStaticMarkup(
    <PageContainer>
      <p>Content</p>
    </PageContainer>,
  )
  expect(html).toMatch(/^<main[^>]*><p>Content<\/p><\/main>$/)
})

it('shows the three eye rest segments and remaining time during far viewing', () => {
  const html = renderToStaticMarkup(
    <MovementPanel
      course={eyeRest}
      elapsed={30000}
      countdown={0}
      index={1}
      heading="远眺"
    >
      <p>现在看向远处，放松双眼。</p>
    </MovementPanel>,
  )
  expect(html).toContain('2 / 3 · 远眺')
  expect(html).toContain('30 秒')
  expect(html.match(/flex:([0-9]+)/g)).toEqual([
    'flex:15',
    'flex:30',
    'flex:15',
  ])
  expect(html.match(/width:[0-9]+%/g)).toEqual([
    'width:100%',
    'width:50%',
    'width:0%',
  ])
})
