'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

/**
 * Apparition au défilement : l'élément monte de 20 px en se dévoilant dès
 * qu'il entre dans le champ, une seule fois. Ce qui est déjà visible au
 * chargement s'affiche sans animation, et le réglage système « moins
 * d'animations » la désactive entièrement.
 */
export default function Reveal({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const noeud = ref.current
    if (!noeud) return

    const sobre = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (sobre || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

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
      { rootMargin: '0px 0px -10% 0px', threshold: 0.05 },
    )

    observateur.observe(noeud)
    return () => observateur.disconnect()
  }, [])

  return (
    <div ref={ref} className={`reveal ${visible ? 'is-in' : ''} ${className}`}>
      {children}
    </div>
  )
}
