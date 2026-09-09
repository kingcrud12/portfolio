import { defineArrayMember, defineField, defineType } from 'sanity'

/**
 * Une compétence = un article structuré couvrant les 4 notions de la grille :
 * définition, éléments de preuve (anecdotes liées à une réalisation),
 * autocritique, évolution. Le champ `niveau` alimente le schéma comparatif.
 */
export const competence = defineType({
  name: 'competence',
  title: 'Compétence',
  type: 'document',
  groups: [
    { name: 'base', title: 'Identification', default: true },
    { name: 'definition', title: '1. Ma définition' },
    { name: 'preuves', title: '2. Mes preuves' },
    { name: 'autocritique', title: '3. Mon autocritique' },
    { name: 'evolution', title: '4. Mon évolution' },
  ],
  fields: [
    defineField({
      name: 'titre',
      title: 'Nom de la compétence',
      type: 'string',
      group: 'base',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      group: 'base',
      options: { source: 'titre', maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'domaine',
      title: 'Domaine',
      type: 'string',
      group: 'base',
      description: 'La grille impose au moins 2 domaines distincts.',
      options: {
        list: [
          { title: 'Technique / métier', value: 'technique' },
          { title: 'Humaine / non technique', value: 'humaine' },
        ],
        layout: 'radio',
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'niveau',
      title: 'Niveau de maîtrise (0 à 100)',
      description:
        'Sert à comparer les compétences entre elles dans le schéma synthétique. Différenciez les valeurs : un graphique où tout est à 90 ne compare rien.',
      type: 'number',
      group: 'base',
      validation: (r) => r.required().min(0).max(100),
    }),
    defineField({
      name: 'ordre',
      title: 'Ordre d’affichage',
      type: 'number',
      group: 'base',
    }),
    defineField({
      name: 'resume',
      title: 'Résumé court',
      description: 'Une phrase, affichée sur la page commune des compétences.',
      type: 'text',
      rows: 2,
      group: 'base',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'definition',
      title: 'Ma définition',
      description:
        'Définir la compétence, la situer dans un contexte professionnel et la rapporter à une actualité donnée.',
      type: 'blocContenu',
      group: 'definition',
    }),
    defineField({
      name: 'anecdotes',
      title: 'Mes éléments de preuve (1 à 3 anecdotes)',
      type: 'array',
      group: 'preuves',
      validation: (r) => r.min(1).max(3),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'anecdote',
          fields: [
            defineField({
              name: 'titre',
              title: 'Titre de l’anecdote',
              type: 'string',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'recit',
              title: 'Le récit : la situation et ce que j’ai fait',
              description: 'Prouvez que la compétence a été mise en œuvre dans cette situation.',
              type: 'blocContenu',
            }),
            defineField({
              name: 'resultat',
              title: 'Le résultat obtenu',
              description: 'Énoncez le résultat de manière factuelle, si possible chiffrée.',
              type: 'text',
              rows: 3,
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'valeurAjoutee',
              title: 'Ma valeur ajoutée',
              description:
                'En quoi VOUS avez résolu le problème ou atteint l’objectif grâce à cette compétence.',
              type: 'text',
              rows: 3,
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'realisation',
              title: 'Réalisation liée (lien exigé par la grille)',
              type: 'reference',
              to: [{ type: 'realisation' }],
            }),
          ],
          preview: { select: { title: 'titre' } },
        }),
      ],
    }),
    defineField({
      name: 'niveauMaitrise',
      title: 'Mon niveau de maîtrise (texte)',
      type: 'text',
      rows: 3,
      group: 'autocritique',
    }),
    defineField({
      name: 'placeDansProfil',
      title: 'Sa place / son importance dans mon profil',
      type: 'text',
      rows: 3,
      group: 'autocritique',
    }),
    defineField({
      name: 'vitesseAcquisition',
      title: 'Ma vitesse d’acquisition (si remarquable)',
      type: 'text',
      rows: 2,
      group: 'autocritique',
    }),
    defineField({
      name: 'recul',
      title: 'Mon recul : conseils pour moi-même ou pour les autres',
      type: 'text',
      rows: 3,
      group: 'autocritique',
    }),
    defineField({
      name: 'objectif',
      title: 'Le niveau que je souhaite atteindre à moyen terme',
      type: 'text',
      rows: 3,
      group: 'evolution',
    }),
    defineField({
      name: 'formations',
      title: 'Mes formations / autoformations en cours ou à venir',
      type: 'blocContenu',
      group: 'evolution',
    }),
  ],
  orderings: [
    {
      title: 'Ordre d’affichage',
      name: 'ordreAsc',
      by: [{ field: 'ordre', direction: 'asc' }],
    },
  ],
  preview: {
    select: { title: 'titre', domaine: 'domaine', niveau: 'niveau' },
    prepare: ({ title, domaine, niveau }) => ({
      title,
      subtitle: `${domaine === 'technique' ? 'Technique' : 'Humaine'} — ${niveau ?? '?'}/100`,
    }),
  },
})
