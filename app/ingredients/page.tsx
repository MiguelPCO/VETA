import type { Metadata } from 'next'
import Link from 'next/link'
import { ingredients } from '@/lib/ingredients'
import { FadeIn } from '@/components/motion/FadeIn'

export const metadata: Metadata = {
  title: 'Ingredients · VETA',
  description: 'Plant-based oils, vegetable glycerin, mineral clays and subtle fragrance notes. The VETA formula, explained.',
}

const glossary = [
  { term: 'Sodium Palmate', definition: 'Saponified palm oil — the solid cleansing base of every bar. We source responsibly certified material.' },
  { term: 'Sodium Cocoate', definition: 'Saponified coconut oil — responsible for the rich, creamy lather that defines the VETA washing experience.' },
  { term: 'Glycerin', definition: 'A natural by-product of the saponification process, retained in the bar to condition the skin.' },
  { term: 'Iron Oxides', definition: 'Mineral pigments of geological origin. Safe, stable, and approved for cosmetic use. Used to create our marble-inspired colorways.' },
  { term: 'Mica', definition: 'Natural mineral that adds subtle shimmer and depth to certain bars in the collection.' },
  { term: 'Kaolin', definition: 'The gentlest of all clays. Provides mild cleansing action and the silky skin feel that distinguishes solid soap from detergent bars.' },
]

export default function IngredientsPage() {
  return (
    <div className="pt-[100px]">
      {/* Hero */}
      <div className="bg-[var(--color-warm-ivory)] px-6 py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-vein-grey)]">The Formula</span>
            <h1 className="mt-3 font-serif text-5xl font-light text-[var(--color-stone-black)] sm:text-6xl lg:text-7xl">
              Pure formula.<br />
              <span className="italic">Thoughtful</span> ingredients.
            </h1>
            <p className="mt-5 max-w-lg font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
              Plant-based oils, vegetable glycerin, mineral clays and subtle fragrance notes.
              No excess. No claims we can't support.
            </p>
          </FadeIn>
        </div>
      </div>

      {/* Key ingredients */}
      <div className="bg-[var(--color-carrara-white)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="mb-14">
            <h2 className="font-serif text-3xl font-light text-[var(--color-stone-black)]">Key ingredients</h2>
          </FadeIn>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {ingredients.map((ingredient, i) => (
              <FadeIn key={ingredient.id} delay={i * 0.07}>
                <div className="rounded-2xl border border-[var(--color-vein-grey)]/20 bg-[var(--color-warm-ivory)] p-6 hover:border-[var(--color-vein-grey)]/50 transition-colors">
                  <span className="font-serif text-3xl text-[var(--color-travertine-beige)]">{ingredient.icon}</span>
                  <div className="mt-4">
                    <h3 className="font-serif text-xl font-light text-[var(--color-stone-black)]">{ingredient.name}</h3>
                    <p className="font-sans text-xs uppercase tracking-wider text-[var(--color-vein-grey)]">{ingredient.origin}</p>
                  </div>
                  <div className="mt-3 border-l-2 border-[var(--color-travertine-beige)] pl-3">
                    <p className="font-sans text-xs uppercase tracking-wider text-[var(--color-vein-grey)]">{ingredient.benefit}</p>
                  </div>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">{ingredient.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>

      {/* Formula philosophy */}
      <div className="border-t border-[var(--color-vein-grey)]/20 bg-[var(--color-stone-black)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <FadeIn>
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-travertine-beige)]">Philosophy</span>
            <h2 className="mt-3 font-serif text-3xl font-light text-[var(--color-carrara-white)] sm:text-4xl">
              Natural beauty without the mysticism.
            </h2>
            <div className="mt-8 space-y-5 font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
              <p>
                We don't make medical claims about our soap. VETA will cleanse your hands gently, condition your skin and leave a subtle, honest scent. That's what it's designed to do.
              </p>
              <p>
                We don't use synthetic detergents. Every bar is cold-process saponified — a traditional method that retains natural glycerin and produces a genuinely gentle cleansing bar.
              </p>
              <p>
                The color in every bar comes from mineral pigments or plant-based clays — the same materials that color natural stone. Never artificial dye.
              </p>
              <p>
                Our packaging contains no plastic. Every box, sleeve and wrap is recyclable or compostable.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Mineral pigments */}
      <div className="border-t border-[var(--color-vein-grey)]/20 bg-[var(--color-warm-ivory)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="mb-14">
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-vein-grey)]">Color System</span>
            <h2 className="mt-3 font-serif text-3xl font-light text-[var(--color-stone-black)]">
              Mineral pigments. Natural veins.
            </h2>
            <p className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
              The colors and veins in each VETA bar are created using iron oxides, micas and clays — the same minerals that color marble in nature.
              Every bar is unique; no two veining patterns are exactly the same.
            </p>
          </FadeIn>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            {[
              { name: 'White Kaolin', hex: '#F6F4EE', label: 'Carrara' },
              { name: 'Black Iron Oxide', hex: '#1B1B19', label: 'Nero Marquina' },
              { name: 'Chrome Oxide Green', hex: '#3E5544', label: 'Verde Alpi' },
              { name: 'Red Iron Oxide', hex: '#8F4036', label: 'Rojo Alicante' },
              { name: 'Yellow Iron Oxide', hex: '#D8B46F', label: 'Onyx Honey' },
            ].map((pigment, i) => (
              <FadeIn key={pigment.hex} delay={i * 0.08} className="flex flex-col items-center gap-3">
                <div
                  className="aspect-square w-full max-w-[100px]"
                  style={{ backgroundColor: pigment.hex, border: pigment.hex === '#F6F4EE' ? '1px solid #A8A39B40' : 'none' }}
                />
                <p className="font-sans text-center text-xs text-[var(--color-stone-black)]">{pigment.name}</p>
                <p className="font-sans text-center text-[10px] uppercase tracking-wider text-[var(--color-vein-grey)]">{pigment.label}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>

      {/* Glossary */}
      <div className="border-t border-[var(--color-vein-grey)]/20 bg-[var(--color-carrara-white)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <FadeIn>
            <h2 className="mb-10 font-serif text-3xl font-light text-[var(--color-stone-black)]">
              Ingredient glossary
            </h2>
          </FadeIn>
          <div className="flex flex-col divide-y divide-[var(--color-vein-grey)]/20">
            {glossary.map((item, i) => (
              <FadeIn key={item.term} delay={i * 0.05} className="py-5">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <h3 className="font-sans text-sm font-medium text-[var(--color-stone-black)]">{item.term}</h3>
                  <p className="font-sans text-sm leading-relaxed text-[var(--color-vein-grey)] sm:col-span-2">{item.definition}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="border-t border-[var(--color-vein-grey)]/20 bg-[var(--color-warm-ivory)] px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between">
          <p className="font-serif text-xl font-light text-[var(--color-stone-black)]">
            Ready to start your ritual?
          </p>
          <Link
            href="/shop"
            className="rounded-full bg-[var(--color-stone-black)] px-10 py-4 font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-carrara-white)] hover:opacity-80 transition-opacity"
          >
            Shop Collection
          </Link>
        </div>
      </div>
    </div>
  )
}
