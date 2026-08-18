import Link from 'next/link'

const shopLinks = [
  { label: 'All Soaps', href: '/shop' },
  { label: 'Best Sellers', href: '/shop?filter=best-sellers' },
  { label: 'Gift Sets', href: '/gift-sets' },
  { label: 'Discovery Set', href: '/gift-sets#discovery' },
  { label: 'New Arrivals', href: '/shop?filter=new' },
]

const ritualLinks = [
  { label: 'Scent Guide', href: '/scent-guide' },
  { label: 'Ingredients', href: '/ingredients' },
  { label: 'Marble Palette', href: '/scent-guide#marble' },
  { label: 'Journal', href: '/journal' },
]

const companyLinks = [
  { label: 'Our Story', href: '/our-story' },
  { label: 'Hospitality', href: '/hospitality' },
  { label: 'Sustainability', href: '/our-story#sustainability' },
  { label: 'Support', href: '/support' },
]

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-vein-grey)]/20 bg-[var(--color-warm-ivory)]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="font-serif text-3xl font-light tracking-[0.15em] text-[var(--color-stone-black)]">
              VETA
            </Link>
            <p className="mt-4 font-sans text-sm leading-relaxed text-[var(--color-vein-grey)]">
              Mineral care for everyday rituals.<br />
              Solid soap. Refined design. Natural formula.
            </p>
            <div className="mt-6 flex gap-4">
              {['Instagram', 'Pinterest'].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="font-sans text-xs uppercase tracking-widest text-[var(--color-vein-grey)] hover:text-[var(--color-stone-black)] transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="mb-4 font-sans text-xs uppercase tracking-widest text-[var(--color-stone-black)]">Shop</h3>
            <ul className="flex flex-col gap-3">
              {shopLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="font-sans text-sm text-[var(--color-vein-grey)] hover:text-[var(--color-stone-black)] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ritual */}
          <div>
            <h3 className="mb-4 font-sans text-xs uppercase tracking-widest text-[var(--color-stone-black)]">Ritual</h3>
            <ul className="flex flex-col gap-3">
              {ritualLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="font-sans text-sm text-[var(--color-vein-grey)] hover:text-[var(--color-stone-black)] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 font-sans text-xs uppercase tracking-widest text-[var(--color-stone-black)]">Company</h3>
            <ul className="flex flex-col gap-3">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="font-sans text-sm text-[var(--color-vein-grey)] hover:text-[var(--color-stone-black)] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[var(--color-vein-grey)]/20 pt-8 sm:flex-row sm:items-center">
          <p className="font-sans text-xs text-[var(--color-vein-grey)]">
            © {new Date().getFullYear()} VETA. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Cookies'].map((t) => (
              <a key={t} href="#" className="font-sans text-xs text-[var(--color-vein-grey)] hover:text-[var(--color-stone-black)] transition-colors">
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
