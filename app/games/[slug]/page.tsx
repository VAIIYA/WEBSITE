import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { displayName, portfolioApps } from '@/lib/portfolio'
import TitlePage from '@/components/TitlePage'
import { getLocale } from '@/lib/i18n/server'
import { localizeApp } from '@/lib/i18n/apps'

type Params = { slug: string }

const titles = portfolioApps.filter((a) => a.category === 'game')

export const dynamicParams = false
// The language comes from a cookie, so these pages render per request.
export const dynamic = 'force-dynamic'

export function generateStaticParams() {
  return titles.map((a) => ({ slug: a.id }))
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const source = titles.find((a) => a.id === params.slug)
  if (!source) return {}
  const app = localizeApp(source, getLocale())
  return {
    title: `${displayName(app.name)} — ${app.summary}`,
    description: app.about.find((b) => b.t === 'p')?.text ?? app.summary,
  }
}

export default function Page({ params }: { params: Params }) {
  const app = titles.find((a) => a.id === params.slug)
  if (!app) notFound()
  return <TitlePage app={app} />
}
