export interface Product {
  id: string
  slug: string
  name: string
  marble: string
  marbleColor: string
  scentFamily: string
  scentNotes: string[]
  feeling: string
  description: string
  longDescription: string
  price: number
  accentColor: string
  images: string[]
  ingredients: string[]
  bestSeller?: boolean
  isNew?: boolean
  inStock: boolean
}

export interface GiftSet {
  id: string
  slug: string
  name: string
  tagline: string
  products: string[]
  price: number
  image: string
  images: string[]
  description: string
  occasion: string[]
}

export interface ScentFamily {
  id: string
  name: string
  description: string
  mood: string
  icon: string
  products: string[]
  notes: string[]
  color: string
}

export interface Ingredient {
  id: string
  name: string
  origin: string
  benefit: string
  description: string
  icon: string
  products: string[]
}
