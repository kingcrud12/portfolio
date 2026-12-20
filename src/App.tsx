import { Route, Routes } from 'react-router-dom'

import HautDePage from '@/components/HautDePage'
import Layout from '@/components/Layout'
import Accueil from '@/pages/Accueil'
import APropos from '@/pages/APropos'
import Competences from '@/pages/Competences'
import Contact from '@/pages/Contact'
import Projet from '@/pages/Projet'
import Styleguide from '@/pages/Styleguide'

/**
 * Routage de l'application.
 *
 * L'accueil, les trois pages de la barre de navigation, une page par projet,
 * et le système de design. Toute adresse inconnue retombe sur l'accueil
 * plutôt que sur une page d'erreur : un portfolio n'a pas d'arborescence
 * assez profonde pour justifier un 404.
 */
export default function App() {
  return (
    <Layout>
      <HautDePage />
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/projets/:slug" element={<Projet />} />
        <Route path="/competences" element={<Competences />} />
        <Route path="/a-propos" element={<APropos />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/styleguide" element={<Styleguide />} />
        <Route path="*" element={<Accueil />} />
      </Routes>
    </Layout>
  )
}
