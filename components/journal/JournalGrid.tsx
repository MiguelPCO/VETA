import Link from 'next/link'
import { FadeIn } from '@/components/motion/FadeIn'
import { ArticleCard } from '@/components/journal/ArticleCard'
import { journalCategories, type JournalArticle } from '@/lib/journal'

export function JournalGrid({
  articles,
  activeCategory,
}: {
  articles: JournalArticle[]
  activeCategory?: string | null
}) {
  const rest = articles.filter((article) => !article.featured)
  const selectedCategory = journalCategories.find((category) => category.id === activeCategory)
  const filtered = selectedCategory
    ? rest.filter((article) => article.categorySlug === selectedCategory.id)
    : rest

  return (
    <>
      <div className="sticky top-[100px] z-40 border-b border-[var(--color-vein-grey)]/20 bg-[var(--color-carrara-white)]/95 px-6 py-4 backdrop-blur-sm lg:px-8">
        <div className="mx-auto flex max-w-7xl gap-4 overflow-x-auto">
          <Link
            href="/journal"
            className={`flex-shrink-0 rounded-full border px-4 py-2 font-sans text-xs uppercase tracking-wider transition-colors ${
              !selectedCategory
                ? 'border-[var(--color-stone-black)] bg-[var(--color-stone-black)] text-[var(--color-carrara-white)]'
                : 'border-[var(--color-vein-grey)]/30 text-[var(--color-stone-black)] hover:border-[var(--color-stone-black)]'
            }`}
          >
            All
          </Link>

          {journalCategories.map((category) => (
            <Link
              key={category.id}
              href={selectedCategory?.id === category.id ? '/journal' : `/journal?category=${category.id}`}
              className={`flex-shrink-0 rounded-full border px-4 py-2 font-sans text-xs uppercase tracking-wider transition-colors ${
                selectedCategory?.id === category.id
                  ? 'border-[var(--color-stone-black)] bg-[var(--color-stone-black)] text-[var(--color-carrara-white)]'
                  : 'border-[var(--color-vein-grey)]/30 text-[var(--color-stone-black)] hover:border-[var(--color-stone-black)]'
              }`}
            >
              {category.name}
            </Link>
          ))}
        </div>
      </div>

      <div className="bg-[var(--color-carrara-white)] px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {filtered.length === 0 ? (
            <div className="py-24 text-center">
              <p className="font-serif text-2xl font-light text-[var(--color-vein-grey)]">No articles in this category.</p>
              <Link
                href="/journal"
                className="mt-4 inline-block font-sans text-xs uppercase tracking-widest text-[var(--color-stone-black)] underline underline-offset-4"
              >
                Clear filters
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((article, i) => (
                <FadeIn key={article.slug} delay={i * 0.08}>
                  <ArticleCard article={article} />
                </FadeIn>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
