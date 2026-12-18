import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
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
