import type { NextConfig } from 'next'

/**
 * Aucune image distante : les captures et le portrait vivent dans /public,
 * avec le reste du contenu. Le site n'a donc aucune dépendance réseau à la
 * compilation comme à l'exécution.
 */
const nextConfig: NextConfig = {}

export default nextConfig
