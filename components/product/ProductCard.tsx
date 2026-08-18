'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ShoppingBag } from 'lucide-react'
import type { Product } from '@/types/product'
import { useCart } from '@/lib/cart-context'
import { formatPrice } from '@/lib/utils'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="group flex flex-col bg-[var(--color-warm-ivory)] rounded-2xl overflow-hidden"
    >
      <Link href={`/shop/${product.slug}`} className="relative aspect-square overflow-hidden block rounded-2xl">
        <div
          className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
          style={{
            background: `radial-gradient(ellipse at 30% 40%, ${product.accentColor}60, ${product.accentColor}20 60%, ${product.accentColor}08)`,
          }}
        />
        {product.images[0] && (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-opacity duration-500 group-hover:opacity-0"
            onError={() => {}}
          />
        )}
        {product.images[1] && (
          <Image
            src={product.images[1]}
            alt={`${product.name} detail`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            onError={() => {}}
          />
        )}
        {product.bestSeller && (
          <div className="absolute left-3 top-3 bg-[var(--color-stone-black)] px-3 py-1 rounded-full">
            <span className="font-sans text-[10px] uppercase tracking-widest text-[var(--color-carrara-white)]">
              Best Seller
            </span>
          </div>
        )}
        {product.isNew && (
          <div className="absolute left-3 top-3 bg-[var(--color-verde-alpi)] px-3 py-1 rounded-full">
            <span className="font-sans text-[10px] uppercase tracking-widest text-[var(--color-carrara-white)]">
              New
            </span>
          </div>
        )}
      </Link>

      <div className="flex flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <Link href={`/shop/${product.slug}`}>
              <h3 className="font-serif text-base font-light leading-snug text-[var(--color-stone-black)] hover:text-[var(--color-vein-grey)] transition-colors">
                {product.name}
              </h3>
            </Link>
            <p className="mt-0.5 font-sans text-[11px] uppercase tracking-wider text-[var(--color-vein-grey)]">
              {product.marble} &middot; {product.scentFamily}
            </p>
          </div>
          <div
            className="mt-1 h-4 w-4 flex-shrink-0 rounded-full"
            style={{ backgroundColor: product.accentColor }}
            title={product.marbleColor}
          />
        </div>

        <div className="flex items-center justify-between">
          <p className="font-sans text-sm text-[var(--color-stone-black)]">{formatPrice(product.price)}</p>
          <button
            onClick={() => addItem(product)}
            aria-label={`Add ${product.name} to bag`}
            className="flex items-center gap-1.5 bg-[var(--color-stone-black)] px-4 py-2 font-sans text-[10px] uppercase tracking-widest text-[var(--color-carrara-white)] hover:opacity-80 transition-opacity rounded-full"
          >
            <ShoppingBag size={10} />
            Add
          </button>
        </div>
      </div>
    </motion.article>
  )
}
