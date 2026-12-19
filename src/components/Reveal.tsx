'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

type Props = {
  children: ReactNode
  /** Décalage en millisecondes, pour faire monter les éléments l'un après l'autre. */
  delai?: number
  className?: string
}

/**
 * Apparition au défilement.
 *
 * L'élément démarre légèrement plus bas et transparent, puis se pose dès qu'il
 * entre dans le champ. L'observation s'arrête à la première apparition : une
 * section déjà vue ne rejoue pas son animation quand on remonte.
 *
 * Deux garde-fous : si le navigateur ne connaît pas IntersectionObserver, ou si
 * la personne a demandé moins d'animations dans son système, le contenu est
 * affiché tel quel, sans transition.
 */
export default function Reveal({ children, delai = 0, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const noeud = ref.current
    if (!noeud) return

    const moinsDAnimations = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (moinsDAnimations || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    // Déjà à l'écran au montage : on affiche sans attendre l'observateur, dont
    // le premier rappel peut arriver une image trop tard — le temps d'un
    // clignotement visible sur une grande fenêtre.
    if (noeud.getBoundingClientRect().top < window.innerHeight) {
      setVisible(true)
      return
    }

    const observateur = new IntersectionObserver(
      (entrees) => {
        for (const entree of entrees) {
          if (entree.isIntersecting) {
            setVisible(true)
            observateur.disconnect()
          }
        }
      },
      // Déclenche un peu avant que l'élément ne soit entièrement à l'écran.
      { rootMargin: '0px 0px -12% 0px', threshold: 0.05 },
    )

    observateur.observe(noeud)
    return () => observateur.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-in' : ''} ${className}`}
      style={delai ? { transitionDelay: `${delai}ms` } : undefined}
    >
      {children}
    </div>
  )
}
