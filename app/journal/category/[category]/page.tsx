import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArticleCard } from '@/components/journal/ArticleCard'
import { FadeIn } from '@/components/motion/FadeIn'
import {
  getJournalArticlesByCategory,
  getJournalCategoryBySlug,
  journalCategories,
} from '@/lib/journal'

interface Props {
  params: Promise<{ category: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: categorySlug } = await params
  const category = getJournalCategoryBySlug(categorySlug)
  if (!category) return {}

  return {
    title: `${category.name} Journal - VETA`,
    description: category.description,
  }
}

export function generateStaticParams() {
  return journalCategories.map((category) => ({ category: category.id }))
}

export default async function JournalCategoryPage({ params }: Props) {
  const { category: categorySlug } = await params
  const category = getJournalCategoryBySlug(categorySlug)
  if (!category) notFound()

  const articles = getJournalArticlesByCategory(category.id)

  return (
    <div className="pt-[100px]">
      <div className="bg-[var(--color-warm-ivory)] px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <Link
              href="/journal"
              className="font-sans text-xs uppercase tracking-widest text-[var(--color-vein-grey)] transition-colors hover:text-[var(--color-stone-black)]"
            >
              Journal
            </Link>
            <h1 className="mt-3 font-serif text-5xl font-light text-[var(--color-stone-black)] sm:text-6xl">
              {category.name}
            </h1>
            <p className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
              {category.description}
            </p>
          </FadeIn>
        </div>
      </div>

      <div className="border-b border-[var(--color-vein-grey)]/20 bg-[var(--color-carrara-white)] px-6 py-4 lg:px-8">
        <div className="mx-auto flex max-w-7xl gap-4 overflow-x-auto">
          <Link
            href="/journal"
            className="flex-shrink-0 rounded-full border border-[var(--color-vein-grey)]/30 px-4 py-2 font-sans text-xs uppercase tracking-wider text-[var(--color-stone-black)] transition-colors hover:border-[var(--color-stone-black)]"
          >
            All
          </Link>

          {journalCategories.map((item) => (
            <Link
              key={item.id}
              href={`/journal/category/${item.id}`}
              className={`flex-shrink-0 rounded-full border px-4 py-2 font-sans text-xs uppercase tracking-wider transition-colors ${
                item.id === category.id
                  ? 'border-[var(--color-stone-black)] bg-[var(--color-stone-black)] text-[var(--color-carrara-white)]'
                  : 'border-[var(--color-vein-grey)]/30 text-[var(--color-stone-black)] hover:border-[var(--color-stone-black)]'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>

      <div className="bg-[var(--color-carrara-white)] px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center justify-between">
            <p className="font-sans text-sm text-[var(--color-vein-grey)]">
              {articles.length} {articles.length === 1 ? 'story' : 'stories'}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, i) => (
              <FadeIn key={article.slug} delay={i * 0.08}>
                <ArticleCard article={article} />
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
