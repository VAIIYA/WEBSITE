import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import ShopGrid from '@/components/ShopGrid'
import { getShopProducts, STORE_URL, type ShopProduct } from '@/lib/printify'

export const metadata: Metadata = {
  title: 'Shop',
  description: 'AI-designed phone cases and posters, printed on demand.',
}

export const revalidate = 3600

export default async function ShopPage() {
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
        eyebrow="Shop"
        title="Prints and cases, designed with AI."
        description="Every design is printed on demand and shipped to your door. Checkout happens in our Printify store."
      >
        <a href={STORE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
          Visit the store
        </a>
      </PageHero>

      <section className="mx-auto max-w-site px-4 pb-24 sm:px-6 lg:px-10 lg:pb-32">
        {failed || products.length === 0 ? (
          <p className="py-16 text-center text-[#5E5D59]">
            Browse everything in our{' '}
            <a href={STORE_URL} target="_blank" rel="noopener noreferrer" className="link-arrow">
              store
            </a>
            .
          </p>
        ) : (
          <>
            <ShopGrid products={products} />
            <div className="mt-10 flex justify-center">
              <a href={STORE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-light">
                See all products in the store
              </a>
            </div>
          </>
        )}
      </section>
    </main>
  )
}
