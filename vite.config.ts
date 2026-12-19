import { fileURLToPath, URL } from 'node:url'

import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/**
 * Configuration Vite.
 *
 * Tailwind est branché par son greffon officiel plutôt que par PostCSS :
 * c'est le chemin recommandé en version 4 et il évite un fichier de
 * configuration supplémentaire. L'alias « @ » reprend celui qui existait,
 * pour que les imports du code restent inchangés.
 */
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
  },
})
