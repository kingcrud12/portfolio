import type {
  Competence,
  Experience,
  Presentation,
  Profil,
  Realisation,
} from '@/sanity/types'

/**
 * Contenu de secours : utilisé tant que le projet Sanity n'est pas configuré.
 * ⚠️ Ce contenu est un GABARIT. Chaque texte marqué [À COMPLÉTER] doit être
 * réécrit avec vos propres mots, dans Sanity Studio (/studio) ou ici.
 */

// Compteur déterministe : des clés stables évitent les erreurs d'hydratation React.
let blocCount = 0
const p = (text: string) => {
  const key = `bloc-${(blocCount += 1)}`
  return [
    {
      _type: 'block',
      _key: key,
      style: 'normal',
      markDefs: [],
      children: [{ _type: 'span', _key: `${key}-span`, text, marks: [] }],
    },
  ]
}

export const profilFallback: Profil = {
  prenom: 'Prénom',
  nom: 'Nom',
  titre: 'Expert en ingénierie logicielle',
  accroche:
    'Concevoir des systèmes qui durent, en gardant l’humain et la sobriété technique au centre des décisions.',
  email: 'prenom.nom@example.com',
  ville: 'France',
  linkedin: 'https://www.linkedin.com/',
  github: 'https://github.com/',
}

export const presentationFallback: Presentation = {
  titre: 'Ingénieur logiciel, entre exigence technique et responsabilité',
  chapeau:
    'La qualité d’un système se juge moins à son élégance qu’à ce qu’il permet aux gens de faire, et à ce qu’il coûte à maintenir sur dix ans.',
  valeurs: p(
    '[À COMPLÉTER — Mes valeurs] Développez ici votre vision de l’expert en ingénierie humain, conscient et responsable : votre rapport à la qualité, à l’impact environnemental du numérique, à l’accessibilité, à l’éthique des données, à la transmission. Appuyez chaque valeur sur une décision concrète que vous avez prise.',
  ),
  projet: p(
    '[À COMPLÉTER — Mon projet professionnel et personnel] Où souhaitez-vous être dans trois à cinq ans, dans quel type de structure, sur quel type de problèmes ? Reliez ce projet à ce que vous faites déjà aujourd’hui.',
  ),
  qualites: p(
    '[À COMPLÉTER — Mes principales qualités humaines] Trois à quatre qualités, chacune illustrée par une situation vécue. Une qualité affirmée sans preuve ne convainc pas.',
  ),
  interets: p(
    '[À COMPLÉTER — Mes centres d’intérêt] Ce qui vous occupe en dehors du travail, et ce que cela dit de votre manière de penser et de travailler.',
  ),
}

/** 6 compétences techniques + 5 humaines = 11 (la grille en demande 10 au minimum). */
export const competencesFallback: Competence[] = [
  {
    titre: 'Architecture logicielle',
    slug: 'architecture-logicielle',
    domaine: 'technique',
    niveau: 85,
    ordre: 1,
    resume:
      'Structurer un système pour qu’il reste modifiable quand les besoins changent.',
  },
  {
    titre: 'Développement full-stack',
    slug: 'developpement-full-stack',
    domaine: 'technique',
    niveau: 90,
    ordre: 2,
    resume:
      'Concevoir et livrer une application de bout en bout, de la base de données à l’interface.',
  },
  {
    titre: 'Qualité logicielle et tests',
    slug: 'qualite-logicielle-et-tests',
    domaine: 'technique',
    niveau: 78,
    ordre: 3,
    resume:
      'Rendre les régressions visibles avant les utilisateurs, par des tests choisis pour leur rendement.',
  },
  {
    titre: 'DevOps et industrialisation',
    slug: 'devops-et-industrialisation',
    domaine: 'technique',
    niveau: 70,
    ordre: 4,
    resume:
      'Automatiser le chemin qui va du commit à la production, pour livrer souvent et sans peur.',
  },
  {
    titre: 'Sécurité applicative',
    slug: 'securite-applicative',
    domaine: 'technique',
    niveau: 62,
    ordre: 5,
    resume:
      'Intégrer la menace dès la conception plutôt que la corriger après l’audit.',
  },
  {
    titre: 'Conception de bases de données',
    slug: 'conception-de-bases-de-donnees',
    domaine: 'technique',
    niveau: 75,
    ordre: 6,
    resume:
      'Modéliser des données cohérentes et interrogeables à l’échelle réelle du produit.',
  },
  {
    titre: 'Communication professionnelle',
    slug: 'communication-professionnelle',
    domaine: 'humaine',
    niveau: 82,
    ordre: 7,
    resume:
      'Rendre une décision technique compréhensible par ceux qui la financent ou la subissent.',
  },
  {
    titre: 'Travail en équipe',
    slug: 'travail-en-equipe',
    domaine: 'humaine',
    niveau: 88,
    ordre: 8,
    resume:
      'Faire avancer un collectif sans confondre consensus mou et décision partagée.',
  },
  {
    titre: 'Gestion de projet',
    slug: 'gestion-de-projet',
    domaine: 'humaine',
    niveau: 72,
    ordre: 9,
    resume:
      'Tenir un engagement de délai en arbitrant explicitement le périmètre.',
  },
  {
    titre: 'Adaptabilité et apprentissage',
    slug: 'adaptabilite-et-apprentissage',
    domaine: 'humaine',
    niveau: 92,
    ordre: 10,
    resume:
      'Devenir opérationnel vite sur une technologie inconnue, sans en rester à la surface.',
  },
  {
    titre: 'Esprit critique et résolution de problèmes',
    slug: 'esprit-critique-et-resolution-de-problemes',
    domaine: 'humaine',
    niveau: 80,
    ordre: 11,
    resume:
      'Remonter d’un symptôme à sa cause réelle au lieu de traiter ce qui se voit.',
  },
]

