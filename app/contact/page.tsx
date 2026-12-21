import type { Metadata } from 'next'
import { getDictionary } from '@/lib/i18n/server'
import PageHero from '@/components/PageHero'
import IndestructibleSocialsSection from '@/components/IndestructibleSocialsSection'

export function generateMetadata(): Metadata {
  return getDictionary().meta.contact
}

export default function ContactPage() {
  const t = getDictionary().contact
  return (
    <main className="bg-ivory text-ink">
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
      />
      <IndestructibleSocialsSection t={t} />
    </main>
  )
}
