import type { Metadata } from 'next'
import Image from 'next/image'
import { FadeIn } from '@/components/motion/FadeIn'

export const metadata: Metadata = {
  title: 'Hospitality · VETA',
  description: 'VETA for boutique hotels, spas and concept stores. Premium amenities that guests actually want to take home.',
}

const benefits = [
  { icon: '◻', title: 'Premium impression', body: 'A VETA bar on the bathroom shelf signals care, taste and quality. It\'s the amenity guests photograph.' },
  { icon: '○', title: 'Plastic-free', body: 'No plastic bottles. No disposable packaging. A solid bar lasts longer and leaves no trail.' },
  { icon: '▲', title: 'Custom branding', body: 'White-label options available for hotels and spas. Your logo debossed on the bar.' },
  { icon: '◈', title: 'Minimum viable order', body: 'We work with properties of all sizes — from boutique rooms to large spa operations.' },
]

const formats = [
  { name: 'Mini Ritual Bar', weight: '30g', note: 'Single use. Perfect for welcome amenity.' },
  { name: 'Standard Bar', weight: '85g', note: '5–7 nights. Ideal for stays.' },
  { name: 'Signature Bar', weight: '120g', note: 'For premium suites and spa treatment rooms.' },
]

export default function HospitalityPage() {
  return (
    <div className="pt-[100px]">
      {/* Hero */}
      <div className="relative min-h-[60vh] overflow-hidden bg-[var(--color-stone-black)] flex items-center px-6 py-24 lg:px-8">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: 'radial-gradient(ellipse at 30% 60%, #B8C4C1 0%, transparent 55%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl">
          <FadeIn>
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-travertine-beige)]">Hospitality</span>
            <h1 className="mt-3 font-serif text-5xl font-light text-[var(--color-carrara-white)] sm:text-6xl lg:text-7xl leading-[1.1]">
              The amenity guests<br />
              <span className="italic">want to take home.</span>
            </h1>
            <p className="mt-6 max-w-lg font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
              VETA for boutique hotels, design spas and concept stores. Premium solid soap that replaces plastic amenities with something guests will remember.
            </p>
          </FadeIn>
        </div>
      </div>

      {/* Benefits */}
      <div className="bg-[var(--color-carrara-white)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="mb-14">
            <h2 className="font-serif text-3xl font-light text-[var(--color-stone-black)]">
              Why VETA for hospitality?
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, i) => (
              <FadeIn key={b.title} delay={i * 0.1}>
                <div className="rounded-2xl border border-[var(--color-vein-grey)]/20 bg-[var(--color-warm-ivory)] p-6">
                  <span className="font-serif text-2xl text-[var(--color-travertine-beige)]">{b.icon}</span>
                  <h3 className="mt-4 font-serif text-lg font-light text-[var(--color-stone-black)]">{b.title}</h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">{b.body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>

      {/* Formats */}
      <div className="border-t border-[var(--color-vein-grey)]/20 bg-[var(--color-warm-ivory)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="mb-14">
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-vein-grey)]">Amenity Sizes</span>
            <h2 className="mt-3 font-serif text-3xl font-light text-[var(--color-stone-black)]">
              Three formats. Every property.
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {formats.map((f, i) => (
              <FadeIn key={f.name} delay={i * 0.1}>
                <div className="rounded-2xl border border-[var(--color-vein-grey)]/20 bg-[var(--color-carrara-white)] p-8">
                  <div
                    className="mb-6 aspect-square w-16"
                    style={{
                      background: 'linear-gradient(135deg, #CDBB9F 0%, #A8A39B 100%)',
                    }}
                  />
                  <h3 className="font-serif text-xl font-light text-[var(--color-stone-black)]">{f.name}</h3>
                  <p className="mt-1 font-sans text-xs uppercase tracking-wider text-[var(--color-vein-grey)]">{f.weight}</p>
                  <p className="mt-3 font-sans text-sm text-[var(--color-vein-grey)]">{f.note}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>

      {/* Inquiry form */}
      <div className="border-t border-[var(--color-vein-grey)]/20 bg-[var(--color-stone-black)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <FadeIn>
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-travertine-beige)]">Wholesale & B2B</span>
            <h2 className="mt-3 font-serif text-3xl font-light text-[var(--color-carrara-white)]">
              Start the conversation.
            </h2>
            <p className="mt-4 font-sans text-sm text-[var(--color-vein-grey)]">
              Fill in the form and we'll be in touch within 48 hours with pricing, samples and a tailored proposal.
            </p>
          </FadeIn>

          <FadeIn delay={0.2} className="mt-12">
            <form className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="h-name" className="block font-sans text-xs uppercase tracking-wider text-[var(--color-vein-grey)] mb-2">Name</label>
                  <input id="h-name" type="text" placeholder="Your name" className="w-full border border-[var(--color-vein-grey)]/30 bg-transparent px-4 py-3 font-sans text-sm text-[var(--color-carrara-white)] placeholder:text-[var(--color-vein-grey)]/50 focus:border-[var(--color-vein-grey)] focus:outline-none" />
                </div>
                <div>
                  <label htmlFor="h-property" className="block font-sans text-xs uppercase tracking-wider text-[var(--color-vein-grey)] mb-2">Property / Business</label>
                  <input id="h-property" type="text" placeholder="Hotel or business name" className="w-full border border-[var(--color-vein-grey)]/30 bg-transparent px-4 py-3 font-sans text-sm text-[var(--color-carrara-white)] placeholder:text-[var(--color-vein-grey)]/50 focus:border-[var(--color-vein-grey)] focus:outline-none" />
                </div>
              </div>
              <div>
                <label htmlFor="h-email" className="block font-sans text-xs uppercase tracking-wider text-[var(--color-vein-grey)] mb-2">Email</label>
                <input id="h-email" type="email" placeholder="your@email.com" className="w-full border border-[var(--color-vein-grey)]/30 bg-transparent px-4 py-3 font-sans text-sm text-[var(--color-carrara-white)] placeholder:text-[var(--color-vein-grey)]/50 focus:border-[var(--color-vein-grey)] focus:outline-none" />
              </div>
              <div>
                <label htmlFor="h-rooms" className="block font-sans text-xs uppercase tracking-wider text-[var(--color-vein-grey)] mb-2">Number of rooms / units</label>
                <input id="h-rooms" type="number" placeholder="e.g. 24" className="w-full border border-[var(--color-vein-grey)]/30 bg-transparent px-4 py-3 font-sans text-sm text-[var(--color-carrara-white)] placeholder:text-[var(--color-vein-grey)]/50 focus:border-[var(--color-vein-grey)] focus:outline-none" />
              </div>
              <div>
                <label htmlFor="h-message" className="block font-sans text-xs uppercase tracking-wider text-[var(--color-vein-grey)] mb-2">Notes</label>
                <textarea id="h-message" rows={4} placeholder="Tell us about your property and what you're looking for" className="w-full border border-[var(--color-vein-grey)]/30 bg-transparent px-4 py-3 font-sans text-sm text-[var(--color-carrara-white)] placeholder:text-[var(--color-vein-grey)]/50 focus:border-[var(--color-vein-grey)] focus:outline-none resize-none" />
              </div>
              <button type="submit" className="self-start rounded-full bg-[var(--color-carrara-white)] px-10 py-4 font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-stone-black)] hover:bg-[var(--color-warm-ivory)] transition-colors">
                Send Inquiry
              </button>
            </form>
          </FadeIn>
        </div>
      </div>
    </div>
  )
}
