export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-10-01'

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || ''

/**
 * Tant qu'aucun projet Sanity n'est configuré, le site s'appuie sur les
 * données de secours locales (src/data/fallback.ts) au lieu de planter.
 */
export const sanityConfigured = Boolean(projectId)