/** Détail des articles de compétence (gabarits à réécrire). */
export const competenceDetailFallback = (): Partial<Competence> => ({
  definition: p(
    '[À COMPLÉTER — Ma définition] Définissez cette compétence, situez-la dans un contexte professionnel précis et rapportez-la à une actualité du secteur (réglementation, évolution technologique, incident marquant). La grille attend explicitement ce lien avec une actualité.',
  ),
  anecdotes: [
    {
      titre: '[À COMPLÉTER] Titre de la situation vécue',
      recit: p(
        '[À COMPLÉTER — Le récit] Décrivez la situation, le problème rencontré et ce que VOUS avez fait concrètement. Le correcteur doit pouvoir vérifier que cette compétence a réellement été mise en œuvre ici.',
      ),
      resultat:
        '[À COMPLÉTER — Le résultat] Énoncez le résultat obtenu, si possible chiffré (délai tenu, incidents évités, temps gagné, utilisateurs servis).',
      valeurAjoutee:
        '[À COMPLÉTER — Ma valeur ajoutée] Expliquez en quoi le problème a été résolu grâce à votre intervention, et pas simplement grâce à l’équipe ou au contexte.',
      realisation: null,
    },
  ],
  niveauMaitrise:
    '[À COMPLÉTER] Situez honnêtement votre niveau : notions, autonome, avancé, référent. Une autocritique lucide est mieux notée qu’une autoévaluation flatteuse.',
  placeDansProfil:
    '[À COMPLÉTER] Quelle importance et quelle priorité cette compétence occupe-t-elle dans votre profil d’expert en ingénierie ou dans votre métier actuel ?',
  vitesseAcquisition:
    '[À COMPLÉTER, si remarquable] Si vous avez acquis cette compétence particulièrement vite, dites dans quelles conditions. Sinon, supprimez ce paragraphe.',
  recul:
    '[À COMPLÉTER — Mon recul] Quels conseils donneriez-vous à vous-même il y a deux ans, ou à quelqu’un qui débute sur cette compétence ?',
  objectif:
    '[À COMPLÉTER — Mon évolution] Quel niveau visez-vous à moyen terme, et pourquoi ce niveau sert-il votre projet professionnel ?',
  formations: p(
    '[À COMPLÉTER] Formations, certifications ou autoformations en cours ou à venir sur cette compétence, avec une échéance.',
  ),
})

export const realisationsFallback: Realisation[] = [
  {
    titre: 'Plateforme de réservation multi-transporteurs',
    slug: 'plateforme-de-reservation',
    descriptifCourt:
      'Refonte d’un tunnel d’achat en ligne pour un réseau de transport public, de la sélection du titre au paiement sécurisé.',
    periode: '2024 — 2025',
    technologies: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
    ordre: 1,
  },
  {
    titre: 'Industrialisation d’une chaîne de livraison continue',
    slug: 'chaine-de-livraison-continue',
    descriptifCourt:
      'Mise en place d’un pipeline automatisé réduisant le délai entre un commit et sa mise en production.',
    periode: '2024',
    technologies: ['Docker', 'GitHub Actions', 'Terraform'],
    ordre: 2,
  },
  {
    titre: 'Refonte du modèle de données d’un back-office',
    slug: 'refonte-modele-de-donnees',
    descriptifCourt:
      'Reprise d’un schéma relationnel devenu incohérent, migration sans interruption de service.',
    periode: '2023 — 2024',
    technologies: ['PostgreSQL', 'Prisma', 'SQL'],
    ordre: 3,
  },
  {
    titre: 'Application mobile de suivi terrain',
    slug: 'application-mobile-suivi-terrain',
    descriptifCourt:
      'Outil de saisie hors-ligne pour des équipes en déplacement, synchronisé dès le retour du réseau.',
    periode: '2023',
    technologies: ['React Native', 'SQLite', 'REST'],
    ordre: 4,
  },
  {
    titre: 'Audit et remédiation de sécurité applicative',
    slug: 'audit-securite-applicative',
    descriptifCourt:
      'Identification et correction de vulnérabilités sur une application exposée au public.',
    periode: '2022 — 2023',
    technologies: ['OWASP', 'Burp Suite', 'CI/CD'],
    ordre: 5,
  },
]

