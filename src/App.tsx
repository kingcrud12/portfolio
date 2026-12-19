import { Route, Routes } from 'react-router-dom'

import Layout from '@/components/Layout'
import Accueil from '@/pages/Accueil'
import Styleguide from '@/pages/Styleguide'

/**
 * Routage de l'application.
 *
 * Deux pages pour l'instant : l'accueil et le système de design. Toute
 * adresse inconnue retombe sur l'accueil plutôt que sur une page d'erreur —
 * un portfolio n'a pas d'arborescence assez profonde pour justifier un 404.
 */
export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/styleguide" element={<Styleguide />} />
        <Route path="*" element={<Accueil />} />
      </Routes>
    </Layout>
  )
}
