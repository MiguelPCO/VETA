import type { Metadata } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/lib/cart-context'
import { MotionProvider } from '@/components/motion/MotionProvider'
import { AnnouncementBar } from '@/components/layout/AnnouncementBar'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/layout/CartDrawer'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-cormorant',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'VETA — Mineral care for everyday rituals',
    template: '%s · VETA',
  },
  description: 'Solid hand soap inspired by marble. Plant-based formula, subtle scent, designed to stay visible. Mineral care for everyday rituals.',
  keywords: ['solid soap', 'natural soap', 'marble soap', 'luxury soap', 'hand soap', 'mineral', 'ritual'],
  openGraph: {
    title: 'VETA — Mineral care for everyday rituals',
    description: 'Solid hand soap inspired by marble.',
    siteName: 'VETA',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body>
        <MotionProvider>
          <CartProvider>
            <AnnouncementBar />
            <Header />
            <main>{children}</main>
            <Footer />
            <CartDrawer />
          </CartProvider>
        </MotionProvider>
      </body>
    </html>
  )
}
