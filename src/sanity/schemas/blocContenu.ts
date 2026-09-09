import { defineArrayMember, defineField, defineType } from 'sanity'

/**
 * Contenu riche réutilisé par tous les articles.
 * La grille exige des articles "structurés" : sous-titres, paragraphes, gras.
 */
export const blocContenu = defineType({
  name: 'blocContenu',
  title: 'Contenu',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Paragraphe', value: 'normal' },
        { title: 'Sous-titre', value: 'h3' },
        { title: 'Sous-sous-titre', value: 'h4' },
        { title: 'Citation', value: 'blockquote' },
      ],
      lists: [
        { title: 'Puces', value: 'bullet' },
        { title: 'Numérotée', value: 'number' },
      ],
      marks: {
        decorators: [
          { title: 'Gras', value: 'strong' },
          { title: 'Italique', value: 'em' },
          { title: 'Code', value: 'code' },
        ],
        annotations: [
          {
            name: 'link',
            type: 'object',
            title: 'Lien externe',
            fields: [
              defineField({
                name: 'href',
                type: 'url',
                title: 'URL',
                validation: (r) =>
                  r.uri({ scheme: ['http', 'https', 'mailto', 'tel'] }),
              }),
            ],
          },
          {
            name: 'lienCompetence',
            type: 'object',
            title: 'Lien vers une compétence',
            fields: [
              defineField({
                name: 'reference',
                type: 'reference',
                to: [{ type: 'competence' }],
              }),
            ],
          },
          {
            name: 'lienRealisation',
            type: 'object',
            title: 'Lien vers une réalisation',
            fields: [
              defineField({
                name: 'reference',
                type: 'reference',
                to: [{ type: 'realisation' }],
              }),
            ],
          },
        ],
      },
    }),
    defineArrayMember({
      type: 'image',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Texte alternatif', type: 'string' })],
    }),
  ],
})
