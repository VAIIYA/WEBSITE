import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import ShopGrid from '@/components/ShopGrid'
import Link from 'next/link'
import { getShopProducts, type ShopProduct } from '@/lib/gelato'

export const metadata: Metadata = {
  title: 'Shop',
  description: 'AI-designed phone cases, printed on demand and shipped worldwide.',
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
        title="Phone cases, designed with AI."
        description="Every design is printed on demand and shipped to your door."
      >
        <Link href="/contact" className="btn btn-dark">
          Order or ask a question
        </Link>
      </PageHero>

      <section className="mx-auto max-w-site px-4 pb-24 sm:px-6 lg:px-10 lg:pb-32">
        {failed || products.length === 0 ? (
          <p className="py-16 text-center text-[#5E5D59]">
            The shop is being restocked. Please check back soon.
          </p>
        ) : (
          <ShopGrid products={products} />
        )}
      </section>
    </main>
  )
}
