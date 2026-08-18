import { FadeIn } from '@/components/motion/FadeIn'

const benefits = [
  { icon: '◻', label: 'Plastic-free packaging' },
  { icon: '○', label: 'Plant-based formula' },
  { icon: '▲', label: 'Lasts 60+ washes' },
  { icon: '◈', label: 'No SLS · No parabens' },
]

export function BenefitStrip() {
  return (
    <section className="border-y border-[var(--color-vein-grey)]/20 bg-[var(--color-calacatta-cream)] px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {benefits.map((b, i) => (
            <FadeIn key={b.label} delay={i * 0.08} className="flex flex-col items-center gap-3 text-center">
              <span className="font-serif text-xl text-[var(--color-stone-black)]">{b.icon}</span>
              <p className="font-sans text-xs uppercase tracking-widest text-[var(--color-stone-black)]">{b.label}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
