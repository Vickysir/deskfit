import type { ReactNode } from 'react'

export function PageContainer({ children }: { children: ReactNode }) {
  return <main className="page-container mx-auto max-w-page">{children}</main>
}
