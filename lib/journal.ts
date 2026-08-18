import { journalCategories } from '@/lib/journal-categories'
import type { JournalCategory } from '@/lib/journal-categories'
export { journalCategories } from '@/lib/journal-categories'
export type { JournalCategory } from '@/lib/journal-categories'

export interface JournalArticle {
  slug: string
  title: string
  category: string
  categorySlug: string
  date: string
  excerpt: string
  image: string
  accent: string
  featured: boolean
  content: string[]
}

export const journalArticles: JournalArticle[] = [
  {
    slug: 'morning-ritual',
    title: 'The Morning Ritual',
    category: 'Ritual',
    categorySlug: 'ritual',
    excerpt: 'How Carrara Bergamot became a daily anchor, and what it means to design an object for visibility, not just use.',
    date: 'May 2026',
    image: '/images/lifestyle/morning-ritual.jpg',
    accent: '#F6F4EE',
    featured: true,
    content: [
      'Every morning, before the coffee, before the phone, there is a moment of water and stone. The VETA bar sits on the edge of the sink, visible, solid, part of the bathroom rather than hidden under it.',
      'We designed Carrara Bergamot to anchor that moment. The bergamot opens clean and bright, the neroli softens it, and the white musk settles everything into something that feels like a small reset. Sixty seconds of ritual before the day begins.',
      'The bar is a white Carrara square: 85 grams, rounded corners, the word VETA debossed lightly on one face. It sits on a draining stone dish. Water runs off it. It keeps its form. It does not dissolve into the dish. It lasts.',
      'This is what we mean when we say "designed to stay visible." Not just aesthetically, though the marble pattern matters, but in the sense that it earns its place on the edge of your sink rather than being hidden in a dispenser.',
      'The morning ritual is the simplest argument for solid soap: every morning, you make a small choice about the object in front of you. A VETA bar makes that choice easy.',
    ],
  },
  {
    slug: 'marble-and-stone',
    title: 'Marble & Stone: The Geology of VETA',
    category: 'Craft',
    categorySlug: 'craft',
    excerpt: 'The geological story behind each marble in the VETA collection, from Carrara in Tuscany to Nero Marquina in Spain.',
    date: 'April 2026',
    image: '/images/lifestyle/marble-stone.jpg',
    accent: '#A8A39B',
    featured: false,
    content: [
      'Every VETA bar takes its name and character from a specific marble. Not just the color, the whole visual language, the veining pattern, the tonal range.',
      'Carrara comes from the Apuan Alps of Tuscany. It has been quarried for over 2,000 years. The white base and grey veins of Carrara marble are the result of recrystallized limestone under high heat and pressure, the geological equivalent of refinement.',
      'Nero Marquina comes from the Basque Country in northern Spain. The deep black with its characteristic white veining is one of the most dramatic marbles in the world, visually opposite to Carrara, but equally architectural.',
      'Verde Alpi comes from the Italian Alps. The deep green color comes from serpentinite, a rock formed from oceanic crust that has been altered by hydrothermal processes. The veining is lighter, almost white, against the forest green.',
      'We translate each of these into soap using mineral pigments and a cold-process technique. The veining in each bar is unique. No two bars have exactly the same pattern. Like stone itself, VETA is never perfectly identical.',
    ],
  },
  {
    slug: 'gift-of-soap',
    title: 'The Considered Gift',
    category: 'Gifting',
    categorySlug: 'gifting',
    excerpt: 'Why premium solid soap has become the modern considered gift, and how to choose the right one.',
    date: 'April 2026',
    image: '/images/lifestyle/gift-of-soap.jpg',
    accent: '#CDBB9F',
    featured: false,
    content: [
      'Premium solid soap has become the modern considered gift. It occupies an unusual position in the gift economy: it is useful, beautiful, sensorial, and crucially, it gets used.',
      'A candle might sit on a shelf for months, burning only on special occasions. A book might wait years to be read. A VETA bar gets used every morning. It is the rare gift that is both premium and functional, beautiful and daily.',
      'The packaging matters too. Every VETA gift set arrives in a recyclable kraft box with a textured sleeve, tissue paper and a scent card. No plastic. No unnecessary bulk. It is the kind of packaging you keep.',
      'We built the gift sets around scent families: the Fresh Ritual Set (Carrara, Calacatta, Travertino) for those who want light and clean; the Warm Stone Set (Nero Marquina, Emperador, Onyx Honey) for those who want depth and warmth.',
      'The Discovery Set is for the undecided giver: five mini bars, one per scent family, so the recipient can find their ritual before committing to a full bar. It is the gift that starts a conversation.',
    ],
  },
  {
    slug: 'scent-and-memory',
    title: 'Scent and Memory',
    category: 'Ritual',
    categorySlug: 'ritual',
    excerpt: 'On the strange power of olfactory memory and why the soap you choose every morning matters more than you think.',
    date: 'March 2026',
    image: '/images/lifestyle/morning-ritual.jpg',
    accent: '#D6A49B',
    featured: false,
    content: [
      'Olfactory memory is the most powerful and least understood of our senses. A smell bypasses the thalamus, the brain relay station, and goes directly to the amygdala and hippocampus, the centers of emotion and memory. This is why a scent can return you to a place instantly, without the mediation of language.',
      'The soap you use every morning becomes, over time, a scent memory. The bergamot of Carrara Bergamot, encountered each day for months, stops being just a fragrance and becomes a signal: the start of the day, the transition from sleep to wakefulness, the moment of care.',
      'We think about this when we design the VETA collection. The scents are not chosen for immediate impact, for the wow of the first smell in the store. They are chosen for durability, for the way they work at 7am when you are half awake, for their capacity to become background music rather than performance.',
      'The best soap scent is the one you stop noticing after three months. Not because it has faded, but because it has become part of your ritual so completely that it is simply there, like the weight of the bar in your hand, or the coolness of the water.',
      'This is what we mean by daily ritual. Not ceremony. Not occasion. The quiet repetition that makes a scent into a memory.',
    ],
  },
  {
    slug: 'hotel-boutique',
    title: 'VETA in Hospitality',
    category: 'Spaces',
    categorySlug: 'spaces',
    excerpt: 'How boutique hotels are replacing generic amenities with objects guests actually want to take home.',
    date: 'March 2026',
    image: '/images/lifestyle/marble-stone.jpg',
    accent: '#B8C4C1',
    featured: false,
    content: [
      'The boutique hotel bathroom has become a design statement. The era of generic amenities, the miniature shampoo, the indistinguishable bar soap, the single-use plastic, is ending, driven by both environmental pressure and a guest expectation that has simply grown more sophisticated.',
      'Boutique hotels were the first to notice: guests remember the bathroom. Not just for its size or its fixtures, but for the objects on the counter. A beautiful soap bar, a real glass, a plant. The small things that signal someone thought about this room.',
      'VETA supplies hospitality formats, smaller bars, branded versions, bespoke scent collaborations, to a growing number of independent hotels and wellness spaces. The format works for hospitality because solid soap is clean, low-waste, and lasts: a 40-gram hotel bar has a longer useful life than three plastic bottles of liquid soap.',
      'The best hospitality operators tell us the same thing: guests ask about the soap. They photograph it. They try to buy it at checkout. This is the most honest form of marketing, the object that earns its place not through packaging promises but through daily encounter.',
      'We believe the future of hospitality amenities is objects, not products. Things that earn a second look. Things that guests remember. Things worth taking home.',
    ],
  },
  {
    slug: 'formula-honest',
    title: 'An Honest Formula',
    category: 'Formula',
    categorySlug: 'formula',
    excerpt: "What's actually in a VETA bar, and why we think transparency matters more than mysticism in natural cosmetics.",
    date: 'February 2026',
    image: '/images/lifestyle/gift-of-soap.jpg',
    accent: '#EFE7DA',
    featured: false,
    content: [
      'Every VETA bar begins with the same base: sodium palmate, sodium cocoate, glycerin. Saponified palm and coconut oils, plant-derived glycerin. These are not exotic ingredients. They are the building blocks of soap that has worked for centuries.',
      'We add shea butter for skin conditioning. Kaolin clay for a gentle mineral quality and mild lather control. Mineral pigments for color, iron oxides, chromium oxide, titanium dioxide, the same pigments used in cosmetics for decades, safe and stable.',
      'The fragrance is where each bar becomes itself. We use a combination of essential oils and skin-safe fragrance compounds. The bergamot in Carrara Bergamot is natural bergamot essential oil. The amber in Emperador is a fragrance compound, there is no essential oil of amber, only reconstructions, and we believe in being honest about that.',
      'We do not use parabens, sulfates, or synthetic preservatives in our solid bars. We do not need to. The low water content of solid soap is itself a preservative. The formula is stable without the additives that liquid products require.',
      'We publish the full INCI list for every bar. Not because we are required to, EU cosmetics regulation requires ingredient declaration, but not this level of explanation, but because we think transparency is more interesting than mysticism. You deserve to know what you are putting on your skin every morning.',
    ],
  },
]

export function getJournalArticleBySlug(slug: string): JournalArticle | undefined {
  return journalArticles.find((article) => article.slug === slug)
}

export function getJournalCategoryBySlug(slug: string): JournalCategory | undefined {
  return journalCategories.find((category) => category.id === slug)
}

export function getJournalArticlesByCategory(categorySlug: string, includeFeatured = true): JournalArticle[] {
  return journalArticles.filter((article) => {
    if (!includeFeatured && article.featured) return false
    return article.categorySlug === categorySlug
  })
}
