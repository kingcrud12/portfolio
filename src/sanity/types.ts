import type { PortableTextBlock } from '@portabletext/react'

export type SanityImage = {
  asset?: { _ref?: string; url?: string }
  alt?: string
} | null

export type Profil = {
  prenom: string
  nom: string
  titre: string
  photo?: SanityImage
  photoUrl?: string | null
  accroche?: string
  email?: string
  telephone?: string
  ville?: string
  linkedin?: string
  github?: string
}

export type Presentation = {
  titre: string
  chapeau?: string
  valeurs?: PortableTextBlock[]
  projet?: PortableTextBlock[]
  qualites?: PortableTextBlock[]
  interets?: PortableTextBlock[]
}

export type LienRealisation = {
  titre: string
  slug: string
}

export type LienCompetence = {
  titre: string
  slug: string
  domaine: Domaine
}

export type Anecdote = {
  titre: string
  recit?: PortableTextBlock[]
  resultat: string
  valeurAjoutee: string
  realisation?: LienRealisation | null
}

export type Domaine = 'technique' | 'humaine'

export type Competence = {
  titre: string
  slug: string
  domaine: Domaine
  niveau: number
  ordre?: number
  resume: string
  definition?: PortableTextBlock[]
  anecdotes?: Anecdote[]
  niveauMaitrise?: string
  placeDansProfil?: string
  vitesseAcquisition?: string
  recul?: string
  objectif?: string
  formations?: PortableTextBlock[]
  realisations?: LienRealisation[]
}

export type Realisation = {
  titre: string
  slug: string
  descriptifCourt: string
  image?: SanityImage
  imageUrl?: string | null
  periode?: string
  technologies?: string[]
  liens?: { libelle: string; url: string }[]
  ordre?: number
  presentation?: PortableTextBlock[]
  objectifs?: PortableTextBlock[]
  etapes?: PortableTextBlock[]
  acteurs?: PortableTextBlock[]
  resultats?: PortableTextBlock[]
  lendemains?: PortableTextBlock[]
  regardCritique?: PortableTextBlock[]
  competences?: LienCompetence[]
}

export type TypeExperience = 'entreprise' | 'formation' | 'certification'

export type Experience = {
  type: TypeExperience
  slug: string
  dateDebut: string
  dateFin?: string
  intitule: string
  lieu: string
  logo?: SanityImage
  logoUrl?: string | null
  siteWeb?: string
  responsabilite?: string
  statut?: string
  detail?: PortableTextBlock[]
  realisations?: LienRealisation[]
  competences?: LienCompetence[]
}
