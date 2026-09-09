import { defineCliConfig } from 'sanity/cli'

/**
 * Configuration du CLI Sanity (npx sanity cors|dataset|hook ...).
 * Le projectId est public (exposé côté client via NEXT_PUBLIC_SANITY_PROJECT_ID),
 * il peut donc être versionné sans risque.
 */
export default defineCliConfig({
  api: {
    projectId: 'uw7h4yrd',
    dataset: 'production',
  },
})
