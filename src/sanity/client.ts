import { createClient } from 'next-sanity'
import imageUrlBuilder from '@sanity/image-url'
import type { Image } from 'sanity'

import { apiVersion, dataset, projectId, sanityConfigured } from './env'

export const client = sanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: process.env.NODE_ENV === 'production',
      perspective: 'published',
    })
  : null

const builder = client ? imageUrlBuilder(client) : null

export function urlFor(source: Image | undefined | null) {
  if (!builder || !source) return null
  return builder.image(source)
}
