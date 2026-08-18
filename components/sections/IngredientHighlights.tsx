import Link from 'next/link'
import { FadeIn } from '@/components/motion/FadeIn'

const highlights = [
  {
    icon: '⬡',
    name: 'Shea Butter',
    origin: 'West Africa',
    benefit: 'Conditions and softens during every wash.',
  },
  {
    icon: '◻',
    name: 'Kaolin Clay',
    origin: 'Mineral origin',
    benefit: 'Mild cleansing action with a silky skin feel.',
  },
  {
    icon: '◎',
    name: 'Vegetable Glycerin',
    origin: 'Plant-derived',
    benefit: 'Draws moisture to the skin surface. Non-drying.',
  },
  {
    icon: '▣',
    name: 'Cold-Press Olive Oil',
    origin: 'Mediterranean',
    benefit: 'Rich in oleic acid. Conditions without weight.',
  },
]

export function IngredientHighlights() {
  return (
    <section className="bg-[var(--color-carrara-white)] px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24 lg:items-center">
          <FadeIn direction="right">
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-vein-grey)]">
              The Formula
            </span>
            <h2 className="mt-3 font-serif text-4xl font-light text-[var(--color-stone-black)] sm:text-5xl">
              Pure formula.<br />
              Thoughtful ingredients.
            </h2>
            <p className="mt-6 font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
              Plant-based oils, vegetable glycerin, mineral clays and subtle fragrance notes.
              No excess. No claims we can't support. Just a formula that works every day.
            </p>
            <Link
              href="/ingredients"
              className="mt-8 inline-block rounded-full border border-[var(--color-stone-black)] px-8 py-3 font-sans text-xs uppercase tracking-widest text-[var(--color-stone-black)] hover:bg-[var(--color-stone-black)] hover:text-[var(--color-carrara-white)] transition-colors"
            >
              View Ingredients
            </Link>
          </FadeIn>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {highlights.map((item, i) => (
              <FadeIn key={item.name} delay={i * 0.1}>
                <div className="rounded-2xl border border-[var(--color-vein-grey)]/20 bg-[var(--color-warm-ivory)] p-6">
                  <span className="font-serif text-2xl text-[var(--color-travertine-beige)]">{item.icon}</span>
                  <h3 className="mt-4 font-serif text-lg font-light text-[var(--color-stone-black)]">{item.name}</h3>
                  <p className="font-sans text-[11px] uppercase tracking-wider text-[var(--color-vein-grey)]">{item.origin}</p>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">{item.benefit}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
