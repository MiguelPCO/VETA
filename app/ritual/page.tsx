import type { Metadata } from 'next'
import Link from 'next/link'
import { FadeIn } from '@/components/motion/FadeIn'
import { scentFamilies } from '@/lib/scent-families'

export const metadata: Metadata = {
  title: 'The Ritual · VETA',
  description: 'Mineral care for everyday rituals. How a bar of soap becomes a morning anchor — and why it matters.',
}

const ritualSteps = [
  {
    number: '01',
    title: 'Choose your scent',
    description: 'Start with how you want to feel. Fresh and luminous? Grounded and warm? The scent sets the tone for what follows.',
    link: '/scent-guide',
    linkLabel: 'Find your scent',
  },
  {
    number: '02',
    title: 'Place it where you see it',
    description: 'VETA bars are designed to be visible. On the edge of the sink, not hidden in a drawer. The object itself is part of the ritual.',
    link: '/shop',
    linkLabel: 'Shop collection',
  },
  {
    number: '03',
    title: 'Take thirty seconds',
    description: 'Not to rush. Thirty seconds to actually wash your hands — the time it takes the scent to open, the lather to form, the moment to settle.',
    link: null,
    linkLabel: null,
  },
  {
    number: '04',
    title: 'Rinse, and notice',
    description: 'The soap rinses clean. No residue, no film. What remains is a subtle warmth on the skin — and the quiet satisfaction of a thing done well.',
    link: '/ingredients',
    linkLabel: 'The formula',
  },
]

const ritualPhilosophy = [
  {
    title: 'Objects that earn their place',
    body: 'We believe the things you use every day should be worth looking at. A bar of VETA on your sink is not décor — it is a decision about the quality of ordinary moments.',
  },
  {
    title: 'Scent as memory',
    body: 'Olfactory memory is the most direct path to a feeling. The soap you use every morning becomes an anchor — a quiet signal that the day has started, that you are here.',
  },
  {
    title: 'The sustainable luxury',
    body: 'Solid soap requires no plastic, lasts longer than liquid, and performs better on skin. The most refined choice is often the simplest one.',
  },
]

