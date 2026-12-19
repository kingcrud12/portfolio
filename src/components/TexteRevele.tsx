'use client'

import { useEffect, useRef } from 'react'

/**
 * Texte dont les mots s'allument au fil du défilement.
 *
 * Plusieurs paragraphes peuvent être révélés à la suite dans une même vue :
 * les mots sont numérotés d'un bout à l'autre de l'ensemble, si bien que le
 * second paragraphe prend le relais du premier sans rupture et sans qu'un
 * écran vide ne s'intercale entre les deux.
 *
 * Le bloc occupe une hauteur supérieure à l'écran ; son contenu reste collé
 * au centre pendant qu'on le traverse. Les opacités sont écrites directement
 * dans le style des mots, sans passer par un état React : le défilement ne
 * déclenche aucun rendu.
 */

export type Bloc = {
  texte: string
  /** Classe typographique du paragraphe. */
  className?: string
  /** Largeur maximale. */
  largeur?: string
  /** Alignement dans la colonne. */
  aligne?: 'gauche' | 'droite'
  /** Marge au-dessus, quand le paragraphe en suit un autre. */
  espace?: string
}

type Props = {
  blocs: Bloc[]
  /** Hauteur traversée, en fraction d'écran : plus c'est haut, plus la
   *  révélation est lente. */
  hauteur?: string
  id?: string
}

export default function TexteRevele({ blocs, hauteur = 'h-[200vh]', id }: Props) {
  const cadre = useRef<HTMLDivElement>(null)
  const mots = useRef<(HTMLSpanElement | null)[]>([])

  // Numérotation continue sur l'ensemble des paragraphes.
  let compteur = 0
  const prepares = blocs.map((bloc) => ({
    ...bloc,
    mots: bloc.texte.split(' ').map((mot) => ({ mot, rang: compteur++ })),
  }))
  const total = compteur

  useEffect(() => {
    const noeud = cadre.current
    if (!noeud) return

    const sobre = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const appliquer = (progression: number) => {
      mots.current.forEach((mot, i) => {
        if (!mot) return
        // Courbe légèrement étalée : deux ou trois mots s'allument ensemble,
        // ce qui évite l'effet de machine à écrire.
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
  }, [total])

  return (
    <div id={id} ref={cadre} className={hauteur}>
      <div className="sticky top-0 flex min-h-screen flex-col justify-center px-6 sm:px-10">
        {prepares.map((bloc, b) => (
          <p
            key={b}
            className={[
              bloc.className ?? 't-declaration',
              bloc.largeur ?? 'max-w-5xl',
              bloc.aligne === 'droite' ? 'ml-auto' : '',
              bloc.espace ?? '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            {bloc.mots.map(({ mot, rang }, i) => (
              <span
                key={`${mot}-${rang}`}
                ref={(el) => {
                  mots.current[rang] = el
                }}
                style={{ opacity: 0.15, transition: 'opacity 0.25s linear' }}
              >
                {mot}
                {i < bloc.mots.length - 1 ? ' ' : ''}
              </span>
            ))}
          </p>
        ))}
      </div>
    </div>
  )
}
