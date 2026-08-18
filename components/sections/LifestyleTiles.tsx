import { SafeImage as Image } from '@/components/ui/SafeImage'
import Link from 'next/link'
import { FadeIn } from '@/components/motion/FadeIn'

const tiles = [
  {
    title: 'The Morning Ritual',
    subtitle: 'How Carrara Bergamot became a daily anchor.',
    href: '/journal/morning-ritual',
    image: '/images/lifestyle/morning-ritual.jpg',
    accent: '#F6F4EE',
  },
  {
    title: 'Marble & Stone',
    subtitle: 'The geology behind each bar in the collection.',
    href: '/journal/marble-and-stone',
    image: '/images/lifestyle/marble-stone.jpg',
    accent: '#A8A39B',
  },
  {
    title: 'The Gift of Soap',
    subtitle: 'Why VETA has become the considered gift.',
    href: '/journal/gift-of-soap',
    image: '/images/lifestyle/gift-of-soap.jpg',
    accent: '#CDBB9F',
  },
]

export function LifestyleTiles() {
  return (
    <section className="bg-[var(--color-carrara-white)] px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="mb-16 flex items-end justify-between">
          <div>
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-vein-grey)]">Journal</span>
            <h2 className="mt-3 font-serif text-4xl font-light text-[var(--color-stone-black)]">Stories from<br /><span className="italic">the ritual.</span></h2>
          </div>
          <Link href="/journal" className="hidden font-sans text-xs uppercase tracking-widest text-[var(--color-vein-grey)] hover:text-[var(--color-stone-black)] transition-colors sm:block">
            All Stories &rarr;
          </Link>
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {tiles.map((tile, i) => (
            <FadeIn key={tile.href} delay={i * 0.1}>
              <Link href={tile.href} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl mb-4">
                  <div
                    className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                    style={{
                      background: `radial-gradient(ellipse at 40% 50%, ${tile.accent}80, ${tile.accent}20 70%, transparent)`,
                    }}
                  />
                  <Image
                    src={tile.image}
                    alt={tile.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-serif text-xl font-light text-[var(--color-stone-black)] group-hover:text-[var(--color-vein-grey)] transition-colors">
                  {tile.title}
                </h3>
                <p className="mt-1 font-sans text-sm text-[var(--color-vein-grey)]">{tile.subtitle}</p>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
