/**
 * Les projets, du plus récent au plus ancien.
 *
 * Tout ce qui s'affiche sur la page de détail est ici : la liste d'accueil
 * et la page du projet lisent la même entrée, donc rien ne peut diverger.
 *
 * Ce qui est écrit dans « etat » engage : ce sont les seules phrases de ce
 * fichier qu'un visiteur peut aller vérifier. À relire avant chaque mise en
 * ligne, et à corriger dès qu'un projet change de statut.
 */

export type Decision = {
  titre: string
  corps: string
}

/**
 * Une image de la page de détail. « large » occupe toute la largeur de
 * l'écran, « telephone » se range dans la bande des captures mobiles.
 */
export type Visuel = {
  src: string
  alt: string
  cadre: 'large' | 'telephone'
}

export type Pile = {
  groupe: string
  outils: string[]
}

export type Projet = {
  slug: string
  nom: string
  /** Une ligne, affichée sous le nom dans la liste d'accueil. */
  sujet: string
  role: string
  annee: string
  /** Vignette de la liste d'accueil et du visuel suiveur. */
  image: string
  format: 'paysage' | 'portrait'
  /** Les prestations réellement assurées, deux à cinq lignes. */
  services: string[]
  lieu: string
  /** Visuels de la page de détail, dans l'ordre. L'image de couverture
   *  ouvre la page si rien n'est précisé. */
  visuels?: Visuel[]
  /** Ouverture de la page de détail : le projet en deux phrases. */
  resume: string
  /** Le besoin, avant le code. */
  contexte: string
  /** Ce que j'ai livré, point par point. */
  travail: string[]
  /** Les choix qui méritaient d'être débattus, et leur raison. */
  decisions: Decision[]
  pile: Pile[]
  /** Où en est le projet aujourd'hui. */
  etat: string
  lien?: { libelle: string; url: string }
}

