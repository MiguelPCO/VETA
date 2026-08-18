import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { giftSets, getGiftSetBySlug } from '@/lib/gift-sets'
import { getProductBySlug } from '@/lib/products'
import { GiftSetGallery } from '@/components/product/GiftSetGallery'
import { ProductCard } from '@/components/product/ProductCard'
import { FadeIn } from '@/components/motion/FadeIn'
import { formatPrice } from '@/lib/utils'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const set = getGiftSetBySlug(slug)
  if (!set) return {}
  return {
    title: `${set.name} · VETA`,
    description: set.description,
  }
}

export function generateStaticParams() {
  return giftSets.map((s) => ({ slug: s.slug }))
}

export default async function GiftSetPage({ params }: Props) {
  const { slug } = await params
  const set = getGiftSetBySlug(slug)
  if (!set) notFound()

  const includedProducts = set.products.flatMap((productSlug) => {
    const product = getProductBySlug(productSlug)
    return product ? [product] : []
  })

  return (
    <div className="pt-[100px]">
      {/* Main product section */}
      <div className="bg-[var(--color-carrara-white)] px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="mb-10">
            <Link
              href="/gift-sets"
              className="font-sans text-xs uppercase tracking-widest text-[var(--color-vein-grey)] transition-colors hover:text-[var(--color-stone-black)]"
            >
              &larr; Gift Sets
            </Link>
          </FadeIn>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Gallery */}
            <FadeIn direction="right">
              <GiftSetGallery images={set.images} name={set.name} />
            </FadeIn>

            {/* Info */}
            <FadeIn direction="left" className="flex flex-col gap-6">
              <div>
                <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-vein-grey)]">
                  Gift Set
                </span>
                <h1 className="mt-2 font-serif text-4xl font-light text-[var(--color-stone-black)] sm:text-5xl">
                  {set.name}
                </h1>
                <p className="mt-2 font-serif text-lg font-light italic text-[var(--color-vein-grey)]">
                  {set.tagline}
                </p>
                <p className="mt-5 font-sans text-2xl text-[var(--color-stone-black)]">
                  {formatPrice(set.price)}
                </p>
              </div>

              <p className="font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
                {set.description}
              </p>

              {/* Occasions */}
              <div>
                <h3 className="mb-3 font-sans text-xs uppercase tracking-widest text-[var(--color-stone-black)]">
                  Perfect for
                </h3>
                <div className="flex flex-wrap gap-2">
                  {set.occasion.map((occ) => (
                    <span
                      key={occ}
                      className="rounded-full border border-[var(--color-vein-grey)]/30 px-3 py-1 font-sans text-xs text-[var(--color-vein-grey)]"
                    >
                      {occ}
                    </span>
                  ))}
                </div>
              </div>

              {/* Included bars list */}
              <div>
                <h3 className="mb-3 font-sans text-xs uppercase tracking-widest text-[var(--color-stone-black)]">
                  Includes {includedProducts.length} {includedProducts.length === 1 ? 'bar' : 'bars'}
                </h3>
                <div className="flex flex-col divide-y divide-[var(--color-vein-grey)]/20">
                  {includedProducts.map((product) =>
                    product ? (
                      <Link
                        key={product.id}
                        href={`/shop/${product.slug}`}
                        className="group flex items-center gap-4 py-3 transition-colors"
                      >
                        <div
                          className="h-8 w-8 flex-shrink-0 rounded-full"
                          style={{ backgroundColor: product.accentColor }}
                        />
                        <div>
                          <p className="font-serif text-sm text-[var(--color-stone-black)] transition-colors group-hover:text-[var(--color-vein-grey)]">
                            {product.name}
                          </p>
                          <p className="font-sans text-[10px] uppercase tracking-wider text-[var(--color-vein-grey)]">
                            {product.scentFamily}
                          </p>
                        </div>
                        <span className="ml-auto font-sans text-xs text-[var(--color-vein-grey)] transition-colors group-hover:text-[var(--color-stone-black)]">
                          &rarr;
                        </span>
                      </Link>
                    ) : null
                  )}
                </div>
              </div>

              {/* Add to Bag */}
              <button className="w-full rounded-2xl bg-[var(--color-stone-black)] py-4 font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-carrara-white)] transition-opacity hover:opacity-80">
                Add to Bag
              </button>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* Packaging */}
      <div className="border-t border-[var(--color-vein-grey)]/20 bg-[var(--color-warm-ivory)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <FadeIn>
            <h2 className="font-serif text-3xl font-light text-[var(--color-stone-black)]">
              Presented beautifully.<br />
              <span className="italic">Packaged responsibly.</span>
            </h2>
            <p className="mt-5 font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
              Every VETA gift set arrives in a recyclable kraft box with a textured mineral sleeve,
              tissue paper and a handwritten-style scent card. No plastic. No excess.
              Add a personal note at checkout for complimentary gift messaging.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[var(--color-vein-grey)]/20 pt-10">
              {[
                { stat: '0', label: 'Plastic in packaging' },
                { stat: '100%', label: 'Recyclable box' },
                { stat: '∞', label: 'Gift occasions' },
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-serif text-4xl font-light text-[var(--color-stone-black)]">{s.stat}</p>
                  <p className="mt-1 font-sans text-xs uppercase tracking-wider text-[var(--color-vein-grey)]">{s.label}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>

      {/* The bars inside */}
      {includedProducts.length > 0 && (
        <div className="border-t border-[var(--color-vein-grey)]/20 bg-[var(--color-carrara-white)] px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <FadeIn className="mb-12">
              <h2 className="font-serif text-3xl font-light text-[var(--color-stone-black)]">
                The bars inside
              </h2>
              <p className="mt-2 font-sans text-sm text-[var(--color-vein-grey)]">
                Each bar ships as a full-size piece.
              </p>
            </FadeIn>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
              {includedProducts.map((product, i) =>
                product ? (
                  <FadeIn key={product.id} delay={i * 0.07}>
                    <ProductCard product={product} />
                  </FadeIn>
                ) : null
              )}
            </div>
          </div>
        </div>
      )}

      {/* Other sets */}
      <div className="border-t border-[var(--color-vein-grey)]/20 bg-[var(--color-warm-ivory)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl flex flex-col items-center gap-4 text-center">
          <FadeIn>
            <h2 className="font-serif text-2xl font-light text-[var(--color-stone-black)]">
              Explore all gift sets
            </h2>
            <Link
              href="/gift-sets"
              className="mt-5 inline-block rounded-full border border-[var(--color-stone-black)] px-10 py-4 font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-stone-black)] transition-colors hover:bg-[var(--color-stone-black)] hover:text-[var(--color-carrara-white)]"
            >
              View All Sets
            </Link>
          </FadeIn>
        </div>
      </div>
    </div>
  )
}
