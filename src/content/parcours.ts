import type { Experience } from './types'

/**
 * Parcours, du plus récent au plus ancien.
 *
 * « intitule » est le poste ou le diplôme, « lieu » l'entreprise ou l'école.
 * Les deux premières lignes portent encore un intitulé à préciser : ce sont
 * les seuls champs que je n'ai pas pu reprendre tels quels.
 */
export const parcours: Experience[] = [
  {
    type: 'entreprise',
    intitule: 'Ingénieur logiciel',
    lieu: 'OMEA ID — groupe Paragon ID',
    debut: '2024-03',
  },
  {
    type: 'formation',
    intitule: 'Mastère Expert en ingénierie du logiciel',
    lieu: 'iSCOD',
    debut: '2025-01',
    fin: '2027-03',
  },
  {
    type: 'formation',
    intitule: 'Cycle informatique en alternance',
    lieu: 'ETNA',
    debut: '2024-03',
    fin: '2025-01',
  },
  {
    type: 'entreprise',
    intitule: 'Ingénieur de test',
    lieu: 'Ozitem',
    debut: '2022-09',
    fin: '2024-02',
  },
  {
    type: 'formation',
    intitule: 'Développeur d’application Python',
    lieu: 'OpenClassrooms',
    debut: '2021-09',
    fin: '2022-08',
  },
]

/** Année de la plus ancienne ligne du parcours : sert au « depuis » de l'accueil. */
export const premiereAnnee = Math.min(
  ...parcours.map((e) => Number(e.debut.slice(0, 4))),
)
