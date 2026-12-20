import type { Realisation } from './types'

/**
 * Les projets, du plus récent au plus ancien.
 *
 * Trois champs comptent plus que les autres : « descriptifCourt » dit à quoi
 * sert le projet en une phrase, « resultats » apporte la preuve chiffrée, et
 * « captures » montre l'interface. Un projet sans capture passe en liste et
 * non en bloc : la mise en avant suppose qu'il y ait quelque chose à voir.
 */
export const realisations: Realisation[] = [
  {
    slug: 'billetterie-culture-afro',
    titre: 'Une billetterie en ligne dédiée à la culture afro',
    descriptifCourt:
      'Plateforme de vente de billets pour les événements afro en Europe et en Afrique : recherche par genre musical, géolocalisation, favoris.',
    periode: '2025 — aujourd’hui',
    technologies: ['Go', 'React', 'TypeScript', 'GitHub Actions', 'Nginx'],
    enAvant: true,
  },
  {
    slug: 'transport-voix-ia',
    titre: 'Une application de transport augmentée par la voix et l’IA',
    descriptifCourt:
      'Application iOS de trajets en Île-de-France : recherche vocale, assistant IA sur l’état du trafic et signalements communautaires.',
    periode: '2024 — aujourd’hui',
    technologies: ['iOS', 'Swift', 'Recherche vocale', 'LLM', 'Temps réel'],
    enAvant: true,
  },
  {
    slug: 'cartes-cadeaux',
    titre: 'Un outil de gestion de cartes cadeaux pour commerçants',
    descriptifCourt:
      'Application web de création, distribution et suivi de cartes cadeaux, destinée aux commerçants et aux réseaux de points de vente.',
    periode: '2025',
    technologies: ['Go', 'React', 'GitHub Actions', 'Nginx'],
    enAvant: true,
  },
  {
    slug: 'commerces-proximite',
    titre: 'Une application de mise en relation avec les commerces de proximité',
    descriptifCourt:
      'Application mobile iOS et Android reliant particuliers, commerces et indépendants, avec carte interactive et messagerie chiffrée.',
    periode: '2025',
    technologies: ['iOS', 'Android', 'Cartographie', 'Chiffrement de bout en bout'],
  },
  {
    slug: 'poste-travail-independants',
    titre: 'Un poste de travail mobile pour indépendants',
    descriptifCourt:
      'Application multiplateforme réunissant gestion de tâches, numérisation de documents par OCR, facturation et mise en réseau professionnel.',
    periode: '2024',
    technologies: ['Flutter', 'Dart', 'Firebase', 'OCR', 'Achats intégrés'],
  },
  {
    slug: 'bibliotheque-tests',
    titre: 'Une bibliothèque d’automatisation de tests pensée pour durer',
    descriptifCourt:
      'Une bibliothèque Python bâtie sur Selenium qui supprime les tests instables par l’attente automatique et des assertions résilientes.',
    technologies: ['Python', 'Selenium', 'Page Object Model', 'CLI', 'CI/CD'],
  },
  {
    slug: 'plateforme-formation',
    titre: 'Une plateforme de formation en ligne',
    descriptifCourt:
      'Plateforme web de formation : parcours pédagogiques, suivi des apprenants et gestion des contenus.',
    periode: '2023',
    technologies: [],
  },
  {
    slug: 'tests-titres-transport',
    titre: 'L’automatisation des tests d’une chaîne de vente de titres de transport',
    descriptifCourt:
      'Conception et industrialisation de tests automatisés sur les parcours d’achat de titres de transport, en environnement de billettique multi-réseaux.',
    periode: '2015 — 2019',
    technologies: ['Postman', 'JavaScript', 'API REST', 'Swagger / OpenAPI', 'Billettique'],
  },
]
