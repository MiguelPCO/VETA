import Link from 'next/link'
import { SafeImage as Image } from '@/components/ui/SafeImage'
import type { JournalArticle } from '@/lib/journal'

export function ArticleCard({ article }: { article: JournalArticle }) {
  return (
    <Link href={`/journal/${article.slug}`} className="group flex flex-col gap-4">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--color-warm-ivory)]">
        <div
          className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
          style={{
            background: `radial-gradient(ellipse at 40% 50%, ${article.accent}80, transparent 65%)`,
          }}
        />
        <Image
          src={article.image}
          alt={article.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div>
        <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-vein-grey)]">
          {article.category} &middot; {article.date}
        </span>
        <h3 className="mt-2 font-serif text-xl font-light text-[var(--color-stone-black)] transition-colors group-hover:text-[var(--color-vein-grey)]">
          {article.title}
        </h3>
        <p className="mt-2 font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
          {article.excerpt}
        </p>
      </div>
    </Link>
  )
}
