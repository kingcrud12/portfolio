import { defineField, defineType } from 'sanity'

/**
 * Article de présentation générale (page dédiée).
 * Les 4 notions de la grille sont des champs séparés : aucune ne peut être oubliée.
 * Rappel : éviter les expressions introductives auto-centrées
 * (« Je m'appelle… », « Dans ce portfolio je vais vous présenter… »).
 */
export const presentation = defineType({
  name: 'presentation',
  title: 'Article de présentation',
  type: 'document',
  fields: [
    defineField({
      name: 'titre',
      title: 'Titre de l’article',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'chapeau',
      title: 'Chapeau (accroche de l’article)',
      description:
        'Attaquez par une idée, pas par une formule de présentation auto-centrée.',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'valeurs',
      title: '1. Mes valeurs',
      description:
        'Focus sur l’expert en ingénierie humain, conscient et responsable.',
      type: 'blocContenu',
    }),
    defineField({
      name: 'projet',
      title: '2. Mon projet professionnel et personnel',
      type: 'blocContenu',
    }),
    defineField({
      name: 'qualites',
      title: '3. Mes principales qualités humaines',
      type: 'blocContenu',
    }),
    defineField({
      name: 'interets',
      title: '4. Mes principaux centres d’intérêt',
      type: 'blocContenu',
    }),
  ],
  preview: { select: { title: 'titre' } },
})
