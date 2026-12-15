import 'server-only'

const API = 'https://ecommerce.gelatoapis.com/v1'
export type ShopProduct = {
  id: string
  title: string
  image: string | null
  variantCount: number
  device: 'iPhone' | 'Samsung' | 'Other'
  style: string | null
}

type GelatoProduct = {
  id: string
  previewUrl?: string | null
  title: string
  variants?: { isHidden?: boolean }[]
}

async function gelato<T>(path: string): Promise<T> {
  const key = process.env.GELATO_API_KEY
  if (!key) throw new Error('GELATO_API_KEY is not set')
  const res = await fetch(`${API}${path}`, {
    headers: { 'X-API-KEY': key },
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error(`Gelato ${res.status} on ${path.split('?')[0]}`)
  return res.json() as Promise<T>
}

function detectDevice(title: string): ShopProduct['device'] {
  if (/samsung/i.test(title)) return 'Samsung'
  if (/iphone/i.test(title)) return 'iPhone'
  return 'Other'
}

function detectStyle(title: string): string | null {
  if (/stevig|tough/i.test(title)) return 'Tough'
  if (/slank|slim/i.test(title)) return 'Slim'
  if (/flexibel|flexi/i.test(title)) return 'Flexi'
  return null
}

/** All products of the connected Gelato store. Cached for an hour. */
export async function getShopProducts(): Promise<ShopProduct[]> {
  const storeId = process.env.GELATO_STORE_ID || (await gelato<{ stores: { id: string }[] }>('/stores')).stores[0]?.id
  if (!storeId) return []

  const all: GelatoProduct[] = []
  for (let offset = 0; offset < 1000; offset += 100) {
    const { products } = await gelato<{ products: GelatoProduct[] }>(
      `/stores/${storeId}/products?limit=100&offset=${offset}`
    )
    all.push(...products)
    if (products.length < 100) break
  }

  return all.map((p) => ({
    id: p.id,
    title: p.title.trim(),
    // Signed Gelato link, valid for 24h. The page revalidates hourly, so it is always fresh.
    image: p.previewUrl || null,
    variantCount: (p.variants ?? []).filter((v) => !v.isHidden).length,
    device: detectDevice(p.title),
    style: detectStyle(p.title),
  }))
}
