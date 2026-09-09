import { defineArrayMember, defineField, defineType } from 'sanity'
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list'

/**
 * Une réalisation = un article structuré couvrant les 7 notions de la grille.
 * Le champ `competences` assure la navigation circulaire compétence <-> réalisation.
 */
export const realisation = defineType({
  name: 'realisation',
  title: 'Réalisation',
  type: 'document',
  groups: [
    { name: 'base', title: 'Identification', default: true },
    { name: 'article', title: 'Article (7 notions)' },
    { name: 'liens', title: 'Compétences liées' },
  ],
  fields: [
    orderRankField({ type: 'realisation', hidden: true }),
    defineField({
      name: 'titre',
      title: 'Nom évocateur',
      description:
        'Indépendant du contexte de l’école ou de l’entreprise d’accueil (exigence de la grille).',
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
      name: 'descriptifCourt',
      title: 'Court descriptif',
      description: 'Affiché sur le pavé de la page commune des réalisations.',
      type: 'text',
      rows: 2,
      group: 'base',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'image',
      title: 'Visuel',
      type: 'image',
      options: { hotspot: true },
      group: 'base',
      fields: [defineField({ name: 'alt', title: 'Texte alternatif', type: 'string' })],
    }),
    defineField({
      name: 'periode',
      title: 'Période',
      description: 'Ex. : 2024 — 2025',
      type: 'string',
      group: 'base',
    }),
    defineField({
      name: 'liens',
      title: 'Liens (site, magasins d’applications, dépôt)',
      description:
        'Le lecteur doit pouvoir aller voir la réalisation, pas seulement en lire le récit.',
      type: 'array',
      group: 'base',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'lien',
          fields: [
            defineField({
              name: 'libelle',
              title: 'Libellé',
              type: 'string',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'url',
              title: 'URL',
              type: 'url',
              validation: (r) => r.required(),
            }),
          ],
          preview: { select: { title: 'libelle', subtitle: 'url' } },
        }),
      ],
    }),
    defineField({
      name: 'technologies',
      title: 'Technologies / outils',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
      group: 'base',
    }),
    defineField({
      name: 'presentation',
      title: '1. La présentation, la définition du projet',
      type: 'blocContenu',
      group: 'article',
    }),
    defineField({
      name: 'objectifs',
      title: '2. Les objectifs, le contexte, l’enjeu et les risques',
      type: 'blocContenu',
      group: 'article',
    }),
    defineField({
      name: 'etapes',
      title: '3. Les étapes — ce que j’ai fait',
      type: 'blocContenu',
      group: 'article',
    }),
    defineField({
      name: 'acteurs',
      title: '4. Les acteurs — les interactions',
      type: 'blocContenu',
      group: 'article',
    }),
    defineField({
      name: 'resultats',
      title: '5. Les résultats — pour moi, pour l’entreprise',
      type: 'blocContenu',
      group: 'article',
    }),
    defineField({
      name: 'lendemains',
      title: '6. Les lendemains du projet (futur immédiat, à distance, aujourd’hui)',
      type: 'blocContenu',
      group: 'article',
    }),
    defineField({
      name: 'regardCritique',
      title: '7. Mon regard critique',
      type: 'blocContenu',
      group: 'article',
    }),
    defineField({
      name: 'competences',
      title: 'Compétences rattachées (navigation circulaire)',
      description:
        'Chaque réalisation doit renvoyer vers chacune des compétences qui lui sont rattachées.',
      type: 'array',
      group: 'liens',
      of: [{ type: 'reference', to: [{ type: 'competence' }] }],
      validation: (r) => r.min(1),
    }),
  ],
  orderings: [
    orderRankOrdering,
  ],
  preview: {
    select: { title: 'titre', subtitle: 'descriptifCourt', media: 'image' },
  },
})
