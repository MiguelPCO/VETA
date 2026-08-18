import type { Metadata } from 'next'
import { HeroSection } from '@/components/sections/HeroSection'
import { BenefitStrip } from '@/components/sections/BenefitStrip'
import { FeaturedCollection } from '@/components/sections/FeaturedCollection'
import { MarbleInspiration } from '@/components/sections/MarbleInspiration'
import { ScentArchitecture } from '@/components/sections/ScentArchitecture'
import { IngredientHighlights } from '@/components/sections/IngredientHighlights'
import { GiftSetBlock } from '@/components/sections/GiftSetBlock'
import { LifestyleTiles } from '@/components/sections/LifestyleTiles'
import { TestimonialSlider } from '@/components/sections/TestimonialSlider'
import { NewsletterBlock } from '@/components/sections/NewsletterBlock'

export const metadata: Metadata = {
  title: 'VETA — Mineral care for everyday rituals',
  description: 'Solid hand soap inspired by marble. Plant-based formula, subtle scent, designed to elevate the daily ritual.',
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BenefitStrip />
      <FeaturedCollection />
      <MarbleInspiration />
      <ScentArchitecture />
      <IngredientHighlights />
      <GiftSetBlock />
      <LifestyleTiles />
      <TestimonialSlider />
      <NewsletterBlock />
    </>
  )
}
