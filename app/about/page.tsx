import type { Metadata } from 'next'
import Link from 'next/link'
import PageHero from '@/components/PageHero'
import { getDictionary } from '@/lib/i18n/server'

export function generateMetadata(): Metadata {
  return getDictionary().meta.about
}

export default function AboutPage() {
  const t = getDictionary().about
  return (
    <main className="bg-ivory text-ink">
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
      >
        <Link href="/portfolio" className="btn btn-dark">{t.viewPortfolio}</Link>
      </PageHero>

      <section className="border-y border-[#E8E6DC]">
        <div className="mx-auto grid max-w-site grid-cols-1 gap-8 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-10 lg:py-28">
          <p className="eyebrow lg:col-span-3">{t.howWeBuild}</p>
          <div className="space-y-8 lg:col-span-9">
            <p className="font-serif text-3xl leading-[1.2] sm:text-[40px]">
              {t.question}
            </p>
            <div className="grid grid-cols-1 gap-8 text-[17px] leading-relaxed text-[#3D3D3A] md:grid-cols-2">
              <p>{t.p1}</p>
              <p>{t.p2}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-site px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <h2 className="mb-12 font-serif text-4xl leading-tight sm:text-5xl">{t.whyNative}</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {t.principles.map((p, i) => (
            <div key={p.title} className="rounded-2xl bg-[#F0EEE6] p-7">
              <span className="font-mono text-xs text-[#87867F]">0{i + 1}</span>
              <h3 className="mb-3 mt-8 font-serif text-2xl">{p.title}</h3>
              <p className="text-[15px] leading-relaxed text-[#3D3D3A]">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink text-ivory">
        <div className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 lg:py-32">
          <p className="eyebrow !text-[#B0AEA5]">{t.vision}</p>
          <p className="mt-6 font-serif text-3xl leading-[1.25] sm:text-4xl">
            {t.visionText}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-site px-4 py-24 text-center sm:px-6 lg:px-10 lg:py-32">
        <h2 className="mx-auto max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">{t.ctaTitle}</h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#3D3D3A]">
          {t.ctaText}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="btn btn-dark">{t.contactUs}</Link>
          <a href="https://x.com/VAIIYA_MEDIA" target="_blank" rel="noopener noreferrer" className="btn btn-light">
            {t.follow}
          </a>
        </div>
      </section>
    </main>
  )
}
