import Link from 'next/link'
import { SafeImage as Image } from '@/components/ui/SafeImage'
import { FadeIn } from '@/components/motion/FadeIn'
import { products } from '@/lib/products'

export function MarbleInspiration() {
  const featured = products.slice(0, 6)

  return (
    <section className="bg-[var(--color-warm-ivory)] px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="mb-16 text-center">
          <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-vein-grey)]">
            The Marble Palette
          </span>
          <h2 className="mt-3 font-serif text-4xl font-light text-[var(--color-stone-black)] sm:text-5xl">
            Inspired by marble.<br />Unified in purpose.
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
            Each VETA soap is inspired by the natural beauty of stone.
            Distinct in tone and texture &mdash; from pure Carrara to deep Nero Marquina.
          </p>
        </FadeIn>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:gap-4">
          {featured.map((product, i) => (
            <FadeIn key={product.id} delay={i * 0.06}>
              <Link
                href={`/shop/${product.slug}`}
                className="group relative aspect-square overflow-hidden block rounded-2xl"
              >
                <div
                  className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                  style={{
                    background: `radial-gradient(ellipse at 35% 45%, ${product.accentColor}80, ${product.accentColor}30 55%, ${product.accentColor}10)`,
                  }}
                />
                {product.images[0] && (
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 50vw, 33vw"
                    className="object-cover transition-opacity duration-500 group-hover:opacity-90"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-stone-black)]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="font-serif text-sm font-light text-[var(--color-carrara-white)]">{product.name}</p>
                  <p className="font-sans text-[10px] uppercase tracking-wider text-[var(--color-travertine-beige)]">{product.scentFamily}</p>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-12 text-center">
          <Link
            href="/shop"
            className="inline-block rounded-full border border-[var(--color-stone-black)] px-10 py-4 font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-stone-black)] hover:bg-[var(--color-stone-black)] hover:text-[var(--color-carrara-white)] transition-colors"
          >
            Explore the Palette
          </Link>
        </FadeIn>
      </div>
    </section>
  )
}
