'use client'

import { useState } from 'react'
import { FadeIn } from '@/components/motion/FadeIn'

export function NewsletterBlock() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <section className="bg-[var(--color-stone-black)] px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <FadeIn>
          <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-travertine-beige)]">
            Join the ritual
          </span>
          <h2 className="mt-3 font-serif text-4xl font-light text-[var(--color-carrara-white)] sm:text-5xl">
            The ritual continues.
          </h2>
          <p className="mt-4 font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
            Receive new scents, thoughtful stories and special offers.
            No noise — just what matters to those who care about the ritual.
          </p>

          {submitted ? (
            <div className="mt-10">
              <p className="font-serif text-xl font-light text-[var(--color-carrara-white)]">Welcome to VETA.</p>
              <p className="mt-2 font-sans text-sm text-[var(--color-vein-grey)]">You're now part of the ritual.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-10 flex gap-0">
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="flex-1 border border-[var(--color-vein-grey)]/30 bg-transparent px-5 py-4 font-sans text-sm text-[var(--color-carrara-white)] placeholder:text-[var(--color-vein-grey)] focus:border-[var(--color-vein-grey)] focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[var(--color-carrara-white)] px-8 py-4 font-sans text-xs uppercase tracking-widest text-[var(--color-stone-black)] hover:bg-[var(--color-warm-ivory)] transition-colors flex-shrink-0"
              >
                Join
              </button>
            </form>
          )}
        </FadeIn>
      </div>
    </section>
  )
}
