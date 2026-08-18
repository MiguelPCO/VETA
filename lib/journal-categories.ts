export interface JournalCategory {
  id: string
  name: string
  description: string
}

export const journalCategories: JournalCategory[] = [
  {
    id: 'ritual',
    name: 'Ritual',
    description: 'Daily practices, sensory memory and the small moments that make care visible.',
  },
  {
    id: 'craft',
    name: 'Craft',
    description: 'Notes on marble, veining, materials and the making of each VETA bar.',
  },
  {
    id: 'gifting',
    name: 'Gifting',
    description: 'Considered sets, occasions and ways to choose a soap that feels personal.',
  },
  {
    id: 'spaces',
    name: 'Spaces',
    description: 'Bathrooms, hospitality and the objects that make a room feel resolved.',
  },
  {
    id: 'formula',
    name: 'Formula',
    description: 'Ingredient transparency, solid soap basics and the chemistry behind the bar.',
  },
]