export const projets: Projet[] = [
  {
    slug: 'tickeazy',
    nom: 'TickEazy',
    sujet: 'Billetterie en ligne dédiée à la scène afro',
    role: 'Conception & développement',
    annee: '2026',
    image: '/images/tickeazy.jpg',
    format: 'paysage',
    services: [
      'Conception produit',
      'API et modèle de données',
      'Consoles d’administration',
      'Application de contrôle',
      'Mise en production',
    ],
    lieu: 'Paris, France',
    resume:
      'Une billetterie en ligne pour les concerts, festivals et spectacles de la scène afro, posée sur une plateforme mutualisée où chaque organisateur garde sa propre billettique.',
    contexte:
      'La vitrine publique rassemble la culture afro en un seul endroit — concerts, festivals, spectacles — là où elle est aujourd’hui dispersée entre des pages d’évènements et des liens de paiement. Derrière cette vitrine, le moteur est mutualisé : chaque organisateur, et demain chaque transporteur, y dispose de sa propre billettique, de son catalogue et de ses agents, sans repartir de zéro.',
    travail: [
      'Modélisation des quatre profils de la plateforme — super administrateur, administrateur de compagnie, collaborateur de terrain, voyageur — et des droits qui les séparent.',
      'API en Go découpée en domaine, application et adaptateurs, pour que la règle métier ne dépende ni du framework HTTP ni de la base.',
      'Catalogue de titres couvrant deux modèles de vente : la billetterie récurrente du transport et la billetterie occasionnelle d’un évènement ponctuel.',
      'Billets électroniques à QR code, et application de contrôle qui les valide en conditions réelles.',
      'Deux consoles d’administration distinctes : celle de la plateforme et celle de la compagnie, qui ne montrent jamais les mêmes données.',
    ],
    decisions: [
      {
        titre: 'Le super administrateur a sa propre console',
        corps:
          'Il aurait été plus rapide d’ajouter des écrans à l’interface marchande et de les masquer selon le rôle. C’est exactement ainsi qu’un bouton finit par apparaître chez quelqu’un qui n’y a pas droit. Les deux consoles sont séparées, et la portée des données l’est aussi.',
      },
      {
        titre: 'Une inscription professionnelle reste en attente',
        corps:
          'Créer un compte marchand ne donne pas accès à une billettique : la demande est arbitrée. Sur une plateforme mutualisée, l’ouverture d’un accès est une décision, pas une formalité d’inscription.',
      },
    ],
    pile: [
      { groupe: 'API', outils: ['Go', 'Gin', 'GORM', 'SQLite'] },
      {
        groupe: 'Web',
        outils: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Radix UI'],
      },
      { groupe: 'Terrain', outils: ['Flutter'] },
      { groupe: 'Exploitation', outils: ['VPS', 'Nginx', 'PM2'] },
    ],
    etat:
      'En production, en développement actif : le catalogue, les deux consoles et le contrôle par QR code fonctionnent de bout en bout.',
    lien: { libelle: 'Site en ligne', url: 'https://tickeazy.fr' },
  },
  {
    slug: 'root-academy',
    nom: 'Root Academy',
    sujet: 'Plateforme de formation et de suivi des apprenants',
    role: 'Conception & développement',
    annee: '2025',
    image: '/images/root_academy.jpg',
    format: 'paysage',
    services: [
      'Architecture du serveur',
      'Client web',
      'Client mobile',
      'Environnement de développement',
    ],
    lieu: 'Paris, France',
    resume:
      'Un catalogue de formations au numérique, ses pages de cours détaillées et le serveur qui les sert — en web comme en mobile.',
    contexte:
      'Une plateforme d’apprentissage se juge sur l’écran qui précède l’achat : le programme, les objectifs, le formateur, le prix. Root Academy a été construite autour de cette page-là, puis complétée par le serveur et le client mobile qui l’alimentent.',
    travail: [
      'Serveur Go en architecture hexagonale : le domaine ne connaît ni la base de données ni le transport HTTP.',
      'Client web React et TypeScript en typage strict, du catalogue jusqu’au détail d’un cours.',
      'Pages de cours alimentées par une source de vérité unique, pour qu’un prix ne puisse pas différer d’un écran à l’autre.',
      'Client mobile partageant la même API que le web.',
      'Environnement complet reproductible en une commande, serveur et clients compris.',
    ],
    decisions: [
      {
        titre: 'Hexagonal dès le premier jour',
        corps:
          'Sur un projet de cette taille, le découpage coûte quelques jours au départ. Il les rend dès qu’il faut changer de base, ajouter un client ou tester la règle métier sans lancer de serveur.',
      },
      {
        titre: 'Une seule source pour le contenu des cours',
        corps:
          'Le catalogue et la fiche détaillée lisent la même structure. Un contenu dupliqué, c’est un contenu qui finira par se contredire.',
      },
    ],
    pile: [
      { groupe: 'Serveur', outils: ['Go', 'Architecture hexagonale'] },
      {
        groupe: 'Web',
        outils: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Router'],
      },
      { groupe: 'Mobile', outils: ['Client dédié, même API'] },
      { groupe: 'Exploitation', outils: ['Docker', 'Docker Compose'] },
    ],
    etat: 'Refonte complète livrée : serveur, client web et client mobile.',
  },
  {
    slug: 'flyxy',
    nom: 'Flyxy',
    sujet: 'Horaires de transport francilien en temps réel',
    role: 'Application mobile & backend',
    annee: '2024',
    image: '/images/flyxy-proj.jpg',
    format: 'paysage',
    services: [
      'Application mobile iOS et Android',
      'Backend et intégration de l’API PRIM',
      'Site de présentation',
      'Livraison automatisée',
    ],
    lieu: 'Île-de-France',
    visuels: [
      {
        src: '/images/flyxy-proj.jpg',
        alt: 'Page d’accueil du site Flyxy',
        cadre: 'large',
      },
      {
        src: '/images/flyxy-carte.png',
        alt: 'Carte des prochains départs dans l’application Flyxy',
        cadre: 'telephone',
      },
    ],
    resume:
      'Une application mobile qui donne les prochains départs en Île-de-France — bus, train, métro, RER, tram — et laisse les voyageurs se signaler les incidents entre eux.',
    contexte:
      'Les horaires franciliens sont publics, mais les lire demande de savoir quelle ligne, quel arrêt et quel sens. Flyxy part de la position du voyageur, affiche les départs autour de lui, et ajoute ce qu’aucune donnée officielle ne contient : ce que les autres voyageurs constatent en ce moment même.',
    travail: [
      'Application Flutter publiée sur iOS et Android, à partir d’une seule base de code.',
      'Backend Go dédié, qui interroge l’API PRIM d’Île-de-France Mobilités et absorbe ses lenteurs comme ses pannes.',
      'Carte interactive des arrêts, recherche vocale, favoris, comptes utilisateurs.',
      'Fil d’actualité des incidents : publication, commentaires, réactions.',
      'Authentification par JWT, mots de passe chiffrés avec bcrypt.',
      'Livraison automatisée par GitHub Actions vers un VPS, derrière Nginx et HTTPS.',
    ],
    decisions: [
      {
        titre: 'Un backend entre l’application et l’API publique',
        corps:
          'L’application aurait pu appeler l’API d’Île-de-France Mobilités directement. Une API tierce finit toujours par ralentir, changer de format ou tomber : le serveur intermédiaire encaisse ces aléas, et l’application n’a jamais à les connaître.',
      },
      {
        titre: 'Le fil social est modéré par construction',
        corps:
          'Un fil d’incidents ouvert devient un déversoir. Les publications sont rattachées à un compte et à une ligne, ce qui limite le hors-sujet sans avoir à arbitrer chaque message.',
      },
    ],
    pile: [
      { groupe: 'Mobile', outils: ['Flutter', 'Provider', 'GoRouter'] },
      { groupe: 'Backend', outils: ['Go', 'Gin', 'GORM', 'SQLite', 'JWT'] },
      { groupe: 'Données', outils: ['API PRIM — Île-de-France Mobilités'] },
      {
        groupe: 'Livraison',
        outils: ['GitHub Actions', 'VPS', 'Nginx', 'Certbot', 'PM2'],
      },
    ],
    etat: 'Publiée sur iOS et Android, backend en production.',
  },
  {
    slug: 'malea',
    nom: 'Malea',
    sujet: 'Découverte des commerces et professionnels de proximité',
    role: 'Mobile & web',
    annee: '2025',
    image: '/images/malea.jpg',
    format: 'paysage',
    services: [
      'Application mobile iOS et Android',
      'Messagerie chiffrée',
      'Intégration cartographique',
      'Site et documents légaux',
    ],
    lieu: 'France',
    resume:
      'Une application pour trouver autour de soi un commerce, un restaurant ou un professionnel, et en parler à ses proches dans une messagerie chiffrée.',
    contexte:
      'Chercher une pharmacie ouverte ou un photographe disponible se fait aujourd’hui dans un moteur de recherche généraliste, puis se partage dans une autre application. Malea réunit les deux : la recherche cartographiée et la conversation qui s’ensuit.',
    travail: [
      'Application Flutter couvrant iOS et Android.',
      'Six portails de recherche — alimentaire, high-tech, mode, beauté et santé, professionnels, restaurants — plutôt qu’un champ de recherche unique.',
      'Carte Google Maps avec relance de la recherche sur la zone affichée et gestion explicite des autorisations de localisation.',
      'Messagerie temps réel sur Firestore, chiffrée de bout en bout en AES-256 : les messages sont chiffrés sur l’appareil, illisibles côté serveur.',
      'Liste d’amis, invitations par courriel, signalement et blocage.',
      'Écosystème web : page de présentation, conditions générales, politique de confidentialité.',
    ],
    decisions: [
      {
        titre: 'Le chiffrement se fait sur l’appareil',
        corps:
          'Chiffrer côté serveur aurait suffi à cocher la case. Les messages sont chiffrés avant l’envoi : ils restent illisibles jusque dans la console d’administration, y compris pour moi.',
      },
      {
        titre: 'Des portails plutôt qu’un champ de recherche',
        corps:
          'Un champ vide suppose que l’utilisateur sait déjà ce qu’il cherche. Six univers nommés donnent un point de départ à celui qui ne le sait pas encore.',
      },
    ],
    pile: [
      { groupe: 'Mobile', outils: ['Flutter'] },
      {
        groupe: 'Services',
        outils: ['Firebase', 'Firestore', 'Firebase Storage'],
      },
      { groupe: 'Cartographie', outils: ['Google Maps'] },
      { groupe: 'Sécurité', outils: ['Chiffrement AES-256 de bout en bout'] },
    ],
    etat: 'Application livrée, site de présentation et documents légaux en ligne.',
  },
]

/** Les visuels d'un projet : sa couverture si rien d'autre n'est fourni. */
export function visuelsDe(projet: Projet): Visuel[] {
  if (projet.visuels?.length) return projet.visuels
  return [
    {
      src: projet.image,
      alt: `Interface de ${projet.nom}`,
      cadre: 'large',
    },
  ]
}

/** Retrouve un projet par son identifiant d'adresse. */
export function projetParSlug(slug: string | undefined) {
  return projets.find((p) => p.slug === slug)
}

/** Le projet suivant dans la liste, en boucle : il n'y a jamais de cul-de-sac. */
export function projetSuivant(slug: string) {
  const i = projets.findIndex((p) => p.slug === slug)
  return projets[(i + 1) % projets.length]
}
