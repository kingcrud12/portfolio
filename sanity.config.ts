'use client'

import { visionTool } from '@sanity/vision'
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'

import { apiVersion, dataset, projectId } from '@/sanity/env'
import { schemaTypes } from '@/sanity/schemas'

export default defineConfig({
  basePath: '/studio',
  projectId,
  dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({
      structure: (S) =>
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
            S.documentTypeListItem('competence').title('Compétences'),
            S.documentTypeListItem('realisation').title('Réalisations'),
            S.documentTypeListItem('experience').title('Parcours'),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
})
