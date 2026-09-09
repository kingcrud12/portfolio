import { groq } from 'next-sanity'

const lienRealisation = `{ titre, "slug": slug.current }`
const lienCompetence = `{ titre, "slug": slug.current, domaine }`

export const profilQuery = groq`*[_type == "profil"][0]{
  prenom, nom, titre, accroche, email, telephone, ville, linkedin, github,
  photo, "photoUrl": photo.asset->url
}`

export const presentationQuery = groq`*[_type == "presentation"][0]{
  titre, chapeau, valeurs, projet, qualites, interets
}`

export const competencesQuery = groq`*[_type == "competence"] | order(ordre asc, titre asc){
  titre, "slug": slug.current, domaine, niveau, ordre, resume
}`

export const competenceQuery = groq`*[_type == "competence" && slug.current == $slug][0]{
  titre, "slug": slug.current, domaine, niveau, resume,
  definition,
  anecdotes[]{
    titre, recit, resultat, valeurAjoutee,
    "realisation": realisation->${lienRealisation}
  },
  niveauMaitrise, placeDansProfil, vitesseAcquisition, recul, objectif, formations,
  "realisations": *[_type == "realisation" && references(^._id)] | order(ordre asc)${lienRealisation}
}`

export const competencesSlugsQuery = groq`*[_type == "competence" && defined(slug.current)][].slug.current`

export const realisationsQuery = groq`*[_type == "realisation"] | order(ordre asc, titre asc){
  titre, "slug": slug.current, descriptifCourt, periode, technologies,
  image, "imageUrl": image.asset->url,
  "competences": competences[]->${lienCompetence}
}`

export const realisationQuery = groq`*[_type == "realisation" && slug.current == $slug][0]{
  titre, "slug": slug.current, descriptifCourt, periode, technologies,
  image, "imageUrl": image.asset->url,
  presentation, objectifs, etapes, acteurs, resultats, lendemains, regardCritique,
  "competences": competences[]->${lienCompetence}
}`

export const realisationsSlugsQuery = groq`*[_type == "realisation" && defined(slug.current)][].slug.current`

export const experiencesQuery = groq`*[_type == "experience"] | order(dateDebut desc){
  type, "slug": slug.current, dateDebut, dateFin, intitule, lieu, siteWeb,
  logo, "logoUrl": logo.asset->url,
  responsabilite, statut, detail,
  "realisations": realisations[]->${lienRealisation},
  "competences": competences[]->${lienCompetence}
}`
