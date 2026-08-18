import Link from 'next/link'
import { products } from '@/lib/products'
import { ProductCard } from '@/components/product/ProductCard'
import { FadeIn } from '@/components/motion/FadeIn'

export function FeaturedCollection() {
  const featured = products.filter((p) => p.bestSeller || p.isNew).slice(0, 4)
  const featuredIds = new Set(featured.map((p) => p.id))
  const remaining = products.filter((p) => !featuredIds.has(p.id)).slice(0, 2)
  const display = [...featured, ...remaining].slice(0, 6)

  return (
    <section className="bg-[var(--color-carrara-white)] px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="mb-16 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-vein-grey)]">
              Core Collection
            </span>
            <h2 className="mt-3 font-serif text-4xl font-light text-[var(--color-stone-black)] sm:text-5xl">
              Inspired by marble.<br />
              <span className="italic">Made</span> for daily ritual.
            </h2>
          </div>
          <Link
            href="/shop"
            className="flex-shrink-0 rounded-full border border-[var(--color-stone-black)] px-6 py-3 font-sans text-xs uppercase tracking-widest text-[var(--color-stone-black)] hover:bg-[var(--color-stone-black)] hover:text-[var(--color-carrara-white)] transition-colors"
          >
            View All
          </Link>
        </FadeIn>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {display.map((product, i) => (
            <FadeIn key={product.id} delay={i * 0.08}>
              <ProductCard product={product} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
