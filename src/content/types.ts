/**
 * Types du contenu.
 *
 * Le contenu vit dans l'application, en TypeScript : pas de CMS, pas d'appel
 * réseau, pas de clé d'API. Modifier le portfolio, c'est modifier un fichier
 * de ce dossier et redéployer — et le compilateur refuse la publication si
 * un champ obligatoire manque.
 */

export type Domaine = 'technique' | 'humaine'

/** Un profil public : n'est affiché que si l'adresse est renseignée. */
export type Reseau = {
  nom: string
  url: string
}

export type Profil = {
  prenom: string
  nom: string
  titre: string
  accroche: string
  email: string
  telephone?: string
  ville?: string
  /** Profils publics, dans l'ordre d'affichage. */
  reseaux?: Reseau[]
  /** Chemin dans /public, par exemple « /images/portrait.jpg ». */
  portrait?: string
}

/** Une capture d'écran de projet, avec le support sur lequel elle a été prise. */
export type Capture = {
  src: string
  alt: string
  support: 'navigateur' | 'telephone'
}

export type Realisation = {
  slug: string
  titre: string
  descriptifCourt: string
  periode?: string
  technologies: string[]
  /** Un ou deux résultats mesurables : c'est la preuve, pas l'intention. */
  resultats?: string[]
  captures?: Capture[]
  /** Mise en avant sur la page d'accueil. */
  enAvant?: boolean
  lien?: { libelle: string; url: string }
}

export type Competence = {
  slug: string
  titre: string
  domaine: Domaine
  /** De 0 à 100 : sert au classement et à la barre de niveau. */
  niveau: number
  resume: string
}

export type TypeExperience = 'entreprise' | 'formation'

export type Experience = {
  type: TypeExperience
  intitule: string
  lieu: string
  /** Format AAAA-MM. */
  debut: string
  /** Absent si en cours. */
  fin?: string
}
