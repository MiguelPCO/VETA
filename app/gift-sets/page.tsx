import type { Metadata } from 'next'
import { SafeImage as Image } from '@/components/ui/SafeImage'
import Link from 'next/link'
import { giftSets } from '@/lib/gift-sets'
import { FadeIn } from '@/components/motion/FadeIn'
import { formatPrice } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Gift Sets · VETA',
  description: 'Curated gift sets of VETA mineral soap. Thoughtful, refined and ready to give beautifully.',
}

export default function GiftSetsPage() {
  return (
    <div className="pt-[100px]">
      {/* Hero */}
      <div className="relative overflow-hidden bg-[var(--color-stone-black)] px-6 py-28 lg:px-8">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: 'radial-gradient(ellipse at 70% 50%, #CDBB9F 0%, transparent 60%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl">
          <FadeIn>
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-travertine-beige)]">Gift Sets</span>
            <h1 className="mt-3 font-serif text-5xl font-light text-[var(--color-carrara-white)] sm:text-6xl lg:text-7xl">
              The gift of ritual.
            </h1>
            <p className="mt-5 max-w-lg font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
              Thoughtful, refined and ready to give beautifully.
              Each set is curated by scent family and presented in premium plastic-free packaging.
            </p>
          </FadeIn>
        </div>
      </div>

      {/* Gift sets */}
      <div className="bg-[var(--color-carrara-white)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl flex flex-col gap-24">
          {giftSets.map((set, i) => (
            <FadeIn key={set.id}>
              <div id={set.slug} className={`grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center ${i % 2 !== 0 ? 'lg:grid-flow-col-dense' : ''}`}>
                {/* Image */}
                <Link href={`/gift-sets/${set.slug}`} className={`group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--color-warm-ivory)] block ${i % 2 !== 0 ? 'lg:col-start-2' : ''}`}>
                  <Image
                    src={set.image}
                    alt={set.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-stone-black)]/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Link>

                {/* Content */}
                <div className={`flex flex-col gap-6 ${i % 2 !== 0 ? 'lg:col-start-1' : ''}`}>
                  <div>
                    <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-vein-grey)]">
                      Gift Set
                    </span>
                    <Link href={`/gift-sets/${set.slug}`}>
                      <h2 className="mt-2 font-serif text-3xl font-light text-[var(--color-stone-black)] transition-colors hover:text-[var(--color-vein-grey)] sm:text-4xl">
                        {set.name}
                      </h2>
                    </Link>
                    <p className="mt-1 font-serif text-lg font-light italic text-[var(--color-vein-grey)]">
                      {set.tagline}
                    </p>
                  </div>

                  <p className="font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
                    {set.description}
                  </p>

                  <div>
                    <h3 className="mb-3 font-sans text-xs uppercase tracking-widest text-[var(--color-stone-black)]">Includes</h3>
                    <div className="flex flex-wrap gap-2">
                      {set.products.map((slug) => (
                        <span
                          key={slug}
                          className="rounded-full border border-[var(--color-vein-grey)]/30 px-3 py-1 font-sans text-xs capitalize text-[var(--color-vein-grey)]"
                        >
                          {slug.replace(/-/g, ' ')}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="mb-2 font-sans text-xs uppercase tracking-widest text-[var(--color-stone-black)]">Occasions</h3>
                    <div className="flex flex-wrap gap-2">
                      {set.occasion.map((occ) => (
                        <span key={occ} className="font-sans text-xs text-[var(--color-vein-grey)]">
                          {occ}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <p className="font-serif text-2xl font-light text-[var(--color-stone-black)]">
                      {formatPrice(set.price)}
                    </p>
                    <Link
                      href={`/gift-sets/${set.slug}`}
                      className="rounded-full bg-[var(--color-stone-black)] px-8 py-3 font-sans text-xs uppercase tracking-widest text-[var(--color-carrara-white)] hover:opacity-80 transition-opacity"
                    >
                      View Set
                    </Link>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Packaging note */}
      <div className="border-t border-[var(--color-vein-grey)]/20 bg-[var(--color-warm-ivory)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <h2 className="font-serif text-3xl font-light text-[var(--color-stone-black)]">
              Presented beautifully. Packaged responsibly.
            </h2>
            <p className="mt-4 font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
              Every VETA gift set arrives in a recyclable kraft box with a textured mineral sleeve, tissue paper and a handwritten-style scent card. No plastic. No excess.
            </p>
            <p className="mt-4 font-sans text-sm text-[var(--color-vein-grey)]">
              Add a personal note at checkout for complimentary gift messaging.
            </p>
          </FadeIn>
        </div>
      </div>
    </div>
  )
}
