/**
 * Sanity Studio embarqué, accessible sur /studio.
 * `force-static` : la coquille est servie en statique, le Studio se charge
 * ensuite côté client (configuration recommandée par next-sanity).
 */
import { NextStudio } from 'next-sanity/studio'

import config from '../../../../sanity.config'

export const dynamic = 'force-static'

export { metadata, viewport } from 'next-sanity/studio'

export default function StudioPage() {
  return <NextStudio config={config} />
}
