'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

/**
 * Scène de la hero.
 *
 * Deux vues se relaient en continu : l'iPhone qui montre Flyxy, l'ordinateur
 * qui montre Root Academy. Le mobile et le web, les deux faces du métier.
 *
 * Le portrait détouré est prêt dans /public/images/yann-decoupe.png : il
 * suffira d'ajouter une troisième vue et de passer le modulo à 3 pour le
 * remettre dans la rotation.
 *
 * Chaque vue occupe la même case de grille. Celle qui s'en va monte et
 * s'efface, celle qui arrive remonte du bas : le sens de la transition dépend
 * de l'état, porté par l'attribut data-etat et traité en CSS.
 */

/** Temps d'affichage de chaque vue, transition comprise. */
const DUREE = 5000

type Etat = 'actif' | 'sorti' | 'attente'

export default function SceneAppareils() {
  const [index, setIndex] = useState(0)
  const [precedent, setPrecedent] = useState(-1)
  const [anime, setAnime] = useState(true)

  useEffect(() => {
    // Réglage sobre : on s'en tient à la première vue, sans alternance.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAnime(false)
      return
    }

    const minuteur = setInterval(() => {
      setIndex((i) => {
        setPrecedent(i)
        return (i + 1) % 2
      })
    }, DUREE)

    return () => clearInterval(minuteur)
  }, [])

  const etat = (i: number): Etat => {
    if (!anime) return i === 0 ? 'actif' : 'attente'
    if (i === index) return 'actif'
    if (i === precedent) return 'sorti'
    return 'attente'
  }

  return (
    <div className="stage mx-auto w-full max-w-[40rem]">
      {/* 1. iPhone — la capture porte déjà son châssis */}
      <div
        className="stage-item w-[min(17rem,70vw)] justify-self-center"
        data-etat={etat(0)}
        aria-hidden={etat(0) !== 'actif'}
      >
        <Image
          src="/images/flyxy-carte.png"
          alt="Flyxy : carte des prochains départs, sur iPhone"
          width={620}
          height={1260}
          priority
          className="h-auto w-full"
        />
        <p className="tag mt-5 text-center">Flyxy — iOS</p>
      </div>

      {/* 2. Ordinateur portable — châssis dessiné en CSS */}
      <div
        className="stage-item w-full self-center"
        data-etat={etat(1)}
        aria-hidden={etat(1) !== 'actif'}
      >
        <div className="laptop-screen">
          {/* L'écran prend la proportion exacte de la capture : aucun
              recadrage, aucune bande noire. */}
          <Image
            src="/images/root_academy.png"
            alt="Root Academy : catalogue des formations les plus suivies"
            width={3009}
            height={1573}
            sizes="(max-width: 1024px) 90vw, 640px"
            className="block h-auto w-full"
          />
        </div>
        <div className="laptop-base" />
        <p className="tag mt-5 text-center">Root Academy — Web</p>
      </div>

    </div>
  )
}
