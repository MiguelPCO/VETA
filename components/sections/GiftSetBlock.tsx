import Link from 'next/link'
import { SafeImage as Image } from '@/components/ui/SafeImage'
import { FadeIn } from '@/components/motion/FadeIn'

export function GiftSetBlock() {
  return (
    <section className="bg-[var(--color-warm-ivory)] px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          {/* Image */}
          <FadeIn direction="right" className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--color-travertine-beige)]/30">
            <Image
              src="/images/gift-sets/fresh-ritual-1.png"
              alt="VETA gift sets, thoughtful and refined"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {/* Fallback */}
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #EFE7DA 0%, #CDBB9F 50%, #E8DDC8 100%)',
              }}
            >
              <span className="font-serif text-6xl font-light text-[var(--color-travertine-beige)]">VETA</span>
            </div>
          </FadeIn>

          {/* Content */}
          <FadeIn direction="left" className="flex flex-col gap-6">
            <div>
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-vein-grey)]">
                Gift Sets
              </span>
              <h2 className="mt-3 font-serif text-4xl font-light text-[var(--color-stone-black)] sm:text-5xl">
                The gift of ritual.
              </h2>
              <p className="mt-4 font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
                Thoughtful, refined and ready to give beautifully. Each set is curated by scent family and presented in premium packaging. From three bars to the complete collection.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {[
                { name: 'Fresh Ritual Set', note: 'Carrara · Calacatta · Travertino', price: '$52' },
                { name: 'Botanical Set', note: 'Verde Alpi · Rosa Portugués · Arabescato', price: '$54' },
                { name: 'Warm Stone Set', note: 'Nero Marquina · Emperador · Onyx', price: '$58' },
              ].map((set) => (
                <div
                  key={set.name}
                  className="flex items-center justify-between border-b border-[var(--color-vein-grey)]/20 pb-3"
                >
                  <div>
                    <p className="font-serif text-base font-light text-[var(--color-stone-black)]">{set.name}</p>
                    <p className="font-sans text-xs text-[var(--color-vein-grey)]">{set.note}</p>
                  </div>
                  <p className="font-sans text-sm text-[var(--color-stone-black)]">{set.price}</p>
                </div>
              ))}
            </div>

            <Link
              href="/gift-sets"
              className="inline-block self-start rounded-full bg-[var(--color-stone-black)] px-10 py-4 font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-carrara-white)] hover:opacity-80 transition-opacity"
            >
              Shop Gift Sets
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
