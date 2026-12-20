import type { Competence } from "./types";

/**
 * Les compétences, techniques puis humaines.
 *
 * Le « resume » tient en une phrase et dit ce que la compétence permet de
 * faire, jamais ce qu'elle est : « rendre les régressions visibles » parle à
 * un client, « maîtrise de Selenium » ne parle à personne.
 */
export const competences: Competence[] = [
  {
    slug: "developpement-web-full-stack",
    titre: "Développement web full-stack",
    domaine: "technique",
    niveau: 82,
    resume:
      "Livrer une application web complète, de la modélisation des données jusqu’à l’interface effectivement utilisée.",
  },
  {
    slug: "developpement-applications-mobiles",
    titre: "Développement d’applications mobiles",
    domaine: "technique",
    niveau: 80,
    resume:
      "Concevoir, publier et maintenir des applications réellement distribuées sur les magasins, avec les contraintes que cela implique.",
  },
  {
    slug: "conception-api",
    titre: "Conception d’API et intégration de services",
    domaine: "technique",
    niveau: 76,
    resume:
      "Concevoir des interfaces entre systèmes, et absorber les défaillances de ceux qu’on ne contrôle pas.",
  },
  {
    slug: "industrialisation-ci",
    titre: "Industrialisation et intégration continue",
    domaine: "technique",
    niveau: 70,
    resume:
      "Automatiser le chemin du commit à la production, pour que livrer cesse d’être un évènement redouté.",
  },
  {
    slug: "automatisation-des-tests",
    titre: "Automatisation des tests",
    domaine: "technique",
    niveau: 92,
    resume:
      "Rendre les régressions visibles avant les utilisateurs, avec des tests que l’équipe accepte encore de lire six mois plus tard.",
  },
  {
    slug: "developpement-python",
    titre: "Développement Python",
    domaine: "technique",
    niveau: 88,
    resume:
      "Écrire du Python destiné à être lu et repris par d’autres, pas seulement à produire le bon résultat.",
  },
  {
    slug: "billettique-mobilite",
    titre: "Billettique et systèmes de mobilité",
    domaine: "technique",
    niveau: 68,
    resume:
      "Comprendre les règles tarifaires, les supports et les contraintes d’exploitation propres au transport public.",
  },
  {
    slug: "securite-donnees",
    titre: "Sécurité et protection des données",
    domaine: "technique",
    niveau: 64,
    resume:
      "Traiter la confidentialité comme une contrainte de conception, non comme une couche ajoutée en fin de projet.",
  },
  {
    slug: "autonomie-apprentissage",
    titre: "Autonomie et capacité d’apprentissage",
    domaine: "humaine",
    niveau: 90,
    resume:
      "Mener un projet de l’idée à la publication sans encadrement, et devenir opérationnel vite sur un terrain inconnu.",
  },
  {
    slug: "rigueur",
    titre: "Rigueur et sens du détail",
    domaine: "humaine",
    niveau: 86,
    resume:
      "Chercher ce qui peut échouer avant que ce ne soit un utilisateur qui le trouve.",
  },
  {
    slug: "vulgarisation",
    titre: "Vulgarisation technique",
    domaine: "humaine",
    niveau: 78,
    resume:
      "Rendre une décision technique compréhensible et discutable par ceux qui n’écrivent pas de code.",
  },
  {
    slug: "collaboration-produit",
    titre: "Collaboration en équipe produit",
    domaine: "humaine",
    niveau: 74,
    resume:
      "Travailler avec des développeurs, des équipes produit et des clients dont les priorités ne coïncident pas.",
  },
];

export const techniques = competences.filter((c) => c.domaine === "technique");
export const humaines = competences.filter((c) => c.domaine === "humaine");
