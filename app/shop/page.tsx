import Link from 'next/link'
import { products } from '@/lib/products'
import { scentFamilies } from '@/lib/scent-families'
import { ProductCard } from '@/components/product/ProductCard'
import { FadeIn } from '@/components/motion/FadeIn'

interface Props {
  searchParams?: Promise<{ filter?: string }>
}

function getFilterLabel(filter: string | null): string {
  if (!filter) return 'All soaps'
  if (filter === 'best-sellers') return 'Best sellers'
  if (filter === 'new') return 'New arrivals'
  return scentFamilies.find((family) => family.id === filter)?.name ?? 'All soaps'
}

function getFilterHref(filter: string | null, activeFilter: string | null): string {
  if (!filter || filter === activeFilter) return '/shop'
  return `/shop?filter=${filter}`
}

export default async function ShopPage({ searchParams }: Props) {
  const params = await searchParams
  const requestedFilter = params?.filter ?? null
  const scentFamily = requestedFilter
    ? scentFamilies.find((family) => family.id === requestedFilter)
    : undefined
  const activeFilter = requestedFilter === 'best-sellers' || requestedFilter === 'new' || scentFamily
    ? requestedFilter
    : null

  const filtered = (() => {
    if (activeFilter === 'best-sellers') return products.filter((product) => product.bestSeller)
    if (activeFilter === 'new') return products.filter((product) => product.isNew)
    if (scentFamily) {
      const scentFamilySlugs = new Set(scentFamily.products)
      return products.filter((product) => scentFamilySlugs.has(product.slug))
    }
    return products
  })()

  return (
    <div className="pt-[100px]">
      <div className="bg-[var(--color-warm-ivory)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-vein-grey)]">The Collection</span>
            <h1 className="mt-3 font-serif text-5xl font-light text-[var(--color-stone-black)] sm:text-6xl">
              All Soaps
            </h1>
            <p className="mt-4 max-w-md font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
              Ten marbles. Ten scents. One formula. Find the bar for your ritual.
            </p>
          </FadeIn>
        </div>
      </div>

      <div className="sticky top-[100px] z-40 border-b border-[var(--color-vein-grey)]/20 bg-[var(--color-carrara-white)]/95 px-6 py-4 backdrop-blur-sm lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center gap-3 overflow-x-auto">
          <Link
            href="/shop"
            className={`flex-shrink-0 rounded-full border px-4 py-2 font-sans text-xs uppercase tracking-wider transition-colors ${
              !activeFilter
                ? 'border-[var(--color-stone-black)] bg-[var(--color-stone-black)] text-[var(--color-carrara-white)]'
                : 'border-[var(--color-vein-grey)]/30 text-[var(--color-stone-black)] hover:border-[var(--color-stone-black)]'
            }`}
          >
            All
          </Link>

          {[
            { id: 'best-sellers', name: 'Best Sellers' },
            { id: 'new', name: 'New Arrivals' },
          ].map((filter) => (
            <Link
              key={filter.id}
              href={getFilterHref(filter.id, activeFilter)}
              className={`flex-shrink-0 rounded-full border px-4 py-2 font-sans text-xs uppercase tracking-wider transition-colors ${
                activeFilter === filter.id
                  ? 'border-[var(--color-stone-black)] bg-[var(--color-stone-black)] text-[var(--color-carrara-white)]'
                  : 'border-[var(--color-vein-grey)]/30 text-[var(--color-stone-black)] hover:border-[var(--color-stone-black)]'
              }`}
            >
              {filter.name}
            </Link>
          ))}

          {scentFamilies.map((family) => (
            <Link
              key={family.id}
              href={getFilterHref(family.id, activeFilter)}
              className={`flex-shrink-0 rounded-full border px-4 py-2 font-sans text-xs uppercase tracking-wider transition-colors ${
                activeFilter === family.id
                  ? 'border-[var(--color-stone-black)] bg-[var(--color-stone-black)] text-[var(--color-carrara-white)]'
                  : 'border-[var(--color-vein-grey)]/30 text-[var(--color-stone-black)] hover:border-[var(--color-stone-black)]'
              }`}
            >
              {family.name}
            </Link>
          ))}
        </div>
      </div>

      <div className="bg-[var(--color-carrara-white)] px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center justify-between gap-4">
            <p className="font-sans text-sm text-[var(--color-vein-grey)]">
              {filtered.length} {filtered.length === 1 ? 'product' : 'products'} in {getFilterLabel(activeFilter)}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {filtered.map((product, i) => (
              <FadeIn key={product.id} delay={i * 0.05}>
                <ProductCard product={product} />
              </FadeIn>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="py-24 text-center">
              <p className="font-serif text-2xl font-light text-[var(--color-vein-grey)]">No products found.</p>
              <Link href="/shop" className="mt-4 inline-block font-sans text-xs uppercase tracking-widest text-[var(--color-stone-black)] underline underline-offset-4">
                Clear filters
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-[var(--color-vein-grey)]/20 bg-[var(--color-travertine-beige)]/20 px-6 py-16 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 text-center">
          <FadeIn>
            <h2 className="font-serif text-3xl font-light text-[var(--color-stone-black)]">Not sure where to start?</h2>
            <p className="mt-3 font-sans text-sm text-[var(--color-vein-grey)]">
              The Discovery Set includes five mini bars, one per scent family. Find your ritual.
            </p>
            <Link href="/gift-sets#discovery" className="mt-6 inline-block rounded-full border border-[var(--color-stone-black)] px-8 py-3 font-sans text-xs uppercase tracking-widest text-[var(--color-stone-black)] transition-colors hover:bg-[var(--color-stone-black)] hover:text-[var(--color-carrara-white)]">
              Discover the Set
            </Link>
          </FadeIn>
        </div>
      </div>
    </div>
  )
}
