import { defineField, defineType } from 'sanity'

/**
 * Document unique : identité affichée sur TOUTES les pages (grille : prénom, nom, photo)
 * + coordonnées de contact (grille : espace contact accessible partout).
 */
export const profil = defineType({
  name: 'profil',
  title: 'Profil (identité du site)',
  type: 'document',
  fields: [
    defineField({
      name: 'prenom',
      title: 'Prénom',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'nom',
      title: 'Nom',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'titre',
      title: 'Titre professionnel',
      description: 'Ex. : Expert en ingénierie logicielle',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'photo',
      title: 'Photo (affichée sur toutes les pages)',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Texte alternatif',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'accroche',
      title: 'Accroche (page d’accueil)',
      description: 'Une à deux phrases percutantes. Évitez les formules auto-centrées.',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      validation: (r) => r.email(),
    }),
    defineField({ name: 'telephone', title: 'Téléphone', type: 'string' }),
    defineField({ name: 'ville', title: 'Ville', type: 'string' }),
    defineField({ name: 'linkedin', title: 'LinkedIn (URL)', type: 'url' }),
    defineField({ name: 'github', title: 'GitHub (URL)', type: 'url' }),
    defineField({ name: 'cv', title: 'CV (PDF)', type: 'file' }),
  ],
  preview: {
    select: { title: 'prenom', subtitle: 'nom', media: 'photo' },
  },
})
