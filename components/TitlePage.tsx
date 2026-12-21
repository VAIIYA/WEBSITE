import Link from 'next/link'
import { displayName, portfolioApps, titlePath, type PortfolioApp } from '@/lib/portfolio'
import PageHero from '@/components/PageHero'
import PlayButton from '@/components/PlayButton'
import DescriptionBlocks from '@/components/DescriptionBlocks'
import TitleBanner from '@/components/TitleBanner'
import { getDictionary, getLocale } from '@/lib/i18n/server'
import { localizeApp } from '@/lib/i18n/apps'


/** Detail page for one game or app. */
export default function TitlePage({ app: source }: { app: PortfolioApp }) {
  const locale = getLocale()
  const dict = getDictionary()
  const t = dict.detail
  const app = localizeApp(source, locale)
  const isGame = app.category === 'game'
  const live = app.status === 'live' && Boolean(app.playStoreUrl)
  const others = portfolioApps.filter((a) => a.id !== app.id).map((a) => localizeApp(a, locale))
  const listPath = isGame ? '/games' : '/apps'

  const glance: { label: string; value: string }[] = [
    { label: t.type, value: isGame ? t.game : t.app },
    { label: t.platform, value: t.android },
    { label: t.status, value: live ? t.available : t.inDev },
  ]
  if (app.facts?.category) glance.push({ label: t.category, value: t.categories[app.facts.category] ?? app.facts.category })
  if (app.facts?.rating) glance.push({ label: t.rating, value: app.facts.rating })
  if (app.facts?.ads !== undefined) glance.push({ label: t.ads, value: app.facts.ads ? t.hasAds : t.noAds })
  if (app.tech?.length) glance.push({ label: t.builtWith, value: app.tech.join(', ') })

  return (
    <main className="bg-ivory text-ink">
      <PageHero
        eyebrow={`${isGame ? t.game : t.app} · ${t.eyebrowSuffix}`}
        title={displayName(app.name)}
        description={app.summary}
        media={<TitleBanner app={app} />}
      >
        {live && app.playStoreUrl ? (
          <PlayButton href={app.playStoreUrl} size="lg" />
        ) : (
          <span className="inline-flex items-center rounded-xl border border-[#D1CFC5] px-5 py-3.5 text-[0.95rem] text-[#5E5D59]">
            {t.comingSoonPlay}
          </span>
        )}
        <Link href={listPath} className="btn btn-light !py-3.5">
          &larr; {isGame ? t.allGames : t.allApps}
        </Link>
      </PageHero>

      <section className="border-y border-[#E8E6DC]">
        <div className="mx-auto grid max-w-site grid-cols-1 gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-10 lg:py-28">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="eyebrow mb-4">{t.atAGlance}</p>
              <dl className="border-t border-[#D1CFC5] text-[15px]">
                {glance.map((g) => (
                  <div key={g.label} className="grid grid-cols-3 gap-4 border-b border-[#D1CFC5] py-3">
                    <dt className="text-[#5E5D59]">{g.label}</dt>
                    <dd className="col-span-2">{g.value}</dd>
                  </div>
                ))}
              </dl>
              {live && app.playStoreUrl && (
                <div className="mt-6">
                  <PlayButton href={app.playStoreUrl} />
                </div>
              )}
              <Link href={`${titlePath(app)}/privacy-policy`} className="link-arrow mt-6">
                {t.privacy} <span aria-hidden="true">&rarr;</span>
              </Link>
              {app.links?.map((l) => (
                <Link key={l.href} href={l.href} className="link-arrow mt-3">
                  {l.label} <span aria-hidden="true">&rarr;</span>
                </Link>
              ))}
            </div>
          </aside>

          <div className="lg:col-span-8">
            <h2 className="mb-8 font-serif text-4xl leading-tight sm:text-5xl">
              {isGame ? t.aboutGame : t.aboutApp}
            </h2>
            <DescriptionBlocks blocks={app.about} />
          </div>
        </div>
      </section>

      {app.screenshots && app.screenshots.length > 0 && (
        <section className="mx-auto max-w-site px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <h2 className="mb-10 font-serif text-4xl leading-tight sm:text-5xl">{t.screenshots}</h2>
          <div className={`grid gap-4 ${app.landscapeScreenshots ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-2 sm:grid-cols-4'}`}>
            {app.screenshots.map((shot) => (
              <div
                key={shot.src}
                className={`relative overflow-hidden rounded-xl bg-[#F0EEE6] ${app.landscapeScreenshots ? 'aspect-video' : 'aspect-[9/16]'}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={shot.src} alt={shot.alt} className="absolute inset-0 h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </section>
      )}

      {live && app.playStoreUrl && (
        <section className="bg-ink text-ivory">
          <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:py-28">
            <h2 className="font-serif text-4xl leading-tight sm:text-5xl">{t.download.replace('{name}', displayName(app.name))}</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[#B0AEA5]">{t.availableOnPlay}</p>
            <div className="mt-8 flex justify-center">
              <PlayButton href={app.playStoreUrl} size="lg" tone="light" />
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-site px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <h2 className="mb-10 font-serif text-4xl leading-tight sm:text-5xl">{t.more}</h2>
        <ul className="border-t border-[#D1CFC5]">
          {others.map((o) => (
            <li key={o.id} className="border-b border-[#D1CFC5]">
              <Link href={titlePath(o)} className="group flex items-baseline justify-between gap-6 py-6">
                <span className="font-serif text-3xl">{displayName(o.name)}</span>
                <span className="hidden flex-1 text-[15px] text-[#5E5D59] sm:block">{o.summary}</span>
                <span aria-hidden="true" className="text-xl text-[#87867F] transition-transform group-hover:translate-x-1 group-hover:text-ink">&rarr;</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
