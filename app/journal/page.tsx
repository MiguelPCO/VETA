import type { Metadata } from 'next'
import Link from 'next/link'
import { SafeImage as Image } from '@/components/ui/SafeImage'
import { FadeIn } from '@/components/motion/FadeIn'
import { JournalGrid } from '@/components/journal/JournalGrid'
import { getJournalCategoryBySlug, journalArticles } from '@/lib/journal'

export const metadata: Metadata = {
  title: 'Journal - VETA',
  description: 'Stories from the ritual. Notes on marble, scent, daily care and the objects that matter.',
}

interface Props {
  searchParams?: Promise<{ category?: string }>
}

export default async function JournalPage({ searchParams }: Props) {
  const params = await searchParams
  const activeCategory = params?.category ? getJournalCategoryBySlug(params.category)?.id ?? null : null
  const featured = journalArticles.find((article) => article.featured)!

  return (
    <div className="pt-[100px]">
      <div className="bg-[var(--color-warm-ivory)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-vein-grey)]">Journal</span>
            <h1 className="mt-3 font-serif text-5xl font-light text-[var(--color-stone-black)] sm:text-6xl">
              Stories from<br />
              <span className="italic">the ritual.</span>
            </h1>
          </FadeIn>
        </div>
      </div>

      <div className="bg-[var(--color-carrara-white)] px-6 py-12 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <Link href={`/journal/${featured.slug}`} className="group grid grid-cols-1 gap-0 lg:grid-cols-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--color-warm-ivory)]">
                <div
                  className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                  style={{
                    background: `radial-gradient(ellipse at 40% 50%, ${featured.accent}80, transparent 65%)`,
                  }}
                />
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center bg-[var(--color-warm-ivory)] p-10 lg:p-16">
                <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-vein-grey)]">
                  {featured.category} &middot; {featured.date}
                </span>
                <h2 className="mt-3 font-serif text-3xl font-light text-[var(--color-stone-black)] transition-colors group-hover:text-[var(--color-vein-grey)] sm:text-4xl">
                  {featured.title}
                </h2>
                <p className="mt-4 font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
                  {featured.excerpt}
                </p>
                <span className="mt-8 font-sans text-xs uppercase tracking-widest text-[var(--color-stone-black)] transition-colors group-hover:text-[var(--color-vein-grey)]">
                  Read story &rarr;
                </span>
              </div>
            </Link>
          </FadeIn>
        </div>
      </div>

      <JournalGrid articles={journalArticles} activeCategory={activeCategory} />

      <div className="border-t border-[var(--color-vein-grey)]/20 bg-[var(--color-warm-ivory)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <FadeIn>
            <h2 className="font-serif text-3xl font-light text-[var(--color-stone-black)]">
              Join the ritual.
            </h2>
            <p className="mt-3 font-sans text-sm text-[var(--color-vein-grey)]">
              New articles, new scents and special offers, directly to you.
            </p>
            <form className="mt-8 flex gap-0">
              <label htmlFor="journal-newsletter-email" className="sr-only">Email address</label>
              <input
                id="journal-newsletter-email"
                type="email"
                placeholder="Your email"
                className="flex-1 border border-[var(--color-vein-grey)]/30 bg-transparent px-5 py-3 font-sans text-sm text-[var(--color-stone-black)] placeholder:text-[var(--color-vein-grey)] focus:border-[var(--color-stone-black)] focus:outline-none"
              />
              <button
                type="submit"
                className="flex-shrink-0 bg-[var(--color-stone-black)] px-6 py-3 font-sans text-xs uppercase tracking-widest text-[var(--color-carrara-white)] transition-opacity hover:opacity-80"
              >
                Subscribe
              </button>
            </form>
          </FadeIn>
        </div>
      </div>
    </div>
  )
}
