import type { Metadata } from 'next'
import Link from 'next/link'
import { SafeImage as Image } from '@/components/ui/SafeImage'
import { FadeIn } from '@/components/motion/FadeIn'

export const metadata: Metadata = {
  title: 'Our Story · VETA',
  description: 'VETA transforms hand soap into a small mineral piece — square, natural, aromatic and designed to become part of the daily ritual.',
}

const values = [
  { icon: '◻', title: 'Natural refinement', body: 'We start with natural ingredients and present them through a clean, premium aesthetic.' },
  { icon: '○', title: 'Functional beauty', body: 'Our product decorates, but it also has a real function — gentle cleansing and daily ritual.' },
  { icon: '▲', title: 'Daily ritual', body: 'VETA transforms a repeated gesture into a moment of calm, scent and care.' },
  { icon: '◈', title: 'Honest communication', body: 'We communicate real benefits without exaggeration or medical claims.' },
]

export default function OurStoryPage() {
  return (
    <div className="pt-[100px]">
      {/* Brand hero */}
      <div className="relative min-h-[70vh] overflow-hidden bg-[var(--color-stone-black)] flex items-center px-6 py-24 lg:px-8">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: 'radial-gradient(ellipse at 60% 40%, #CDBB9F 0%, transparent 55%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl w-full grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <FadeIn>
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-travertine-beige)]">Our Story</span>
            <h1 className="mt-3 font-serif text-5xl font-light text-[var(--color-carrara-white)] sm:text-6xl lg:text-7xl leading-[1.1]">
              Mineral care for<br />
              <span className="italic">everyday rituals.</span>
            </h1>
            <p className="mt-6 font-sans text-sm leading-relaxed text-[var(--color-vein-grey)] max-w-lg">
              VETA was born from a simple idea: everyday objects can also be beautiful, healthy and sensorial.
              A soap doesn&apos;t have to look generic, plastic or purely functional. It can be a visible, tactile, decorative piece.
            </p>
          </FadeIn>
          <FadeIn direction="left" className="relative aspect-square max-w-md mx-auto lg:ml-auto">
            <div
              className="h-full w-full"
              style={{
                background: 'linear-gradient(135deg, #2a2520 0%, #1B1B19 50%, #3E5544 100%)',
              }}
            />
          </FadeIn>
        </div>
      </div>

      {/* Concept */}
      <div className="bg-[var(--color-carrara-white)] px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
          <FadeIn direction="right">
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-vein-grey)]">The Concept</span>
            <h2 className="mt-3 font-serif text-4xl font-light text-[var(--color-stone-black)] sm:text-5xl">
              VETA converts the act<br />of washing your hands<br />
              into a <span className="italic">mineral ritual.</span>
            </h2>
            <p className="mt-6 font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
              VETA unites two worlds: stone — materiality, permanence, texture, architecture, natural beauty — and skin — care, softness, scent, cleansing, routine, wellbeing.
            </p>
            <p className="mt-4 font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
              The brand is positioned at the midpoint between natural cosmetics, object design and home wellness. Our difference lies in making solid soap a desirable, collectible, visible and aromatic object.
            </p>
          </FadeIn>
          <FadeIn direction="left" className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[var(--color-warm-ivory)]">
            <Image
              src="/images/lifestyle/marble-stone.jpg"
              alt="VETA — inspired by stone"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background: 'radial-gradient(ellipse at 35% 45%, #CDBB9F40, transparent 60%)',
              }}
            />
          </FadeIn>
        </div>
      </div>

      {/* Values */}
      <div className="border-t border-[var(--color-vein-grey)]/20 bg-[var(--color-warm-ivory)] px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="mb-14">
            <h2 className="font-serif text-3xl font-light text-[var(--color-stone-black)]">Brand values</h2>
          </FadeIn>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <FadeIn key={v.title} delay={i * 0.1}>
                <div className="rounded-2xl border border-[var(--color-vein-grey)]/20 bg-[var(--color-carrara-white)] p-6">
                  <span className="font-serif text-2xl text-[var(--color-travertine-beige)]">{v.icon}</span>
                  <h3 className="mt-4 font-serif text-lg font-light text-[var(--color-stone-black)]">{v.title}</h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">{v.body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>

      {/* Sustainability */}
      <div className="border-t border-[var(--color-vein-grey)]/20 bg-[var(--color-stone-black)] px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <FadeIn>
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-travertine-beige)]">Sustainability</span>
            <h2 className="mt-3 font-serif text-4xl font-light text-[var(--color-carrara-white)]">
              Tactile sustainability.
            </h2>
            <div className="mt-8 space-y-6 font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
              <p>Solid soap is inherently lower-impact than liquid soap — no plastic bottle, more concentrated formula, less water, less transport weight.</p>
              <p>Every VETA box is recyclable kraft. Every sleeve is printed with vegetable inks. The tissue paper is compostable. There is no plastic in any VETA package.</p>
              <p>Our bars are concentrated. One VETA bar replaces 2–3 bottles of liquid soap. Less purchasing, less packaging, less waste.</p>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[var(--color-vein-grey)]/20 pt-10">
              {[
                { stat: '0', label: 'Plastic in packaging' },
                { stat: '60+', label: 'Washes per bar' },
                { stat: '100%', label: 'Recyclable boxes' },
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-serif text-4xl font-light text-[var(--color-carrara-white)]">{s.stat}</p>
                  <p className="mt-1 font-sans text-xs uppercase tracking-wider text-[var(--color-vein-grey)]">{s.label}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Collection CTA */}
      <div className="border-t border-[var(--color-vein-grey)]/20 bg-[var(--color-carrara-white)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl flex flex-col items-center gap-6 text-center">
          <FadeIn>
            <h2 className="font-serif text-3xl font-light text-[var(--color-stone-black)]">Start your ritual.</h2>
            <p className="mt-3 font-sans text-sm text-[var(--color-vein-grey)]">
              Ten marbles. Ten scents. One formula.
            </p>
            <Link
              href="/shop"
              className="mt-8 inline-block rounded-full bg-[var(--color-stone-black)] px-12 py-4 font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-carrara-white)] hover:opacity-80 transition-opacity"
            >
              Shop Collection
            </Link>
          </FadeIn>
        </div>
      </div>
    </div>
  )
}
