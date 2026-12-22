import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import ShopGrid from '@/components/ShopGrid'
import { getDictionary } from '@/lib/i18n/server'
import { getShopProducts, STORE_URL, type ShopProduct } from '@/lib/printify'

export function generateMetadata(): Metadata {
  return getDictionary().meta.shop
}

export default async function ShopPage() {
  const t = getDictionary().shop
  let products: ShopProduct[] = []
  let failed = false
  try {
    products = await getShopProducts()
  } catch (err) {
    console.error('Shop: could not load Gelato products', err)
    failed = true
  }

  return (
    <main className="bg-ivory text-ink">
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
      >
        <a href={STORE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
          {t.visitStore}
        </a>
      </PageHero>

      <section className="mx-auto max-w-site px-4 pb-24 sm:px-6 lg:px-10 lg:pb-32">
        {failed || products.length === 0 ? (
          <p className="py-16 text-center text-[#5E5D59]">
            {t.browsePrefix}{' '}
            <a href={STORE_URL} target="_blank" rel="noopener noreferrer" className="link-arrow">
              {t.store}
            </a>
            .
          </p>
        ) : (
          <>
            <ShopGrid products={products} />
            <div className="mt-10 flex justify-center">
              <a href={STORE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-light">
                {t.seeAll}
              </a>
            </div>
          </>
        )}
      </section>
    </main>
  )
}
