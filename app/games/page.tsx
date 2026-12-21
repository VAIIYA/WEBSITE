import type { Metadata } from 'next'
import { portfolioApps } from '@/lib/portfolio'
import PageHero from '@/components/PageHero'
import PlayButton from '@/components/PlayButton'
import TitleCard from '@/components/TitleCard'
import { PLAY_PROFILE_URL } from '@/lib/portfolio'
import { getDictionary } from '@/lib/i18n/server'

export function generateMetadata(): Metadata {
  return getDictionary().meta.games
}

export default function GamesPage() {
  const dict = getDictionary()
  const t = dict.games
  const games = portfolioApps.filter((app) => app.category === 'game')

  return (
    <main className="bg-ivory text-ink">
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
      >
        <PlayButton href={PLAY_PROFILE_URL} size="lg" label={dict.common.allGamesOn} />
      </PageHero>

      <section className="mx-auto max-w-site px-4 pb-24 sm:px-6 lg:px-10 lg:pb-32">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {games.map((game) => (
            <TitleCard key={game.id} app={game} />
          ))}
        </div>
      </section>
    </main>
  )
}
