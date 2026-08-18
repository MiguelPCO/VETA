'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FadeIn } from '@/components/motion/FadeIn'

const testimonials = [
  {
    quote: 'The Carrara Bergamot sits on my bathroom shelf like a small sculpture. I\'ve stopped buying liquid soap entirely.',
    author: 'Laura M.',
    location: 'Barcelona',
    product: 'Carrara Bergamot',
  },
  {
    quote: 'I bought the Warm Stone Set as a gift and ended up keeping it. The Nero Marquina Cedar is something else completely.',
    author: 'James R.',
    location: 'London',
    product: 'Nero Marquina Cedar',
  },
  {
    quote: 'The packaging, the scent, the way it looks on the sink — VETA is the only soap I\'ll ever give as a gift now.',
    author: 'Sophie V.',
    location: 'Paris',
    product: 'Rosa Portugués Peony',
  },
]

export function TestimonialSlider() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % testimonials.length), 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="bg-[var(--color-warm-ivory)] px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <FadeIn>
          <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-vein-grey)]">
            From the ritual
          </span>
        </FadeIn>

        <div className="relative mt-12 h-40">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current}
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-6"
            >
              <blockquote className="font-serif text-xl font-light italic leading-relaxed text-[var(--color-stone-black)] sm:text-2xl">
                &ldquo;{testimonials[current].quote}&rdquo;
              </blockquote>
              <cite className="not-italic">
                <span className="font-sans text-sm text-[var(--color-stone-black)]">{testimonials[current].author}</span>
                <span className="mx-2 font-sans text-sm text-[var(--color-vein-grey)]">&middot;</span>
                <span className="font-sans text-sm text-[var(--color-vein-grey)]">{testimonials[current].location}</span>
              </cite>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`View testimonial ${i + 1}`}
              className={`h-1.5 transition-all duration-300 ${
                i === current
                  ? 'w-8 bg-[var(--color-stone-black)]'
                  : 'w-1.5 bg-[var(--color-vein-grey)]/40 rounded-full'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
