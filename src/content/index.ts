/** Point d'entrée unique du contenu : les pages n'importent que d'ici. */
export { profil } from './profil'
export { realisations } from './realisations'
export { projets, projetParSlug, projetSuivant, visuelsDe } from './projets'
export type { Projet, Decision, Pile, Visuel } from './projets'
export { apropos } from './apropos'
export { competences, techniques, humaines } from './competences'
export { parcours, premiereAnnee } from './parcours'
export type * from './types'
