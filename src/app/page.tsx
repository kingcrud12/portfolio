import SceneAppareils from '@/components/SceneAppareils'
import TexteRevele from '@/components/TexteRevele'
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
    <>
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-[1400px] flex-col justify-center px-6 py-16 sm:px-10">
      <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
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

      {/* ================================================================ */}
      {/* Déclaration traversée au défilement : les mots s'allument un à un. */}
      <TexteRevele
        id="a-propos"
        texte="Je transforme un besoin en produit qui tourne. Du premier atelier jusqu’au déploiement, sans rupture ni intermédiaire. Du logiciel livré, testé, maintenu."
        className="t-declaration"
      />

      {/* Paragraphe d'appui, décalé à droite et deux fois plus petit. */}
      <TexteRevele
        texte="Le web, le mobile et l’automatisation des tests sont trois métiers que je pratique ensemble : c’est ce qui me permet de livrer vite sans livrer fragile."
        className="t-appui"
        hauteur="h-[140vh]"
        aligne="droite"
        largeur="max-w-2xl"
      />
    </>
  )
}
