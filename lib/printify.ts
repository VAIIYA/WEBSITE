import 'server-only'

export const STORE_URL = 'https://vaiiya.printify.me'

export type ShopProduct = {
  id: string
  title: string
  image: string | null
  price: string | null
  url: string
}

const decode = (s: string) =>
  s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')

/**
 * Reads the public Printify Pop-Up Store page (no API token needed).
 * The page lists the first 24 products; the rest sit behind "View all" in the store itself.
 * Cached for an hour.
 */
export async function getShopProducts(): Promise<ShopProduct[]> {
  const res = await fetch(`${STORE_URL}/products`, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; VAIIYA-site)' },
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error(`Printify store ${res.status}`)
  const html = await res.text()

  // Each card: <img src alt> ... title link ... price span. Split on the image link to the product.
  const cards = html.split('<a class="block w-full overflow-hidden" href="/product/').slice(1)
  const seen = new Set<string>()
  const products: ShopProduct[] = []
  for (const card of cards) {
    const id = card.match(/^(\d+)"/)?.[1]
    if (!id || seen.has(id)) continue
    seen.add(id)
    const image = card.match(/<img src="([^"]+)"/)?.[1]
    const title = card.match(/<img[^>]*alt="([^"]*)"/)?.[1]
    const price = card.match(/data-testid="variantPrice">([^<]+)</)?.[1]
    if (!title) continue
    products.push({
      id,
      title: decode(title),
      image: image ? decode(image) : null,
      price: price ? decode(price) : null,
      url: `${STORE_URL}/product/${id}`,
    })
  }
  return products
}
