'use client'

import { visionTool } from '@sanity/vision'
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list'

import { apiVersion, dataset, projectId } from '@/sanity/env'
import { schemaTypes } from '@/sanity/schemas'

export default defineConfig({
  basePath: '/studio',
  projectId,
  dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({
      structure: (S, context) =>
        S.list()
          .title('Portfolio')
          .items([
            // Documents uniques : édités directement, sans liste intermédiaire.
            S.listItem()
              .title('Profil (identité)')
              .id('profil')
              .child(S.document().schemaType('profil').documentId('profil')),
            S.listItem()
              .title('Article de présentation')
              .id('presentation')
              .child(
                S.document().schemaType('presentation').documentId('presentation'),
              ),
            S.divider(),
            // Listes réordonnables par glisser-déposer : l'ordre est stocké
            // dans orderRank, et les requêtes du site trient dessus.
            orderableDocumentListDeskItem({
              type: 'competence',
              title: 'Compétences',
              S,
              context,
            }),
            orderableDocumentListDeskItem({
              type: 'realisation',
              title: 'Réalisations',
              S,
              context,
            }),
            S.documentTypeListItem('experience').title('Parcours'),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
})
