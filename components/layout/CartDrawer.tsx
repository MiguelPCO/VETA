'use client'

import { m, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { X, Minus, Plus, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import { useCart } from '@/lib/cart-context'
import { formatPrice } from '@/lib/utils'

export function CartDrawer() {
  const { state, closeCart, removeItem, updateQuantity, totalPrice } = useCart()

  return (
    <AnimatePresence>
      {state.isOpen && (
        <>
          {/* Backdrop */}
          <m.button
            type="button"
            aria-label="Close bag"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 cursor-default bg-[var(--color-stone-black)]/30"
            onClick={closeCart}
          />

          {/* Drawer */}
          <m.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-[var(--color-carrara-white)]"
            aria-label="Shopping bag"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--color-vein-grey)]/20 px-6 py-5">
              <h2 className="font-serif text-xl font-light">Your Ritual</h2>
              <button onClick={closeCart} aria-label="Close bag" className="text-[var(--color-vein-grey)] hover:text-[var(--color-stone-black)] transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {state.items.length === 0 ? (
                <div className="flex flex-col items-center gap-6 pt-20 text-center">
                  <ShoppingBag size={40} className="text-[var(--color-vein-grey)]" />
                  <div>
                    <p className="font-serif text-xl font-light">Your bag is empty</p>
                    <p className="mt-2 font-sans text-sm text-[var(--color-vein-grey)]">Discover your ritual.</p>
                  </div>
                  <Link
                    href="/shop"
                    onClick={closeCart}
                    className="rounded-full bg-[var(--color-stone-black)] px-8 py-3 font-sans text-xs uppercase tracking-widest text-[var(--color-carrara-white)]"
                  >
                    Shop Collection
                  </Link>
                </div>
              ) : (
                <ul className="flex flex-col gap-6">
                  {state.items.map(({ product, quantity }) => (
                    <li key={product.id} className="flex gap-4">
                      <div
                        className="h-20 w-20 flex-shrink-0 rounded-none"
                        style={{ backgroundColor: product.accentColor + '40' }}
                      />
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-serif text-base">{product.name}</p>
                            <p className="font-sans text-xs text-[var(--color-vein-grey)]">{product.marble}</p>
                          </div>
                          <button
                            onClick={() => removeItem(product.id)}
                            aria-label={`Remove ${product.name}`}
                            className="text-[var(--color-vein-grey)] hover:text-[var(--color-stone-black)] transition-colors"
                          >
                            <X size={14} />
                          </button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 border border-[var(--color-vein-grey)]/30">
                            <button
                              onClick={() => updateQuantity(product.id, quantity - 1)}
                              aria-label="Decrease quantity"
                              className="flex h-8 w-8 items-center justify-center text-[var(--color-vein-grey)] hover:text-[var(--color-stone-black)] transition-colors"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="font-sans text-sm">{quantity}</span>
                            <button
                              onClick={() => updateQuantity(product.id, quantity + 1)}
                              aria-label="Increase quantity"
                              className="flex h-8 w-8 items-center justify-center text-[var(--color-vein-grey)] hover:text-[var(--color-stone-black)] transition-colors"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <p className="font-sans text-sm">{formatPrice(product.price * quantity)}</p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {state.items.length > 0 && (
              <div className="border-t border-[var(--color-vein-grey)]/20 px-6 py-6">
                <div className="mb-4 flex justify-between">
                  <span className="font-sans text-sm">Subtotal</span>
                  <span className="font-sans text-sm font-medium">{formatPrice(totalPrice)}</span>
                </div>
                <p className="mb-4 font-sans text-xs text-[var(--color-vein-grey)]">Taxes and shipping calculated at checkout.</p>
                <button className="w-full rounded-2xl bg-[var(--color-stone-black)] py-4 font-sans text-xs uppercase tracking-widest text-[var(--color-carrara-white)] hover:opacity-80 transition-opacity">
                  Checkout · Coming Soon
                </button>
                <button
                  onClick={closeCart}
                  className="mt-3 w-full rounded-2xl border border-[var(--color-vein-grey)]/40 py-3 font-sans text-xs uppercase tracking-widest text-[var(--color-stone-black)] hover:bg-[var(--color-warm-ivory)] transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </m.aside>
        </>
      )}
    </AnimatePresence>
  )
}
