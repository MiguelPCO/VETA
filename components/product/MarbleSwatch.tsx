import { cn } from '@/lib/utils'

interface MarbleSwatchProps {
  color: string
  label: string
  active?: boolean
  onClick?: () => void
  size?: 'sm' | 'md' | 'lg'
}

export function MarbleSwatch({ color, label, active, onClick, size = 'md' }: MarbleSwatchProps) {
  const sizeClass = { sm: 'h-6 w-6', md: 'h-8 w-8', lg: 'h-10 w-10' }[size]

  return (
    <button
      onClick={onClick}
      title={label}
      aria-label={`Filter by ${label}`}
      aria-pressed={active}
      className={cn(
        'rounded-full border-2 transition-all duration-200',
        sizeClass,
        active
          ? 'border-[var(--color-stone-black)] scale-110'
          : 'border-transparent hover:border-[var(--color-vein-grey)]'
      )}
      style={{ backgroundColor: color }}
    />
  )
}
