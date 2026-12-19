'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

/**
 * Scène d'appareils de la hero.
 *
 * Les deux supports se relaient en continu : l'iPhone montre Flyxy, puis
 * s'efface vers le haut pour laisser la place à l'ordinateur qui montre Root
 * Academy, lequel s'efface à son tour. Le mobile et le web, les deux faces du
 * métier, à tour de rôle.
 *
 * L'alternance est portée par un simple état booléen : la scène ne dépend ni
 * du défilement, ni de la hauteur de la page, et se comporte donc de la même
 * façon sur un téléphone et sur un grand écran.
 */

/** Temps d'affichage de chaque appareil, transition comprise. */
const DUREE = 5000

export default function SceneAppareils() {
  const [surOrdinateur, setSurOrdinateur] = useState(false)
  const [anime, setAnime] = useState(true)

  useEffect(() => {
    // Réglage sobre : on s'en tient au téléphone, sans alternance.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAnime(false)
      return
    }

    const minuteur = setInterval(() => setSurOrdinateur((v) => !v), DUREE)
    return () => clearInterval(minuteur)
  }, [])

  const scene = anime && surOrdinateur ? 1 : 0

  return (
    <div
      className="scene mx-auto w-full max-w-[40rem]"
      style={{ ['--scene' as string]: scene }}
      aria-live="off"
    >
      {/* iPhone — la capture porte déjà son châssis */}
      <div className="scene-phone w-[min(17rem,70vw)]" aria-hidden={scene === 1}>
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

      {/* Ordinateur portable — châssis dessiné en CSS */}
      <div className="scene-laptop w-full" aria-hidden={scene === 0}>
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
