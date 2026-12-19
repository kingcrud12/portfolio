'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'

/**
 * Scène d'appareils de la hero.
 *
 * Un iPhone montre Flyxy, puis s'efface en montant pour laisser la place à un
 * ordinateur portable qui montre Root Academy : le mobile puis le web, les
 * deux faces du métier.
 *
 * La bascule suit le défilement quand la page est assez haute pour qu'on
 * puisse défiler. Tant que le site se résume à cette hero, il n'y a presque
 * rien à parcourir : la scène alterne alors d'elle-même, toutes les quatre
 * secondes et demie. Le choix est refait à chaque redimensionnement, donc la
 * scène passera au défilement sans rien changer ici dès que des sections
 * s'ajouteront sous la hero.
 *
 * La progression est écrite dans une variable CSS plutôt qu'en état React :
 * le défilement ne provoque aucun rendu, tout se joue dans le compositeur.
 */

/** Hauteur de défilement en dessous de laquelle on bascule en automatique. */
const SEUIL_DEFILEMENT = 320

/** Course sur laquelle la bascule se joue, en pixels de défilement. */
const COURSE = 420

export default function SceneAppareils() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const noeud = ref.current
    if (!noeud) return

    const poser = (valeur: number) =>
      noeud.style.setProperty('--scene', valeur.toFixed(3))

    // Réglage sobre : pas d'animation, on s'en tient au téléphone.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      poser(0)
      return
    }

    let minuteur: ReturnType<typeof setInterval> | null = null
    let enAttente = false
    let surDefilement: (() => void) | null = null

    const arreter = () => {
      if (minuteur) {
        clearInterval(minuteur)
        minuteur = null
      }
      if (surDefilement) {
        window.removeEventListener('scroll', surDefilement)
        surDefilement = null
      }
    }

    const demarrer = () => {
      arreter()

      const course = Math.min(
        COURSE,
        document.documentElement.scrollHeight - window.innerHeight,
      )

      if (course >= SEUIL_DEFILEMENT) {
        // Assez de hauteur : la scène suit le défilement.
        const majProgression = () => {
          enAttente = false
          poser(Math.min(1, Math.max(0, window.scrollY / course)))
        }

        surDefilement = () => {
          if (enAttente) return
          enAttente = true
          requestAnimationFrame(majProgression)
        }

        majProgression()
        window.addEventListener('scroll', surDefilement, { passive: true })
        return
      }

      // Page trop courte : alternance automatique.
      let versOrdinateur = false
      poser(0)
      minuteur = setInterval(() => {
        versOrdinateur = !versOrdinateur
        poser(versOrdinateur ? 1 : 0)
      }, 4500)
    }

    demarrer()
    window.addEventListener('resize', demarrer, { passive: true })
    return () => {
      arreter()
      window.removeEventListener('resize', demarrer)
    }
  }, [])

  return (
    <div ref={ref} className="scene mx-auto w-full max-w-lg">
      {/* iPhone — la capture porte déjà son châssis */}
      <div className="scene-phone w-[min(17rem,70vw)]">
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
      <div className="scene-laptop w-full">
        <div className="laptop-screen">
          <div className="relative aspect-[16/10] bg-surface">
            <div className="grid-paper absolute inset-0" />
            <p className="tag absolute inset-0 flex items-center justify-center text-center">
              Root Academy
              <br />
              capture à ajouter
            </p>
          </div>
        </div>
        <div className="laptop-base" />
        <p className="tag mt-5 text-center">Root Academy — Web</p>
      </div>
    </div>
  )
}
