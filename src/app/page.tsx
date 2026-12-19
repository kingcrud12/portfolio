import SceneAppareils from '@/components/SceneAppareils'
import { profil } from '@/content'

/**
 * Page d'accueil — pour l'instant réduite à la hero.
 *
 * Le texte est traité en éditorial : un titre-déclaration qui occupe la
 * largeur de sa colonne, un sous-titre en appui, rien d'autre. La scène
 * d'appareils apporte la preuve visuelle, et le vide autour fait le reste.
 */
export default function Accueil() {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-[1400px] flex-col justify-center px-6 py-16 sm:px-10">
      <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        {/* Texte */}
        <div>
          <p className="tag">{profil.ville ? `Portfolio — ${profil.ville}` : 'Portfolio'}</p>

          <h1 className="t1 mt-8">
            Développeur web et mobile
            <br className="hidden sm:block" /> basé à Paris
          </h1>

          <p className="lede mt-8 max-w-xl text-balance">
            Je gère des projets du recueil du besoin au déploiement.
          </p>
        </div>

        {/* Appareils */}
        <SceneAppareils />
      </div>
    </section>
  )
}
