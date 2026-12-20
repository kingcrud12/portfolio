import { useEffect, useRef, useState } from 'react'

import { Link } from 'react-router-dom'

import Reveal from '@/components/Reveal'
import { projets } from '@/content'

/**
 * Liste des travaux récents.
 *
 * Chaque projet tient en une ligne : son nom en grand, le rôle tenu et
 * l'année. Au survol, le visuel du projet apparaît et suit le curseur ; la
 * ligne avance d'un cran et les autres s'estompent, pour que le regard n'ait
 * qu'un endroit où se poser.
 *
 * Le visuel qui suit le curseur est déplacé en écrivant directement sa
 * transformation, dans une image d'animation : aucun rendu React n'a lieu
 * pendant le mouvement de la souris. Seul le changement de ligne survolée
 * passe par un état.
 *
 * Sur un appareil tactile il n'y a pas de survol : le visuel suiveur est
 * masqué et chaque ligne porte sa propre vignette, visible en permanence. Sur
 * téléphone, cette vignette passe au-dessus du nom et occupe la largeur — la
 * ligne devient une carte, parce que quatre informations côte à côte ne
 * tiennent pas sur 390 px.
 */
export default function ProjetsRecents() {
  const section = useRef<HTMLElement>(null)
  const suiveur = useRef<HTMLDivElement>(null)
  const [survole, setSurvole] = useState<number | null>(null)

  useEffect(() => {
    const cadre = section.current
    const vignette = suiveur.current
    if (!cadre || !vignette) return

    // Pas de suiveur là où il n'y a pas de pointeur fin : sur écran tactile,
    // la position de la dernière touche n'a aucun sens.
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    let x = 0
    let y = 0
    let enAttente = false

    const poser = () => {
      enAttente = false
      vignette.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }

    const auMouvement = (evenement: MouseEvent) => {
      const rect = cadre.getBoundingClientRect()
      x = evenement.clientX - rect.left
      y = evenement.clientY - rect.top
      if (enAttente) return
      enAttente = true
      requestAnimationFrame(poser)
    }

    cadre.addEventListener('mousemove', auMouvement)
    return () => cadre.removeEventListener('mousemove', auMouvement)
  }, [])

  return (
    <section
      ref={section}
      id="travaux"
      className="relative mx-auto max-w-[1400px] px-6 py-(--spacing-section) sm:px-10"
    >
      <p className="tag">Travaux récents</p>

      <ul
        className="mt-10 border-t border-line"
        onMouseLeave={() => setSurvole(null)}
      >
        {projets.map((projet, i) => (
          <li key={projet.nom}>
            <Reveal>
            <Link
              to={`/projets/${projet.slug}`}
              onMouseEnter={() => setSurvole(i)}
              onFocus={() => setSurvole(i)}
              onBlur={() => setSurvole(null)}
              className="group block border-b border-line py-8 transition-opacity duration-300 sm:flex sm:items-center sm:gap-6 sm:py-10"
              style={{
                // Les lignes non survolées s'effacent à moitié : c'est ce qui
                // désigne la ligne active sans ajouter de couleur.
                opacity: survole === null || survole === i ? 1 : 0.35,
              }}
            >
              {/* La vignette, pour les écrans sans survol. Sur téléphone elle
                  passe au-dessus du nom et prend toute la largeur : c'est elle
                  qui fait reconnaître le projet, une pastille de 96 px n'y
                  suffit pas. Dès 40 rem elle redevient la vignette qui précède
                  le nom, et au-delà de 64 rem le visuel suiveur la remplace. */}
              <span className="frame mb-5 block aspect-video w-full overflow-hidden sm:mb-0 sm:aspect-auto sm:h-16 sm:w-24 sm:shrink-0 lg:hidden">
                <img
                  src={projet.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </span>

              <span className="block min-w-0 sm:flex-1">
                <span className="block transition-transform duration-500 ease-out group-hover:translate-x-3">
                  <span className="t-projet block">{projet.nom}</span>

                  {/* Sur téléphone, le rôle partage sa ligne avec l'année et
                      la flèche : trois mentions courtes, une seule ligne, et
                      la carte garde sa hauteur. */}
                  <span className="mt-3 flex items-baseline justify-between gap-4 sm:block">
                    <span className="tag">{projet.role}</span>
                    <span className="tag shrink-0 sm:hidden">
                      {projet.annee} →
                    </span>
                  </span>
                </span>
              </span>

              <span className="tag hidden shrink-0 sm:block">{projet.annee}</span>

              <span className="row-arrow hidden shrink-0 text-xl transition-transform duration-500 ease-out group-hover:translate-x-2 sm:block">
                →
              </span>
            </Link>
            </Reveal>
          </li>
        ))}
      </ul>

      {/* Visuel suiveur : une seule image, dont la source change avec la
          ligne survolée. */}
      <div
        ref={suiveur}
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 z-10 hidden lg:block"
      >
        <div
          className="-translate-x-1/2 -translate-y-1/2 transition-[opacity,scale] duration-300 ease-out"
          style={{
            opacity: survole === null ? 0 : 1,
            scale: survole === null ? '0.92' : '1',
          }}
        >
          {projets.map((projet, i) => (
            <img
              key={projet.nom}
              src={projet.image}
              alt=""
              aria-hidden
              loading="lazy"
              className={`frame absolute top-0 left-0 object-cover transition-opacity duration-200 ${
                projet.format === 'portrait' ? 'h-80 w-44' : 'h-56 w-96'
              }`}
              style={{ opacity: survole === i ? 1 : 0 }}
            />
          ))}
          {/* Élément fantôme : il donne au conteneur la taille de la plus
              grande vignette, pour que le centrage reste stable. */}
          <div className="h-80 w-96" />
        </div>
      </div>
    </section>
  )
}
