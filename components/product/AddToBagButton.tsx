'use client'

import { ShoppingBag } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import type { Product } from '@/types/product'

export function AddToBagButton({ product }: { product: Product }) {
  const { addItem } = useCart()

  return (
    <button
      onClick={() => addItem(product)}
      className="flex w-full items-center justify-center gap-3 bg-[var(--color-stone-black)] py-4 font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-carrara-white)] hover:opacity-80 transition-opacity"
      aria-label={`Add ${product.name} to bag`}
    >
      <ShoppingBag size={14} />
      Add to Bag
    </button>
  )
}
