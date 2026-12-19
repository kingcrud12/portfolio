/** Un projet mis en avant dans la liste des travaux récents. */
export type Projet = {
  nom: string
  /** Ce que le projet est, en une ligne. */
  sujet: string
  /** Rôle tenu, dans le vocabulaire du métier. */
  role: string
  annee: string
  /** Visuel affiché au survol, dans /public. */
  image: string
  /** Proportion du visuel, pour réserver la place sans à-coup. */
  format: 'paysage' | 'portrait'
}

/**
 * Les quatre projets mis en avant, du plus récent au plus ancien.
 *
 * Quatre, pas davantage : une liste qui défile perd son effet, et le lecteur
 * retient mieux quatre noms que huit. Les autres projets vivront dans une
 * page dédiée.
 */
export const projets: Projet[] = [
  {
    nom: 'TickEazy',
    sujet: 'Billetterie en ligne dédiée à la culture afro',
    role: 'Conception & développement',
    annee: '2026',
    image: '/images/tickeazy.jpg',
    format: 'paysage',
  },
  {
    nom: 'Root Academy',
    sujet: 'Plateforme de formation et de suivi des apprenants',
    role: 'Conception & développement',
    annee: '2025',
    image: '/images/root_academy.jpg',
    format: 'paysage',
  },
  {
    nom: 'Flyxy',
    sujet: 'Transport francilien augmenté par la voix et l’IA',
    role: 'iOS & intelligence artificielle',
    annee: '2024',
    image: '/images/flyxy-carte.png',
    format: 'portrait',
  },
  {
    nom: 'Malea',
    sujet: 'Découverte des commerces et professionnels de proximité',
    role: 'Mobile & web',
    annee: '2025',
    image: '/images/malea.jpg',
    format: 'paysage',
  },
]
