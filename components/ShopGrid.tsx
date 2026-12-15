'use client'

import { useMemo, useState } from 'react'
import type { ShopProduct } from '@/lib/printify'

export default function ShopGrid({ products }: { products: ShopProduct[] }) {
  const [query, setQuery] = useState('')

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter((p) => !q || p.title.toLowerCase().includes(q))
  }, [products, query])

  return (
    <>
      <div className="mb-8 flex sm:justify-end">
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
            <a
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-2xl bg-[#F0EEE6] p-2.5 transition-colors hover:bg-[#E8E6DC]"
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
                <h2 className="text-sm font-medium leading-snug text-ink">{p.title}</h2>
                {p.price && <p className="mt-auto text-sm text-[#5E5D59]">{p.price}</p>}
              </div>
            </a>
          ))}
        </div>
      )}
    </>
  )
}
