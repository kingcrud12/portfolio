import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Remet la page en haut à chaque changement d'adresse.
 *
 * Sans cela, une application à une seule page garde la position de
 * défilement précédente : on arrive sur la page d'un projet au milieu de son
 * pied de page. Une ancre dans l'adresse reste prioritaire, et le réglage
 * système « moins d'animations » supprime le glissement.
 */
export default function HautDePage() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const cible = document.querySelector(hash)
      if (cible) {
        cible.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash])

  return null
}
