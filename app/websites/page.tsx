import type { Metadata } from 'next'
import Link from 'next/link'
import PageHero from '@/components/PageHero'
import FeatureList from '@/components/FeatureList'
import CtaBand from '@/components/CtaBand'
import { getDictionary } from '@/lib/i18n/server'

export function generateMetadata(): Metadata {
  return getDictionary().meta.websites
}

export default function WebsitesPage() {
  const t = getDictionary().websites
  return (
    <main className="bg-ivory text-ink">
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
      >
        <Link href="/contact" className="btn btn-dark">{t.startBuild}</Link>
      </PageHero>

      <section className="mx-auto max-w-site px-4 pb-20 sm:px-6 lg:px-10 lg:pb-28">
        <FeatureList items={t.stack} />
      </section>

      <section className="bg-[#F0EEE6]">
        <div className="mx-auto max-w-site px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <h2 className="mb-12 font-serif text-4xl leading-tight sm:text-5xl">{t.howWeBuild}</h2>
          <ul className="border-t border-[#D1CFC5]">
            {t.process.map((p, i) => (
              <li key={p.title} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-[#D1CFC5] py-8 md:grid-cols-12 md:items-baseline">
                <span className="font-mono text-xs text-[#87867F] md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-serif text-3xl md:col-span-4">{p.title}</h3>
                <p className="col-start-2 text-[15px] leading-relaxed text-[#3D3D3A] md:col-span-6 md:col-start-6">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={t.ctaTitle} text={t.ctaText}>
        <Link href="/contact" className="btn btn-dark">{t.startBuild}</Link>
      </CtaBand>
    </main>
  )
}
