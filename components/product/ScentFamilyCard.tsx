import Link from 'next/link'
import type { ScentFamily } from '@/types/product'

interface ScentFamilyCardProps {
  family: ScentFamily
}

export function ScentFamilyCard({ family }: ScentFamilyCardProps) {
  return (
    <Link
      href={`/scent-guide#${family.id}`}
      className="group flex flex-col gap-4 border border-[var(--color-vein-grey)]/20 p-6 hover:border-[var(--color-vein-grey)]/60 transition-colors bg-[var(--color-warm-ivory)]"
    >
      <div
        className="flex h-12 w-12 items-center justify-center font-serif text-2xl"
        style={{ color: family.color === '#F6F4EE' ? 'var(--color-vein-grey)' : family.color }}
      >
        {family.icon}
      </div>
      <div>
        <h3 className="font-serif text-lg font-light text-[var(--color-stone-black)]">{family.name}</h3>
        <p className="mt-1 font-sans text-xs text-[var(--color-vein-grey)] leading-relaxed">{family.description}</p>
      </div>
      <p className="font-sans text-xs italic text-[var(--color-vein-grey)] leading-relaxed">"{family.mood}"</p>
      <div className="flex flex-wrap gap-1.5">
        {family.notes.slice(0, 3).map((note) => (
          <span
            key={note}
            className="border border-[var(--color-vein-grey)]/30 px-2 py-0.5 font-sans text-[10px] uppercase tracking-wider text-[var(--color-vein-grey)]"
          >
            {note}
          </span>
        ))}
      </div>
    </Link>
  )
}
