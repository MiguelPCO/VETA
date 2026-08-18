import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getProductBySlug, getRelatedProducts, products } from '@/lib/products'
import { ProductGallery } from '@/components/product/ProductGallery'
import { ProductCard } from '@/components/product/ProductCard'
import { FadeIn } from '@/components/motion/FadeIn'
import { AddToBagButton } from '@/components/product/AddToBagButton'
import { formatPrice } from '@/lib/utils'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) return {}
  return {
    title: `${product.name} · VETA`,
    description: product.description,
  }
}

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

const faqItems = [
  {
    q: 'How long does a VETA bar last?',
    a: 'Each bar lasts 60–80 washes with proper care. Store on a draining soap dish between uses.',
  },
  {
    q: 'Is VETA suitable for sensitive skin?',
    a: 'Our formula uses gentle vegetable-derived cleansers and glycerin. If you have specific sensitivities, review the full ingredient list before use.',
  },
  {
    q: 'Can I use VETA on my body?',
    a: 'VETA is formulated for hand care, but it works beautifully as a body bar too.',
  },
  {
    q: 'How should I store my soap?',
    a: 'Always use a soap dish that drains. Keep it away from direct water stream between uses. This is what makes a bar last.',
  },
]

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) notFound()

  const related = getRelatedProducts(slug, 3)

  return (
    <div className="pt-[100px]">
      {/* Main product */}
      <div className="bg-[var(--color-carrara-white)] px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Gallery */}
            <FadeIn direction="right">
              <ProductGallery product={product} />
            </FadeIn>

            {/* Info */}
            <FadeIn direction="left" className="flex flex-col gap-6">
              <div>
                <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-vein-grey)]">
                  {product.marble} · {product.scentFamily}
                </span>
                <h1 className="mt-2 font-serif text-4xl font-light text-[var(--color-stone-black)] sm:text-5xl">
                  {product.name}
                </h1>
                <p className="mt-4 font-sans text-2xl text-[var(--color-stone-black)]">
                  {formatPrice(product.price)}
                </p>
              </div>

              {/* Marble color */}
              <div className="flex items-center gap-3">
                <div
                  className="h-8 w-8 rounded-full border border-[var(--color-vein-grey)]/20"
                  style={{ backgroundColor: product.accentColor }}
                />
                <span className="font-sans text-sm text-[var(--color-vein-grey)]">{product.marbleColor}</span>
              </div>

              <p className="font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
                {product.longDescription}
              </p>

              {/* Scent notes */}
              <div>
                <h3 className="mb-3 font-sans text-xs uppercase tracking-widest text-[var(--color-stone-black)]">Scent Notes</h3>
                <div className="flex flex-wrap gap-2">
                  {product.scentNotes.map((note) => (
                    <span
                      key={note}
                      className="rounded-full border border-[var(--color-vein-grey)]/30 px-3 py-1 font-sans text-xs capitalize text-[var(--color-vein-grey)]"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>

              {/* Feeling */}
              <div className="border-l-2 border-[var(--color-travertine-beige)] pl-4">
                <p className="font-sans text-xs uppercase tracking-widest text-[var(--color-vein-grey)]">Feeling</p>
                <p className="mt-1 font-serif text-lg font-light italic text-[var(--color-stone-black)]">{product.feeling}</p>
              </div>

              {/* Add to bag */}
              <AddToBagButton product={product} />

              {/* Ingredients preview */}
              <details className="border-t border-[var(--color-vein-grey)]/20 pt-4">
                <summary className="cursor-pointer font-sans text-xs uppercase tracking-widest text-[var(--color-stone-black)] list-none flex items-center justify-between">
                  Ingredients
                  <span className="text-[var(--color-vein-grey)]">+</span>
                </summary>
                <p className="mt-3 font-sans text-xs leading-relaxed text-[var(--color-vein-grey)]">
                  {product.ingredients.join(' · ')}
                </p>
              </details>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* Marble inspiration */}
      <div className="border-t border-[var(--color-vein-grey)]/20 bg-[var(--color-warm-ivory)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="max-w-2xl">
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-vein-grey)]">
              Marble Inspiration
            </span>
            <h2 className="mt-3 font-serif text-3xl font-light text-[var(--color-stone-black)]">
              {product.marble}
            </h2>
            <p className="mt-4 font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
              Each VETA bar takes its color, veining, and character from a specific marble.
              {product.marble} is known for its {product.marbleColor.toLowerCase()} — a pattern we translate
              into soap using mineral pigments and a cold-process technique that creates unique veining in every bar.
            </p>
          </FadeIn>
        </div>
      </div>

      {/* FAQ */}
      <div className="border-t border-[var(--color-vein-grey)]/20 bg-[var(--color-carrara-white)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <FadeIn>
            <h2 className="mb-10 font-serif text-3xl font-light text-[var(--color-stone-black)]">
              Questions about this bar
            </h2>
          </FadeIn>
          <div className="flex flex-col divide-y divide-[var(--color-vein-grey)]/20">
            {faqItems.map((item, i) => (
              <FadeIn key={item.q} delay={i * 0.06}>
                <details className="group py-5">
                  <summary className="cursor-pointer list-none flex items-start justify-between gap-4">
                    <span className="font-sans text-sm font-medium text-[var(--color-stone-black)]">{item.q}</span>
                    <span className="mt-0.5 flex-shrink-0 font-sans text-[var(--color-vein-grey)] transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">{item.a}</p>
                </details>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>

      {/* Related products */}
      <div className="border-t border-[var(--color-vein-grey)]/20 bg-[var(--color-warm-ivory)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <h2 className="mb-10 font-serif text-3xl font-light text-[var(--color-stone-black)]">
              Complete the ritual
            </h2>
          </FadeIn>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
            {related.map((p, i) => (
              <FadeIn key={p.id} delay={i * 0.1}>
                <ProductCard product={p} />
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
