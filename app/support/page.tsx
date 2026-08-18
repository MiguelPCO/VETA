import type { Metadata } from 'next'
import Link from 'next/link'
import { FadeIn } from '@/components/motion/FadeIn'

export const metadata: Metadata = {
  title: 'Support · VETA',
  description: 'Frequently asked questions about VETA solid soap — care, ingredients, shipping, and the ritual.',
}

const faqSections = [
  {
    title: 'The soap',
    items: [
      {
        q: 'How long does a VETA bar last?',
        a: 'Each bar lasts 60–80 washes with proper care. The key is keeping it dry between uses on a draining soap dish. Water is the enemy of longevity — not use.',
      },
      {
        q: 'Is VETA suitable for sensitive skin?',
        a: 'Our formula uses gentle vegetable-derived cleansers, glycerin and kaolin clay. If you have specific sensitivities, review the full ingredient list on each product page before use. We make no medical claims.',
      },
      {
        q: 'Can I use VETA on my face?',
        a: 'VETA is formulated for hand care. Some customers use it on the body too. For face use, we recommend checking the ingredients against your skin\'s needs.',
      },
      {
        q: 'Are the soaps vegan?',
        a: 'Most bars in the collection are vegan. The Onyx Honey Tonka contains beeswax, which is not vegan. All other bars are free of animal-derived ingredients.',
      },
      {
        q: 'Does the soap lather well?',
        a: 'Yes. The coconut oil base creates a rich, creamy lather that rinses clean without leaving a residue. Cold-process soap lathers differently from detergent bars — it\'s creamier, softer, less foamy.',
      },
    ],
  },
  {
    id: 'care',
    title: 'Care guide',
    items: [
      {
        q: 'How should I store my soap?',
        a: 'Always use a soap dish that allows water to drain. Keep the bar away from the direct water stream between uses. A dry bar lasts much longer than one that sits in a puddle.',
      },
      {
        q: 'Why is my soap soft at first?',
        a: 'If a bar is new and exposed to a lot of water in the first few days, it may feel softer. This is normal. Give it time to cure on a dry dish and it will firm up and last significantly longer.',
      },
      {
        q: 'My soap has a thin white layer on the surface. Is it OK?',
        a: 'This is called "soda ash" — a harmless, natural phenomenon in cold-process soap. It doesn\'t affect performance or scent. It often disappears with the first use.',
      },
    ],
  },
  {
    title: 'Orders & shipping',
    items: [
      {
        q: 'Where do you ship?',
        a: 'Currently we ship within Spain and to the EU. We\'re expanding to international shipping — join the newsletter to be the first to know.',
      },
      {
        q: 'How is the packaging?',
        a: 'Every order ships in a recyclable kraft box, tissue paper and a hand-written scent card. No plastic. The packaging is designed to be kept.',
      },
      {
        q: 'Can I return a bar?',
        a: 'Due to the nature of the product (personal care), we cannot accept returns on opened bars. If your order arrives damaged or incorrect, contact us and we\'ll make it right.',
      },
    ],
  },
]

export default function SupportPage() {
  return (
    <div className="pt-[100px]">
      {/* Hero */}
      <div className="bg-[var(--color-warm-ivory)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-vein-grey)]">Support</span>
            <h1 className="mt-3 font-serif text-5xl font-light text-[var(--color-stone-black)] sm:text-6xl">
              How can we help?
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* FAQ */}
      <div className="bg-[var(--color-carrara-white)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-3xl">
          {faqSections.map((section) => (
            <FadeIn key={section.title} className="mb-16">
              <h2
                id={section.id}
                className="mb-8 font-serif text-2xl font-light text-[var(--color-stone-black)] border-b border-[var(--color-vein-grey)]/20 pb-4"
              >
                {section.title}
              </h2>
              <div className="flex flex-col divide-y divide-[var(--color-vein-grey)]/20">
                {section.items.map((item) => (
                  <details key={item.q} className="group py-5">
                    <summary className="cursor-pointer list-none flex items-start justify-between gap-4">
                      <span className="font-sans text-sm font-medium text-[var(--color-stone-black)]">{item.q}</span>
                      <span className="mt-0.5 flex-shrink-0 font-sans text-[var(--color-vein-grey)] transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">{item.a}</p>
                  </details>
                ))}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Contact form */}
      <div className="border-t border-[var(--color-vein-grey)]/20 bg-[var(--color-warm-ivory)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <FadeIn>
            <h2 className="font-serif text-3xl font-light text-[var(--color-stone-black)]">
              Still have a question?
            </h2>
            <p className="mt-3 font-sans text-sm text-[var(--color-vein-grey)]">
              We typically respond within one business day.
            </p>
          </FadeIn>
          <FadeIn delay={0.15} className="mt-10">
            <form className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="s-name" className="block font-sans text-xs uppercase tracking-wider text-[var(--color-stone-black)] mb-2">Name</label>
                  <input id="s-name" type="text" className="w-full border border-[var(--color-vein-grey)]/30 bg-[var(--color-carrara-white)] px-4 py-3 font-sans text-sm text-[var(--color-stone-black)] focus:border-[var(--color-stone-black)] focus:outline-none" placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="s-email" className="block font-sans text-xs uppercase tracking-wider text-[var(--color-stone-black)] mb-2">Email</label>
                  <input id="s-email" type="email" className="w-full border border-[var(--color-vein-grey)]/30 bg-[var(--color-carrara-white)] px-4 py-3 font-sans text-sm text-[var(--color-stone-black)] focus:border-[var(--color-stone-black)] focus:outline-none" placeholder="your@email.com" />
                </div>
              </div>
              <div>
                <label htmlFor="s-order" className="block font-sans text-xs uppercase tracking-wider text-[var(--color-stone-black)] mb-2">Order number (if applicable)</label>
                <input id="s-order" type="text" className="w-full border border-[var(--color-vein-grey)]/30 bg-[var(--color-carrara-white)] px-4 py-3 font-sans text-sm text-[var(--color-stone-black)] focus:border-[var(--color-stone-black)] focus:outline-none" placeholder="VETA-XXXX" />
              </div>
              <div>
                <label htmlFor="s-message" className="block font-sans text-xs uppercase tracking-wider text-[var(--color-stone-black)] mb-2">Message</label>
                <textarea id="s-message" rows={5} className="w-full border border-[var(--color-vein-grey)]/30 bg-[var(--color-carrara-white)] px-4 py-3 font-sans text-sm text-[var(--color-stone-black)] focus:border-[var(--color-stone-black)] focus:outline-none resize-none" placeholder="How can we help?" />
              </div>
              <button type="submit" className="self-start rounded-full bg-[var(--color-stone-black)] px-10 py-4 font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-carrara-white)] hover:opacity-80 transition-opacity">
                Send Message
              </button>
            </form>
          </FadeIn>
        </div>
      </div>
    </div>
  )
}