/**
 * Rattachement compétences <-> réalisations pour la navigation circulaire.
 * Clé = slug de la réalisation, valeurs = slugs des compétences mobilisées.
 */
export const liensFallback: Record<string, string[]> = {
  'plateforme-de-reservation': [
    'developpement-full-stack',
    'architecture-logicielle',
    'travail-en-equipe',
    'communication-professionnelle',
  ],
  'chaine-de-livraison-continue': [
    'devops-et-industrialisation',
    'qualite-logicielle-et-tests',
    'esprit-critique-et-resolution-de-problemes',
  ],
  'refonte-modele-de-donnees': [
    'conception-de-bases-de-donnees',
    'architecture-logicielle',
    'gestion-de-projet',
  ],
  'application-mobile-suivi-terrain': [
    'developpement-full-stack',
    'adaptabilite-et-apprentissage',
    'gestion-de-projet',
  ],
  'audit-securite-applicative': [
    'securite-applicative',
    'qualite-logicielle-et-tests',
    'esprit-critique-et-resolution-de-problemes',
  ],
}

/** Compétences rattachées à une réalisation donnée. */
export const competencesDeRealisation = (slugRealisation: string) =>
  (liensFallback[slugRealisation] ?? [])
    .map((s) => competencesFallback.find((c) => c.slug === s))
    .filter((c): c is Competence => Boolean(c))
    .map(({ titre, slug, domaine }) => ({ titre, slug, domaine }))

/** Réalisations rattachées à une compétence donnée (relation inverse). */
export const realisationsDeCompetence = (slugCompetence: string) =>
  Object.entries(liensFallback)
    .filter(([, comps]) => comps.includes(slugCompetence))
    .map(([slugRealisation]) =>
      realisationsFallback.find((r) => r.slug === slugRealisation),
    )
    .filter((r): r is Realisation => Boolean(r))
    .map(({ titre, slug }) => ({ titre, slug }))

export const realisationDetailFallback = (): Partial<Realisation> => ({
  presentation: p(
    '[À COMPLÉTER — 1. Présentation] Présentez et définissez le projet : de quoi s’agit-il, pour qui, à quelle échelle ?',
  ),
  objectifs: p(
    '[À COMPLÉTER — 2. Objectifs, contexte, enjeu et risques] Quel était l’objectif visé, dans quel contexte, avec quel enjeu pour l’organisation et quels risques identifiés ?',
  ),
  etapes: p(
    '[À COMPLÉTER — 3. Les étapes, ce que j’ai fait] Déroulez les grandes phases et distinguez clairement votre contribution personnelle de celle de l’équipe.',
  ),
  acteurs: p(
    '[À COMPLÉTER — 4. Les acteurs et les interactions] Qui était impliqué (métier, direction, prestataires, utilisateurs) et comment avez-vous interagi avec eux ?',
  ),
  resultats: p(
    '[À COMPLÉTER — 5. Les résultats] Ce que le projet a produit, pour vous et pour l’entreprise. Chiffrez dès que possible.',
  ),
  lendemains: p(
    '[À COMPLÉTER — 6. Les lendemains du projet] Ce qui s’est passé juste après, à distance, et où en est le projet aujourd’hui.',
  ),
  regardCritique: p(
    '[À COMPLÉTER — 7. Mon regard critique] Ce que vous referiez autrement, les limites de la solution, ce que l’expérience vous a appris.',
  ),
})

export const experiencesFallback: Experience[] = [
  {
    type: 'entreprise',
    slug: 'poste-actuel',
    dateDebut: '2024-09-01',
    intitule: '[À COMPLÉTER] Poste occupé',
    lieu: '[À COMPLÉTER] Nom de la société',
    responsabilite: '[À COMPLÉTER] Responsabilité',
    statut: 'alternant',
    detail: p(
      '[À COMPLÉTER] Détail des missions, votre positionnement dans l’entreprise et votre vision de celle-ci.',
    ),
  },
  {
    type: 'formation',
    slug: 'formation-expert-ingenierie',
    dateDebut: '2024-09-01',
    intitule: 'Expert en ingénierie du logiciel',
    lieu: '[À COMPLÉTER] Établissement',
    siteWeb: 'https://example.com',
    detail: p(
      '[À COMPLÉTER] Présentation de l’établissement et votre vision de la pédagogie pratiquée.',
    ),
  },
  {
    type: 'certification',
    slug: 'certification-exemple',
    dateDebut: '2023-06-01',
    intitule: '[À COMPLÉTER] Intitulé de la certification',
    lieu: '[À COMPLÉTER] Organisme',
  },
]