export default function RitualPage() {
  return (
    <div className="pt-[100px]">
      {/* Hero */}
      <div className="bg-[var(--color-stone-black)] px-6 py-32 lg:px-8 lg:py-40">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-[var(--color-travertine-beige)]">
              Mineral care
            </span>
            <h1 className="mt-4 font-serif text-5xl font-light leading-[1.05] text-[var(--color-carrara-white)] sm:text-6xl lg:text-7xl xl:text-8xl">
              The Ritual.
            </h1>
            <p className="mt-8 max-w-lg font-sans text-base font-light leading-relaxed text-[var(--color-carrara-white)]/60">
              Thirty seconds. Every day. The same bar, the same scent, the same quiet moment.
              A ritual is not a ceremony — it is a habit made beautiful.
            </p>
          </FadeIn>
        </div>
      </div>

      {/* Steps */}
      <div className="bg-[var(--color-carrara-white)] px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="mb-20">
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-vein-grey)]">
              The practice
            </span>
            <h2 className="mt-3 font-serif text-4xl font-light text-[var(--color-stone-black)] sm:text-5xl">
              Four steps.<br />
              <span className="italic">One ritual.</span>
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 gap-px bg-[var(--color-vein-grey)]/10 md:grid-cols-2">
            {ritualSteps.map((step, i) => (
              <FadeIn key={step.number} delay={i * 0.1}>
                <div className="bg-[var(--color-carrara-white)] p-10 lg:p-14">
                  <span className="font-serif text-5xl font-light text-[var(--color-vein-grey)]/30">
                    {step.number}
                  </span>
                  <h3 className="mt-6 font-serif text-2xl font-light text-[var(--color-stone-black)]">
                    {step.title}
                  </h3>
                  <p className="mt-4 font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
                    {step.description}
                  </p>
                  {step.link && (
                    <Link
                      href={step.link}
                      className="mt-6 inline-block font-sans text-xs uppercase tracking-widest text-[var(--color-stone-black)] underline underline-offset-4 hover:text-[var(--color-vein-grey)] transition-colors"
                    >
                      {step.linkLabel} →
                    </Link>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>

      {/* Philosophy */}
      <div className="bg-[var(--color-warm-ivory)] px-6 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="mb-16">
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-vein-grey)]">
              Philosophy
            </span>
            <h2 className="mt-3 font-serif text-4xl font-light text-[var(--color-stone-black)]">
              Why ritual matters.
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {ritualPhilosophy.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <div className="border-t-2 border-[var(--color-vein-grey)]/20 pt-8">
                  <h3 className="font-serif text-xl font-light text-[var(--color-stone-black)]">
                    {item.title}
                  </h3>
                  <p className="mt-4 font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
                    {item.body}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>

      {/* Scent families — quick guide */}
      <div className="bg-[var(--color-stone-black)] px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="mb-14">
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-travertine-beige)]">
              Find your ritual
            </span>
            <h2 className="mt-3 font-serif text-4xl font-light text-[var(--color-carrara-white)]">
              Choose by feeling.
            </h2>
          </FadeIn>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {scentFamilies.map((family, i) => (
              <FadeIn key={family.id} delay={i * 0.07}>
                <Link
                  href={`/scent-guide#${family.id}`}
                  className="group flex flex-col gap-3 border border-[var(--color-vein-grey)]/20 p-5 hover:border-[var(--color-vein-grey)]/60 transition-colors"
                >
                  <div
                    className="h-0.5 w-8"
                    style={{ backgroundColor: family.color === '#F6F4EE' ? '#A8A39B' : family.color }}
                  />
                  <h3 className="font-serif text-sm font-light text-[var(--color-carrara-white)]">
                    {family.name}
                  </h3>
                  <p className="font-sans text-[11px] italic text-[var(--color-travertine-beige)]/60 leading-relaxed">
                    "{family.mood.split('.')[0]}."
                  </p>
                </Link>
              </FadeIn>
            ))}
          </div>

          <FadeIn className="mt-10">
            <Link
              href="/scent-guide"
              className="inline-block border border-[var(--color-carrara-white)]/30 rounded-full px-10 py-4 font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-carrara-white)] hover:border-[var(--color-carrara-white)] transition-colors"
            >
              Full Scent Guide →
            </Link>
          </FadeIn>
        </div>
      </div>

      {/* Care guide callout */}
      <div className="border-t border-[var(--color-vein-grey)]/20 bg-[var(--color-carrara-white)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <FadeIn>
              <h2 className="font-serif text-3xl font-light text-[var(--color-stone-black)]">
                Care for your bar.
              </h2>
              <p className="mt-4 font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
                A VETA bar lasts 60–80 washes with proper care. The ritual extends to how you store it.
              </p>
              <Link
                href="/support#care"
                className="mt-6 inline-block font-sans text-xs uppercase tracking-widest text-[var(--color-stone-black)] underline underline-offset-4 hover:text-[var(--color-vein-grey)] transition-colors"
              >
                Care guide →
              </Link>
            </FadeIn>
            <FadeIn delay={0.1} className="lg:col-span-2">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {[
                  { rule: 'Use a draining soap dish', detail: 'Water is the enemy of longevity. A dish that drains adds weeks to the bar\'s life.' },
                  { rule: 'Keep it away from the stream', detail: 'Place the bar at the edge, not under the faucet. Use it, then set it aside.' },
                  { rule: 'Let it rest between uses', detail: 'A dry bar lasts longer, lathers better, and maintains its mineral appearance.' },
                ].map((item) => (
                  <div key={item.rule} className="border-l-2 border-[var(--color-travertine-beige)] pl-5">
                    <p className="font-serif text-base font-light text-[var(--color-stone-black)]">{item.rule}</p>
                    <p className="mt-2 font-sans text-xs leading-relaxed text-[var(--color-vein-grey)]">{item.detail}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="bg-[var(--color-warm-ivory)] border-t border-[var(--color-vein-grey)]/20 px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <p className="font-serif text-sm italic text-[var(--color-vein-grey)]">
              "The soap you use every morning is a small choice with a quiet consequence."
            </p>
            <h2 className="mt-6 font-serif text-3xl font-light text-[var(--color-stone-black)]">
              Begin your ritual.
            </h2>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/shop"
                className="rounded-full bg-[var(--color-stone-black)] px-10 py-4 font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-carrara-white)] hover:opacity-80 transition-opacity"
              >
                Shop Collection
              </Link>
              <Link
                href="/scent-guide"
                className="rounded-full border border-[var(--color-stone-black)] px-10 py-4 font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-stone-black)] hover:bg-[var(--color-stone-black)] hover:text-[var(--color-carrara-white)] transition-colors"
              >
                Find Your Scent
              </Link>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  )
}
