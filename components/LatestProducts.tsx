import Link from 'next/link'
import { getDictionary } from '@/lib/i18n/server'
import { getShopProducts, type ShopProduct } from '@/lib/printify'

/** The newest shop products for the home page. Renders nothing when the store can't be read. */
export default async function LatestProducts() {
  const t = getDictionary().home
  let products: ShopProduct[] = []
  try {
    // Printify product ids are incremental, so the highest ids are the most recently added.
    products = (await getShopProducts()).sort((a, b) => Number(b.id) - Number(a.id)).slice(0, 5)
  } catch (err) {
    console.error('Home: could not load shop products', err)
  }
  if (products.length === 0) return null

  return (
    <section className="mx-auto max-w-site px-4 pb-20 sm:px-6 lg:px-10 lg:pb-28">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-serif text-4xl leading-tight sm:text-5xl">{t.newInShop}</h2>
        <Link href="/shop" className="link-arrow">
          {t.viewShop} &rarr;
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {products.map((p, i) => (
          <a
            key={p.id}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex-col rounded-2xl bg-[#F0EEE6] p-2.5 transition-colors hover:bg-[#E8E6DC] ${
              i === 4 ? 'hidden lg:flex' : 'flex'
            }`}
          >
            <div className="relative aspect-square overflow-hidden rounded-xl bg-[#E8E6DC]">
              {p.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              )}
            </div>
            <div className="flex flex-1 flex-col gap-2 p-2 pt-3">
              <h3 className="line-clamp-2 text-sm font-medium leading-snug text-ink">{p.title}</h3>
              {p.price && <p className="mt-auto text-sm text-[#5E5D59]">{p.price}</p>}
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
