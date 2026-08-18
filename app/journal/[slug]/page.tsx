import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { FadeIn } from '@/components/motion/FadeIn'
import { getJournalArticleBySlug, journalArticles } from '@/lib/journal'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = getJournalArticleBySlug(slug)
  if (!article) return {}
  return { title: `${article.title} - VETA Journal` }
}

export function generateStaticParams() {
  return journalArticles.map((article) => ({ slug: article.slug }))
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = getJournalArticleBySlug(slug)
  if (!article) notFound()

  return (
    <div className="pt-[100px]">
      <div className="bg-[var(--color-carrara-white)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <FadeIn>
            <Link href="/journal" className="font-sans text-xs uppercase tracking-widest text-[var(--color-vein-grey)] transition-colors hover:text-[var(--color-stone-black)]">
              &larr; Journal
            </Link>
          </FadeIn>

          <FadeIn className="mt-8">
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-vein-grey)]">
              {article.category} &middot; {article.date}
            </span>
            <h1 className="mt-3 font-serif text-4xl font-light leading-[1.1] text-[var(--color-stone-black)] sm:text-5xl">
              {article.title}
            </h1>
          </FadeIn>

          <div className="mt-12 space-y-6">
            {article.content.map((paragraph, i) => (
              <FadeIn key={paragraph} delay={i * 0.05}>
                <p className="font-sans text-base leading-relaxed text-[var(--color-stone-black)]/80">
                  {paragraph}
                </p>
              </FadeIn>
            ))}
          </div>

          <FadeIn className="mt-16 border-t border-[var(--color-vein-grey)]/20 pt-12">
            <h2 className="font-serif text-2xl font-light text-[var(--color-stone-black)]">Start your ritual.</h2>
            <p className="mt-3 font-sans text-sm text-[var(--color-vein-grey)]">Discover the collection referenced in this article.</p>
            <Link
              href="/shop"
              className="mt-6 inline-block rounded-full bg-[var(--color-stone-black)] px-8 py-3 font-sans text-xs uppercase tracking-widest text-[var(--color-carrara-white)] transition-opacity hover:opacity-80"
            >
              Shop Collection
            </Link>
          </FadeIn>
        </div>
      </div>
    </div>
  )
}
