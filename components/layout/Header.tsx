'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'
import { ShoppingBag, Search, Menu, X } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import { cn } from '@/lib/utils'
import { journalCategories } from '@/lib/journal-categories'

type DropdownId = 'shop' | 'ritual' | 'journal'

const shopLinks = [
  { label: 'All Soaps', href: '/shop' },
  { label: 'Best Sellers', href: '/shop?filter=best-sellers' },
  { label: 'New Arrivals', href: '/shop?filter=new' },
  { label: 'Gift Sets', href: '/gift-sets' },
  { label: 'Discovery Sets', href: '/gift-sets#discovery' },
]

const ritualLinks = [
  { label: 'The Ritual', href: '/ritual' },
  { label: 'Scent Guide', href: '/scent-guide' },
  { label: 'Ingredients', href: '/ingredients' },
  { label: 'Care Guide', href: '/support#care' },
]

const journalLinks = [
  { label: 'All Stories', href: '/journal' },
  ...journalCategories.map((category) => ({
    label: category.name,
    href: `/journal/category/${category.id}`,
  })),
]

export function Header() {
  const { totalItems, openCart } = useCart()
  const pathname = usePathname()
  const desktopNavRef = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<DropdownId | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setActiveDropdown(null)
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveDropdown(null)
    }

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target
      if (target instanceof Node && !desktopNavRef.current?.contains(target)) {
        setActiveDropdown(null)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [])

  const openDropdown = (dropdown: DropdownId) => {
    setActiveDropdown(dropdown)
  }

  return (
    <header
      className={cn(
        'fixed top-9 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-[var(--color-carrara-white)]/95 backdrop-blur-sm border-b border-[var(--color-vein-grey)]/20'
          : 'bg-transparent'
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="font-serif text-2xl font-light tracking-[0.15em] text-[var(--color-stone-black)]"
        >
          VETA
        </Link>

        {/* Desktop Nav */}
        <nav ref={desktopNavRef} className="hidden items-center gap-8 lg:flex">
          {/* Shop dropdown */}
          <div
            className="nav-dropdown relative"
            data-open={activeDropdown === 'shop'}
          >
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={activeDropdown === 'shop'}
              onClick={() => openDropdown('shop')}
              className="font-sans text-xs uppercase tracking-widest text-[var(--color-stone-black)] hover:text-[var(--color-vein-grey)] transition-colors"
            >
              Shop
            </button>
              <div
                role="menu"
                className="nav-dropdown-menu absolute left-0 top-full z-[80] w-48 pt-2"
              >
                <div className="rounded-xl bg-[var(--color-carrara-white)] border border-[var(--color-vein-grey)]/20 shadow-sm">
                  {shopLinks.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      role="menuitem"
                      className="block px-4 py-3 font-sans text-xs uppercase tracking-wider text-[var(--color-stone-black)] hover:bg-[var(--color-warm-ivory)] transition-colors"
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>
          </div>

          <Link
            href="/gift-sets"
            className="font-sans text-xs uppercase tracking-widest text-[var(--color-stone-black)] hover:text-[var(--color-vein-grey)] transition-colors"
          >
            Gift Sets
          </Link>

          <Link
            href="/our-story"
            className="font-sans text-xs uppercase tracking-widest text-[var(--color-stone-black)] hover:text-[var(--color-vein-grey)] transition-colors"
          >
            Our Story
          </Link>

          {/* Ritual dropdown */}
          <div
            className="nav-dropdown relative"
            data-open={activeDropdown === 'ritual'}
          >
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={activeDropdown === 'ritual'}
              onClick={() => openDropdown('ritual')}
              className="font-sans text-xs uppercase tracking-widest text-[var(--color-stone-black)] hover:text-[var(--color-vein-grey)] transition-colors"
            >
              Ritual
            </button>
              <div
                role="menu"
                className="nav-dropdown-menu absolute left-0 top-full z-[80] w-48 pt-2"
              >
                <div className="rounded-xl bg-[var(--color-carrara-white)] border border-[var(--color-vein-grey)]/20 shadow-sm">
                  {ritualLinks.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      role="menuitem"
                      className="block px-4 py-3 font-sans text-xs uppercase tracking-wider text-[var(--color-stone-black)] hover:bg-[var(--color-warm-ivory)] transition-colors"
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>
          </div>

          {/* Journal dropdown */}
          <div
            className="nav-dropdown relative"
            data-open={activeDropdown === 'journal'}
          >
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={activeDropdown === 'journal'}
              onClick={() => openDropdown('journal')}
              className="font-sans text-xs uppercase tracking-widest text-[var(--color-stone-black)] hover:text-[var(--color-vein-grey)] transition-colors"
            >
              Journal
            </button>
              <div
                role="menu"
                className="nav-dropdown-menu absolute left-0 top-full z-[80] w-48 pt-2"
              >
                <div className="rounded-xl bg-[var(--color-carrara-white)] border border-[var(--color-vein-grey)]/20 shadow-sm">
                  {journalLinks.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      role="menuitem"
                      className="block px-4 py-3 font-sans text-xs uppercase tracking-wider text-[var(--color-stone-black)] hover:bg-[var(--color-warm-ivory)] transition-colors"
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>
          </div>
        </nav>

        {/* Icons */}
        <div className="flex items-center gap-4">
          <button aria-label="Search" className="text-[var(--color-stone-black)] hover:text-[var(--color-vein-grey)] transition-colors">
            <Search size={18} />
          </button>
          <button
            aria-label={`Open bag (${totalItems} items)`}
            onClick={openCart}
            className="relative text-[var(--color-stone-black)] hover:text-[var(--color-vein-grey)] transition-colors"
          >
            <ShoppingBag size={18} />
            {totalItems > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--color-stone-black)] font-sans text-[10px] text-[var(--color-carrara-white)]">
                {totalItems}
              </span>
            )}
          </button>
          <button
            aria-label="Menu"
            onClick={() => setMobileOpen(true)}
            className="text-[var(--color-stone-black)] lg:hidden"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-[var(--color-carrara-white)] lg:hidden">
          <div className="flex h-16 items-center justify-between px-6">
            <Link href="/" className="font-serif text-2xl font-light tracking-[0.15em]" onClick={() => setMobileOpen(false)}>
              VETA
            </Link>
            <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
              <X size={20} />
            </button>
          </div>
          <nav className="flex flex-col gap-0 px-6 pt-8">
            {[
              { label: 'Shop All', href: '/shop' },
              { label: 'Gift Sets', href: '/gift-sets' },
              { label: 'Our Story', href: '/our-story' },
              { label: 'The Ritual', href: '/ritual' },
              { label: 'Scent Guide', href: '/scent-guide' },
              { label: 'Ingredients', href: '/ingredients' },
              { label: 'Journal', href: '/journal' },
              ...journalCategories.map((category) => ({
                label: `Journal: ${category.name}`,
                href: `/journal/category/${category.id}`,
              })),
              { label: 'Hospitality', href: '/hospitality' },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[var(--color-vein-grey)]/20 py-5 font-serif text-2xl font-light text-[var(--color-stone-black)]"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
