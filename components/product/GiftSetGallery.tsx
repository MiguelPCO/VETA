'use client'

import Image from 'next/image'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface GiftSetGalleryProps {
  images: string[]
  name: string
}

export function GiftSetGallery({ images, name }: GiftSetGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className="flex flex-col gap-4 lg:flex-row-reverse">
      <div className="relative aspect-square flex-1 overflow-hidden rounded-3xl bg-[var(--color-warm-ivory)]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="relative h-full w-full"
          >
            <Image
              src={images[activeIndex]}
              alt={`${name} view ${activeIndex + 1}`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority={activeIndex === 0}
              onError={() => {}}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-y-auto lg:max-h-[600px]">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              aria-label={`View image ${i + 1}`}
              className={`relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                activeIndex === i
                  ? 'border-[var(--color-stone-black)]'
                  : 'border-transparent hover:border-[var(--color-vein-grey)]'
              }`}
            >
              <Image
                src={img}
                alt={`${name} thumbnail ${i + 1}`}
                fill
                sizes="64px"
                className="object-cover"
                onError={() => {}}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
