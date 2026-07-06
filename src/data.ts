import type { StatusKey, TagKey } from './theme'

// ---- Navigation icons (24x24 stroke paths) ----
export const icons = {
  agenda:
    'M8 3v3M16 3v3M4 8.5h16M6 4.5h12a2 2 0 0 1 2 2V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2z',
  sport: 'M22 12h-4l-3 8L9 4l-3 8H2',
  hab: 'M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20zM8.5 12.5l2.5 2.5 5-6',
  sante:
    'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z',
  fin: 'M17 7H5a2 2 0 0 1 0-4h11v4M4 7v12a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2M16 14h.01',
  pro: 'M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  notes: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z',
  plus: 'M5 12h.01M12 12h.01M19 12h.01',
} as const

// ---- Tabs ----
export type Tab =
  | 'agenda'
  | 'sport'
  | 'habitudes'
  | 'sante'
  | 'finances'
  | 'projets'
  | 'notes'
  | 'plus'

export const sideNav: { id: Tab; label: string; d: string }[] = [
  { id: 'agenda', label: 'Agenda', d: icons.agenda },
  { id: 'sport', label: 'Entraînement', d: icons.sport },
  { id: 'habitudes', label: 'Habitudes', d: icons.hab },
  { id: 'sante', label: 'Santé', d: icons.sante },
  { id: 'finances', label: 'Finances', d: icons.fin },
  { id: 'projets', label: 'Projets pro', d: icons.pro },
  { id: 'notes', label: 'Brain dump', d: icons.notes },
]

export const bottomNav: { id: Tab; label: string; d: string }[] = [
  { id: 'agenda', label: 'Agenda', d: icons.agenda },
  { id: 'sport', label: 'Sport', d: icons.sport },
  { id: 'habitudes', label: 'Habitudes', d: icons.hab },
  { id: 'sante', label: 'Santé', d: icons.sante },
  { id: 'plus', label: 'Plus', d: icons.plus },
]

// ---- Calendar events (July 2026) ----
export interface CalEvent {
  d: number
  t: string
  title: string
  sub: string
  ty: TagKey
}

export const events: CalEvent[] = [
  { d: 6, t: '06:45', title: 'Nage technique · 2,4 km', sub: 'Piscine Georges-Vallerey · 1h00', ty: 'nage' },
  { d: 6, t: '10:00', title: 'Cadrage mission Nexterra', sub: 'Visio avec l’équipe audit · 1h00', ty: 'pro' },
  { d: 6, t: '19:30', title: 'Routine du soir', sub: 'Étirements, journal, coucher tôt', ty: 'habit' },
  { d: 7, t: '12:15', title: 'Course : seuil 3×8 min', sub: 'Bois de Vincennes · 45 min', ty: 'course' },
  { d: 7, t: '18:00', title: 'Livrable : cartographie des risques Valmy', sub: 'Relecture finale puis envoi client', ty: 'pro' },
  { d: 8, t: '18:00', title: 'Vélo : endurance Z2', sub: 'Home trainer · 1h30', ty: 'velo' },
  { d: 9, t: '06:45', title: 'Nage : 10×200 m allure', sub: 'Piscine Georges-Vallerey · 1h00', ty: 'nage' },
  { d: 9, t: '14:00', title: 'COPIL Cap Horn Retail', sub: 'Sur site, La Défense · 1h30', ty: 'pro' },
  { d: 10, t: '07:00', title: 'Course : côtes 8×45 s', sub: 'Parc de Saint-Cloud · 1h00', ty: 'course' },
  { d: 11, t: '09:00', title: 'Vélo : sortie longue vallonnée', sub: 'Vallée de Chevreuse · 3h00', ty: 'velo' },
  { d: 12, t: '09:30', title: 'Brick : vélo 1h30 + course 30 min', sub: 'Enchaînement spécifique course', ty: 'course' },
  { d: 17, t: '18:00', title: 'Deadline : audit contrôle interne Nexterra', sub: 'Restitution intermédiaire', ty: 'pro' },
  { d: 24, t: '12:00', title: 'Deadline : process achats Cap Horn', sub: 'Livraison du plan de remédiation', ty: 'pro' },
  { d: 26, t: '08:00', title: 'Triathlon M de Paris', sub: 'Jour de course. Tout est prêt.', ty: 'course' },
]

export const dayLabels = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim']

// July 6 2026 is the reference "today".
export const TODAY = 6

export function formatSelectedDay(dayNum: number): string {
  const names = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi']
  const dow = new Date(2026, 6, dayNum).getDay()
  const name = names[dow]
  return name[0].toUpperCase() + name.slice(1) + ' ' + dayNum + ' juillet'
}

