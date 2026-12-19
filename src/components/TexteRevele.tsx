'use client'

import { useEffect, useRef } from 'react'

/**
 * Texte dont les mots s'allument au fil du défilement.
 *
 * Le bloc occupe une hauteur supérieure à l'écran ; son contenu reste collé
 * au centre pendant qu'on le traverse, et chaque mot passe de l'estompe à
 * l'encre pleine à mesure que la progression avance. Les mots s'éclairent
 * donc à la vitesse du doigt, et se rééteignent si l'on remonte.
 *
 * Les opacités sont écrites directement dans le style des éléments, sans
 * passer par un état React : le défilement ne déclenche aucun rendu.
 */

type Props = {
  texte: string
  /** Classe typographique du texte révélé. */
  className?: string
  /** Hauteur du bloc traversé, en fraction d'écran. Plus c'est haut, plus la
   *  révélation est lente. */
  hauteur?: string
  /** Alignement du bloc dans la page. */
  aligne?: 'gauche' | 'droite'
  /** Largeur maximale du texte. */
  largeur?: string
  /** Ancre de navigation, le cas échéant. */
  id?: string
}

export default function TexteRevele({
  texte,
  className = 't2',
  hauteur = 'h-[180vh]',
  aligne = 'gauche',
  largeur = 'max-w-5xl',
  id,
}: Props) {
  const cadre = useRef<HTMLDivElement>(null)
  const mots = useRef<(HTMLSpanElement | null)[]>([])

  const liste = texte.split(' ')

  useEffect(() => {
    const noeud = cadre.current
    if (!noeud) return

    const sobre = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const appliquer = (progression: number) => {
      const total = mots.current.length
      mots.current.forEach((mot, i) => {
        if (!mot) return
        // Chaque mot possède son seuil. La courbe est légèrement étalée :
        // deux ou trois mots s'allument en même temps, ce qui évite l'effet
        // de machine à écrire.
        const seuil = i / Math.max(1, total - 1)
        const valeur = (progression * 1.25 - seuil * 0.95) * 5
        mot.style.opacity = String(Math.min(1, Math.max(0.15, valeur)))
      })
    }

    if (sobre) {
      appliquer(1)
      return
    }

    let enAttente = false

    const calculer = () => {
      enAttente = false
      const rect = noeud.getBoundingClientRect()
      const course = rect.height - window.innerHeight
      if (course <= 0) {
        appliquer(1)
        return
      }
      appliquer(Math.min(1, Math.max(0, -rect.top / course)))
    }

    const auDefilement = () => {
      if (enAttente) return
      enAttente = true
      requestAnimationFrame(calculer)
    }

    calculer()
    window.addEventListener('scroll', auDefilement, { passive: true })
    window.addEventListener('resize', auDefilement, { passive: true })
    return () => {
      window.removeEventListener('scroll', auDefilement)
      window.removeEventListener('resize', auDefilement)
    }
  }, [])

  return (
    <div id={id} ref={cadre} className={hauteur}>
      <div className="sticky top-0 flex min-h-screen items-center px-6 sm:px-10">
        <p
          className={`${className} ${largeur} ${aligne === 'droite' ? 'ml-auto' : ''}`}
        >
          {liste.map((mot, i) => (
            <span
              key={`${mot}-${i}`}
              ref={(el) => {
                mots.current[i] = el
              }}
              style={{ opacity: 0.15, transition: 'opacity 0.25s linear' }}
            >
              {mot}
              {i < liste.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>
      </div>
    </div>
  )
}
