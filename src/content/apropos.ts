/**
 * Texte de la page « À propos ».
 *
 * C'est la seule page écrite à la première personne d'un bout à l'autre.
 * Elle doit rester courte : trois paragraphes qu'on lit en entier valent
 * mieux qu'une page entière qu'on survole.
 */

export const apropos = {
  titre: 'Je conçois des applications, et je les emmène jusqu’en production',

  paragraphes: [
    'Je suis ingénieur logiciel à Paris. J’ai commencé par les tests — deux ans à chercher ce qui casse avant les utilisateurs — puis je suis passé de l’autre côté, à écrire ce qui doit tenir. Ce détour explique ma façon de travailler : je conçois en pensant à ce qui va défaillir.',
    'Je travaille seul sur l’ensemble de la chaîne : recueil du besoin, modélisation, API, interface web, application mobile, mise en ligne et exploitation. Pas par goût de tout faire, mais parce que les ruptures entre ces étapes sont l’endroit où les projets se perdent — le besoin reformulé par un tiers, l’interface qui attend une donnée que l’API ne produira jamais.',
    'Aujourd’hui je suis ingénieur logiciel chez OMEA ID, groupe Paragon ID, sur des systèmes de billettique et de mobilité. En parallèle, je prépare un Mastère Expert en ingénierie du logiciel, et je publie mes propres applications sur les magasins.',
  ],

  /** Ce à quoi je me tiens. Trois, pas dix : une liste de dix n'engage à rien. */
  principes: [
    {
      titre: 'Livré, pas démontré',
      corps:
        'Un projet n’existe pas tant qu’il n’est pas en ligne, utilisé, et maintenu après la mise en ligne. Une démonstration qui tourne sur mon poste ne prouve rien.',
    },
    {
      titre: 'Dire ce qui ne va pas',
      corps:
        'Un délai intenable, une fonctionnalité qui va coûter dix fois son usage, une décision qu’on regrettera : je le dis au moment où c’est encore réversible, pas dans le bilan de fin de projet.',
    },
    {
      titre: 'Du code que l’on peut reprendre',
      corps:
        'J’écris en pensant à celui qui relira dans six mois, moi compris. Le découpage, les noms et les commentaires servent à cela, pas à faire joli.',
    },
  ],

  /** Ce dont j'ai besoin pour commencer, et ce que je rends. */
  methode: [
    {
      etape: '01',
      titre: 'Cadrer',
      corps:
        'Je pars de l’usage, pas de la fonctionnalité demandée. Ce qui en sort : un périmètre écrit, ce qui est hors périmètre, et les risques identifiés.',
    },
    {
      etape: '02',
      titre: 'Modéliser',
      corps:
        'Les données d’abord. Un modèle juste rend la suite évidente ; un modèle bancal se paie à chaque écran pendant toute la vie du produit.',
    },
    {
      etape: '03',
      titre: 'Construire',
      corps:
        'Par tranches utilisables. À chaque fin de tranche, quelque chose fonctionne vraiment et peut être montré, critiqué, corrigé.',
    },
    {
      etape: '04',
      titre: 'Mettre en ligne',
      corps:
        'Déploiement automatisé, sauvegardes, journaux. Puis la maintenance, qui est le vrai test d’une architecture.',
    },
  ],
}
