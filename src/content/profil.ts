import type { Profil } from './types'

/**
 * Identité et coordonnées. C'est le seul endroit où elles sont écrites ;
 * l'en-tête, le pied de page et les métadonnées les lisent ici.
 */
export const profil: Profil = {
  prenom: 'Yann',
  nom: 'Dipita',
  titre: 'Ingénieur logiciel',
  accroche:
    'Je conçois et livre des applications web et mobiles de bout en bout, de la modélisation des données jusqu’à la mise en production.',
  email: 'dipitay@gmail.com',
  telephone: '07 44 57 68 54',
  ville: 'Paris',
  // Renseignez l'adresse complète de chaque profil ; ceux dont l'adresse
  // reste vide ne sont pas affichés dans le pied de page.
  reseaux: [
    { nom: 'LinkedIn', url: '' },
    { nom: 'GitHub', url: '' },
    { nom: 'Instagram', url: '' },
  ],
  // portrait: '/images/portrait.jpg',
}
