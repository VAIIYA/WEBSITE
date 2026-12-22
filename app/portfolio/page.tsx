import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import Portfolio from '@/components/Portfolio'
import { getDictionary } from '@/lib/i18n/server'

export function generateMetadata(): Metadata {
  return getDictionary().meta.portfolio
}

export default function PortfolioPage() {
  const t = getDictionary().portfolio
  return (
    <main className="bg-ivory text-ink">
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
      />
      <Portfolio />
    </main>
  )
}
