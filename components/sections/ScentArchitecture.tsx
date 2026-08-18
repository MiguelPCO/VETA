import Link from 'next/link'
import { scentFamilies } from '@/lib/scent-families'
import { FadeIn } from '@/components/motion/FadeIn'

export function ScentArchitecture() {
  return (
    <section className="bg-[var(--color-stone-black)] px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="mb-16">
          <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-travertine-beige)]">
            Scent Architecture
          </span>
          <h2 className="mt-3 font-serif text-4xl font-light text-[var(--color-carrara-white)] sm:text-5xl">
            Find your scent.
          </h2>
          <p className="mt-4 max-w-lg font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
            Six scent families. Each with its own mood, its own mineral, its own ritual.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {scentFamilies.map((family, i) => (
            <FadeIn key={family.id} delay={i * 0.08}>
              <div className="rounded-2xl border border-[var(--color-vein-grey)]/20 bg-[var(--color-stone-black)] p-6 hover:border-[var(--color-vein-grey)]/50 transition-colors">
                <div
                  className="mb-4 h-1 w-12"
                  style={{ backgroundColor: family.color === '#F6F4EE' ? '#A8A39B' : family.color }}
                />
                <h3 className="font-serif text-xl font-light text-[var(--color-carrara-white)]">{family.name}</h3>
                <p className="mt-2 font-sans text-sm text-[var(--color-vein-grey)] leading-relaxed">{family.description}</p>
                <p className="mt-3 font-sans text-xs italic text-[var(--color-travertine-beige)]/70">"{family.mood}"</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {family.notes.slice(0, 4).map((note) => (
                    <span
                      key={note}
                      className="border border-[var(--color-vein-grey)]/20 px-2 py-0.5 font-sans text-[10px] uppercase tracking-wider text-[var(--color-vein-grey)]"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-12">
          <Link
            href="/scent-guide"
            className="inline-block rounded-full border border-[var(--color-carrara-white)]/30 px-10 py-4 font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-carrara-white)] hover:border-[var(--color-carrara-white)] transition-colors"
          >
            Find Your Scent
          </Link>
        </FadeIn>
      </div>
    </section>
  )
}
