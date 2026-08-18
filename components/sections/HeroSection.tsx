'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { useRef } from 'react'

export function HeroSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0px', '40px'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden bg-[var(--color-stone-black)]">
      {/* Background image with parallax */}
      <motion.div
        style={{ y, background: 'linear-gradient(135deg, #2a2520 0%, #1B1B19 40%, #3E5544 100%)' }}
        className="absolute inset-0"
      >
        <Image
          src="/images/hero/hero-collection.jpg"
          alt="VETA soap collection on marble"
          fill
          className="object-cover opacity-70"
          priority
          onError={() => {}}
        />
      </motion.div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-[var(--color-stone-black)]/40" />

      {/* Marble texture accent */}
      <div className="absolute bottom-0 right-0 h-64 w-64 opacity-10"
        style={{
          background: 'radial-gradient(ellipse, #CDBB9F 0%, transparent 70%)',
        }}
      />

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center"
      >
        <span className="mb-8 font-sans text-xs uppercase tracking-[0.3em] text-[var(--color-travertine-beige)]">
          Mineral care for everyday rituals
        </span>

        <h1 className="max-w-4xl font-serif text-5xl font-light leading-[1.1] text-[var(--color-carrara-white)] sm:text-6xl md:text-7xl lg:text-8xl">
          Solid by nature.<br />
          <span className="italic">Refined</span> for ritual.
        </h1>

        <p className="mt-8 max-w-lg font-sans text-base font-light leading-relaxed text-[var(--color-carrara-white)]/70">
          A mineral-inspired solid hand soap crafted for daily care.
          Sensorial, refined and made to elevate everyday moments.
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/shop"
            className="rounded-full bg-[var(--color-carrara-white)] px-10 py-4 font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-stone-black)] hover:bg-[var(--color-warm-ivory)] transition-colors"
          >
            Shop Collection
          </Link>
          <Link
            href="/ritual"
            className="rounded-full border border-[var(--color-carrara-white)]/50 px-10 py-4 font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-carrara-white)] hover:border-[var(--color-carrara-white)] transition-colors"
          >
            Explore Ritual
          </Link>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-carrara-white)]/40">Discover</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="h-8 w-px bg-gradient-to-b from-[var(--color-carrara-white)]/40 to-transparent"
          />
        </div>
      </motion.div>
    </section>
  )
}
