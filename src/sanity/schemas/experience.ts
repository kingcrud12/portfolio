import { defineField, defineType } from 'sanity'

/**
 * Élément de la frise antichronologique.
 * Deux niveaux de lecture : les champs "1er niveau" en surface,
 * le détail (2e niveau) dans la page dédiée.
 */
export const experience = defineType({
  name: 'experience',
  title: 'Expérience (parcours)',
  type: 'document',
  fields: [
    defineField({
      name: 'type',
      title: 'Type',
      type: 'string',
      options: {
        list: [
          { title: 'Expérience en entreprise', value: 'entreprise' },
          { title: 'Formation', value: 'formation' },
          { title: 'Test ou certification', value: 'certification' },
        ],
        layout: 'radio',
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: { source: 'intitule', maxLength: 96 },
      validation: (r) => r.required(),
    }),
    // --- 1er niveau de lecture ---
    defineField({
      name: 'dateDebut',
      title: 'Date de début',
      type: 'date',
      options: { dateFormat: 'MM/YYYY' },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'dateFin',
      title: 'Date de fin',
      description: 'Laisser vide si le poste est toujours en cours.',
      type: 'date',
      options: { dateFormat: 'MM/YYYY' },
    }),
    defineField({
      name: 'intitule',
      title: 'Poste occupé / Diplôme / Intitulé de la certification',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'lieu',
      title: 'Lieu (nom de la société ou de l’établissement)',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Texte alternatif', type: 'string' })],
    }),
    defineField({
      name: 'siteWeb',
      title: 'Site institutionnel (le logo pointera vers cette URL)',
      type: 'url',
    }),
    // --- 2e niveau de lecture ---
    defineField({
      name: 'responsabilite',
      title: 'Responsabilité (chef de projet, directeur…)',
      type: 'string',
      hidden: ({ parent }) => parent?.type !== 'entreprise',
    }),
    defineField({
      name: 'statut',
      title: 'Statut',
      type: 'string',
      options: {
        list: [
          { title: 'Stagiaire', value: 'stagiaire' },
          { title: 'Alternant', value: 'alternant' },
          { title: 'Salarié', value: 'salarie' },
          { title: 'Freelance', value: 'freelance' },
        ],
      },
      hidden: ({ parent }) => parent?.type !== 'entreprise',
    }),
    defineField({
      name: 'detail',
      title: 'Détail (missions, positionnement, vision de l’entreprise ou de la pédagogie)',
      type: 'blocContenu',
    }),
    defineField({
      name: 'realisations',
      title: 'Réalisations rattachées',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'realisation' }] }],
      hidden: ({ parent }) => parent?.type !== 'entreprise',
    }),
    defineField({
      name: 'competences',
      title: 'Compétences rattachées',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'competence' }] }],
      hidden: ({ parent }) => parent?.type !== 'entreprise',
    }),
  ],
  orderings: [
    {
      title: 'Antichronologique',
      name: 'dateDesc',
      by: [{ field: 'dateDebut', direction: 'desc' }],
    },
  ],
  preview: {
    select: { title: 'intitule', subtitle: 'lieu', media: 'logo' },
  },
})
