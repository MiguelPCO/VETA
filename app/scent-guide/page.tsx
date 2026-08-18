import type { Metadata } from 'next'
import Link from 'next/link'
import { scentFamilies } from '@/lib/scent-families'
import { products } from '@/lib/products'
import { ProductCard } from '@/components/product/ProductCard'
import { FadeIn } from '@/components/motion/FadeIn'

export const metadata: Metadata = {
  title: 'Scent Guide · VETA',
  description: 'Six scent families. Find the bar for your ritual — from fresh citrus mineral to warm amber and woody cedar.',
}

const moodMap = [
  { mood: 'I want to feel fresh and awake', family: 'citrus-mineral', label: 'Citrus Mineral' },
  { mood: 'I want something elegant and soft', family: 'clean-floral', label: 'Clean Floral' },
  { mood: 'I want to feel close to nature', family: 'green-herbal', label: 'Green Herbal' },
  { mood: 'I want depth and sophistication', family: 'woody', label: 'Woody' },
  { mood: 'I want warmth and comfort', family: 'amber-sweet-dry', label: 'Amber & Warm' },
  { mood: 'I want clean, nothing else', family: 'mineral-aquatic', label: 'Mineral & Clean' },
]

export default function ScentGuidePage() {
  return (
    <div className="pt-[100px]">
      {/* Hero */}
      <div className="bg-[var(--color-stone-black)] px-6 py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-travertine-beige)]">Scent Guide</span>
            <h1 className="mt-3 font-serif text-5xl font-light text-[var(--color-carrara-white)] sm:text-6xl lg:text-7xl">
              Find your scent.
            </h1>
            <p className="mt-5 max-w-lg font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
              Six scent families. Each with its own mood, its own mineral, its own ritual. Start with how you want to feel.
            </p>
          </FadeIn>
        </div>
      </div>

      {/* Scent families */}
      <div className="bg-[var(--color-carrara-white)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl flex flex-col gap-24">
          {scentFamilies.map((family, i) => {
            const familyProducts = products.filter((p) => family.products.includes(p.slug))
            const isEven = i % 2 === 0

            return (
              <FadeIn key={family.id} id={family.id}>
                <div className={`grid grid-cols-1 gap-12 lg:grid-cols-5 lg:items-start`}>
                  {/* Info */}
                  <div className={`flex flex-col gap-5 lg:col-span-2 ${!isEven ? 'lg:order-last' : ''}`}>
                    <div
                      className="h-1 w-16"
                      style={{ backgroundColor: family.color === '#F6F4EE' ? '#A8A39B' : family.color }}
                    />
                    <div>
                      <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-vein-grey)]">
                        Scent Family
                      </span>
                      <h2 className="mt-2 font-serif text-4xl font-light text-[var(--color-stone-black)]">
                        {family.name}
                      </h2>
                    </div>
                    <p className="font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
                      {family.description}
                    </p>
                    <p className="font-serif text-lg font-light italic text-[var(--color-stone-black)]">
                      "{family.mood}"
                    </p>
                    <div>
                      <h3 className="mb-3 font-sans text-xs uppercase tracking-widest text-[var(--color-stone-black)]">Notes</h3>
                      <div className="flex flex-wrap gap-2">
                        {family.notes.map((note) => (
                          <span
                            key={note}
                            className="rounded-full border border-[var(--color-vein-grey)]/30 px-3 py-1 font-sans text-xs text-[var(--color-vein-grey)]"
                          >
                            {note}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Products */}
                  <div className={`lg:col-span-3 ${!isEven ? 'lg:order-first' : ''}`}>
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                      {familyProducts.map((product, j) => (
                        <FadeIn key={product.id} delay={j * 0.1}>
                          <ProductCard product={product} />
                        </FadeIn>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>
            )
          })}
        </div>
      </div>

      {/* Mood guide */}
      <div className="border-t border-[var(--color-vein-grey)]/20 bg-[var(--color-warm-ivory)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="mb-14">
            <h2 className="font-serif text-3xl font-light text-[var(--color-stone-black)]">Choose by mood</h2>
            <p className="mt-2 font-sans text-sm text-[var(--color-vein-grey)]">How do you want to feel?</p>
          </FadeIn>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {moodMap.map((m, i) => (
              <FadeIn key={m.family} delay={i * 0.07}>
                <Link
                  href={`#${m.family}`}
                  className="group flex items-center justify-between rounded-2xl border border-[var(--color-vein-grey)]/20 bg-[var(--color-carrara-white)] p-5 hover:border-[var(--color-stone-black)] transition-colors"
                >
                  <div>
                    <p className="font-sans text-sm text-[var(--color-stone-black)]">{m.mood}</p>
                    <p className="mt-1 font-sans text-xs uppercase tracking-wider text-[var(--color-vein-grey)]">{m.label}</p>
                  </div>
                  <span className="text-[var(--color-vein-grey)] group-hover:text-[var(--color-stone-black)] transition-colors">→</span>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>

      {/* Discovery set CTA */}
      <div className="border-t border-[var(--color-vein-grey)]/20 bg-[var(--color-stone-black)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <h2 className="font-serif text-3xl font-light text-[var(--color-carrara-white)]">
              Still deciding?
            </h2>
            <p className="mt-4 font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
              The Discovery Set includes five mini bars — one per scent family. Find your ritual before committing to a full bar.
            </p>
            <Link
              href="/gift-sets#discovery-set"
              className="mt-8 inline-block rounded-full border border-[var(--color-carrara-white)]/30 px-10 py-4 font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-carrara-white)] hover:border-[var(--color-carrara-white)] transition-colors"
            >
              Discover the Set
            </Link>
          </FadeIn>
        </div>
      </div>
    </div>
  )
}
