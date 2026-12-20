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
 * masqué et chaque ligne porte sa propre vignette, visible en permanence.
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
              className="group flex items-center gap-6 border-b border-line py-8 transition-opacity duration-300 sm:py-10"
              style={{
                // Les lignes non survolées s'effacent à moitié : c'est ce qui
                // désigne la ligne active sans ajouter de couleur.
                opacity: survole === null || survole === i ? 1 : 0.35,
              }}
            >
              {/* Vignette de secours, pour les écrans sans survol */}
              <span className="frame hidden h-16 w-24 shrink-0 overflow-hidden max-lg:block">
                <img
                  src={projet.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block transition-transform duration-500 ease-out group-hover:translate-x-3">
                  <span className="t-projet block">{projet.nom}</span>
                  <span className="tag mt-3 block">{projet.role}</span>
                </span>
              </span>

              <span className="tag hidden shrink-0 sm:block">{projet.annee}</span>

              <span className="row-arrow shrink-0 text-xl transition-transform duration-500 ease-out group-hover:translate-x-2">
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
