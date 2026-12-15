'use client'

import { useMemo, useState } from 'react'
import type { ShopProduct } from '@/lib/gelato'

const filters = ['All', 'iPhone', 'Samsung'] as const

export default function ShopGrid({ products }: { products: ShopProduct[] }) {
  const [device, setDevice] = useState<(typeof filters)[number]>('All')
  const [query, setQuery] = useState('')

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter(
      (p) => (device === 'All' || p.device === device) && (!q || p.title.toLowerCase().includes(q))
    )
  }, [products, device, query])

  return (
    <>
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2" role="group" aria-label="Filter by device">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setDevice(f)}
              aria-pressed={device === f}
              className={`rounded-md px-3 py-1.5 text-[13px] transition-colors ${
                device === f ? 'bg-ink text-ivory' : 'bg-[#F0EEE6] text-[#3D3D3A] hover:bg-[#E8E6DC]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search designs"
          aria-label="Search designs"
          className="w-full rounded-md border border-[#D1CFC5] bg-ivory px-3 py-1.5 text-sm text-ink placeholder:text-[#87867F] sm:w-64"
        />
      </div>

      {visible.length === 0 ? (
        <p className="py-16 text-center text-[#5E5D59]">No products match.</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {visible.map((p) => (
            <article key={p.id} className="group flex flex-col rounded-2xl bg-[#F0EEE6] p-2.5">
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
                <h2 className="text-sm font-medium leading-snug text-ink">{p.title}</h2>
                <div className="mt-auto flex flex-wrap gap-1.5 text-xs text-[#5E5D59]">
                  {p.style && <span className="rounded border border-[#D1CFC5] px-1.5 py-0.5">{p.style}</span>}
                  <span className="rounded border border-[#D1CFC5] px-1.5 py-0.5">{p.variantCount} models</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  )
}
