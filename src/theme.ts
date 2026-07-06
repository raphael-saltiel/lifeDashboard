// Cadence — warm, organic palette shared across the app.

export const colors = {
  bg: '#F6EFE4', // page background (soft cream)
  ink: '#3E332A', // primary text / dark accents
  dim: '#8C7B69', // secondary text
  faint: '#A8977F', // tertiary / muted labels
  card: '#FFFCF6', // raised card surface
  cardSoft: '#FBF6EC', // inset rows inside cards
  sand: '#F0E6D3', // track / hover fill
  cream: '#EFE3CE', // warm block surface
  crust: '#D8C9AE', // unchecked circle border
  onDark: '#F6EFE4', // text on the dark ink surface
} as const

export const cardShadow = '0 2px 14px rgba(93,72,49,0.08)'

// Event / discipline tags used across agenda + sport.
export type TagKey = 'nage' | 'velo' | 'course' | 'pro' | 'habit'

export const tags: Record<TagKey, { label: string; c: string; bg: string }> = {
  nage: { label: 'Nage', c: '#4E948B', bg: '#DCEAE4' },
  velo: { label: 'Vélo', c: '#C08A2E', bg: '#F3E4C4' },
  course: { label: 'Course', c: '#BA5F41', bg: '#F2DCD0' },
  pro: { label: 'Pro', c: '#826752', bg: '#ECE2D4' },
  habit: { label: 'Habitude', c: '#71875F', bg: '#E4EAD6' },
}

// Project status chips.
export type StatusKey = 'cours' | 'bloque' | 'fini'

export const statuses: Record<StatusKey, { label: string; c: string; bg: string }> = {
  cours: { label: 'En cours', c: '#4E948B', bg: '#DCEAE4' },
  bloque: { label: 'Bloqué', c: '#BA5F41', bg: '#F2DCD0' },
  fini: { label: 'Terminé', c: '#71875F', bg: '#E4EAD6' },
}