// ---- Sport ----
export const chargeBars: { lab: string; h: number; ty: TagKey }[] = [
  { lab: 'L', h: 1.0, ty: 'nage' },
  { lab: 'M', h: 0.75, ty: 'course' },
  { lab: 'M', h: 1.5, ty: 'velo' },
  { lab: 'J', h: 1.0, ty: 'nage' },
  { lab: 'V', h: 1.0, ty: 'course' },
  { lab: 'S', h: 3.0, ty: 'velo' },
  { lab: 'D', h: 2.0, ty: 'course' },
]

export const split: { label: string; h: string; pct: string; ty: TagKey }[] = [
  { label: 'Natation', h: '2h00', pct: '20%', ty: 'nage' },
  { label: 'Vélo', h: '6h00', pct: '59%', ty: 'velo' },
  { label: 'Course à pied', h: '2h15', pct: '21%', ty: 'course' },
]

// ---- Habitudes ----
export interface HabitDef {
  k: HabitKey
  name: string
  streak: number
}
export type HabitKey = 'med' | 'etir' | 'coucher' | 'lecture' | 'journal'

export const habitDefs: HabitDef[] = [
  { k: 'med', name: 'Méditation 10 min', streak: 18 },
  { k: 'etir', name: 'Étirements du soir', streak: 12 },
  { k: 'coucher', name: 'Coucher avant 23h', streak: 9 },
  { k: 'lecture', name: 'Lecture 20 min', streak: 6 },
  { k: 'journal', name: 'Journal du soir', streak: 3 },
]

export const heatValues = [
  3, 2, 3, 3, 1, 2, 3, 3, 3, 2, 0, 3, 3, 2, 1, 3, 3, 3, 2, 3, 3, 0, 2, 3, 3, 3, 1, 3, 3, 2,
]
export const heatColors = ['#F0E6D3', '#D9E3C8', '#AFC49A', '#71875F']

// ---- Finances ----
export const finCats: { label: string; spent: number; cap: number; c: string }[] = [
  { label: 'Logement', spent: 950, cap: 950, c: '#826752' },
  { label: 'Courses', spent: 210, cap: 450, c: '#B08A3E' },
  { label: 'Restos et cafés', spent: 145, cap: 250, c: '#BA5F41' },
  { label: 'Sport et triathlon', spent: 85, cap: 150, c: '#4E948B' },
  { label: 'Transport', spent: 60, cap: 120, c: '#71875F' },
  { label: 'Loisirs', spent: 30, cap: 180, c: '#C57F76' },
]

// ---- Projets ----
export const projets: {
  title: string
  client: string
  desc: string
  deadline: string
  pct: number
  s: StatusKey
}[] = [
  {
    title: 'Cartographie des risques',
    client: 'Maison Valmy',
    desc: 'Ateliers terminés, synthèse en relecture. Envoi client demain soir.',
    deadline: 'Échéance : 7 juillet',
    pct: 90,
    s: 'cours',
  },
  {
    title: 'Audit contrôle interne',
    client: 'Nexterra',
    desc: 'Phase de tests en cours sur le cycle achats. Restitution intermédiaire le 17.',
    deadline: 'Échéance : 17 juillet',
    pct: 55,
    s: 'cours',
  },
  {
    title: 'Refonte process achats',
    client: 'Cap Horn Retail',
    desc: 'En attente de la validation du sponsor sur le périmètre. Relance faite au COPIL.',
    deadline: 'Échéance : 24 juillet',
    pct: 35,
    s: 'bloque',
  },
  {
    title: 'Diagnostic CSRD',
    client: 'Alba Énergie',
    desc: 'Rapport final livré et présenté. Clôture administrative faite.',
    deadline: 'Livré le 26 juin',
    pct: 100,
    s: 'fini',
  },
]

// ---- Notes ----
export interface Note {
  text: string
  when: string
}

export const initialNotes: Note[] = [
  { text: 'Réserver le créneau piscine de jeudi avant mercredi midi', when: 'Aujourd’hui, 07:42' },
  { text: 'Idée cadeau pour Camille : un cours de céramique à deux', when: 'Hier, 21:18' },
  { text: 'Vérifier la pression des pneus avant la sortie longue de samedi', when: 'Hier, 12:05' },
  { text: 'Demander à Karim son retour client sur la carto Valmy', when: 'Vendredi 4 juillet, 17:36' },
]

// ---- Settings (mirrors the prototype's Tweaks defaults) ----
export interface Settings {
  uniteGlycemie: 'mmol/L' | 'mg/dL'
  dexcomConnecte: boolean
  vueParDefaut: 'semaine' | 'mois'
}

export const defaultSettings: Settings = {
  uniteGlycemie: 'mmol/L',
  dexcomConnecte: false,
  vueParDefaut: 'semaine',
}
