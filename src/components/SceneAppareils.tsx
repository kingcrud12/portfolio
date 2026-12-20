import { useEffect, useState } from 'react'

/**
 * Scène de la hero.
 *
 * Trois vues se relaient en continu : l'iPhone qui montre Flyxy,
 * l'ordinateur qui montre Root Academy, et le portrait. Les deux premières
 * disent ce que je livre, la troisième dit qui le livre.
 *
 * Le portrait est posé sans cadre ni fond : son détourage a été dégraissé —
 * frange du fond d'origine retirée, bord érodé de deux pixels puis adouci —
 * pour qu'aucun liseré clair ne trahisse la découpe sur le crème.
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
        return (i + 1) % 3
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
        <img
          src="/images/flyxy-carte.png"
          alt="Flyxy : carte des prochains départs, sur iPhone"
          width={620}
          height={1260}
          fetchPriority="high"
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
          <img
            src="/images/root_academy.jpg"
            alt="Root Academy : catalogue des formations les plus suivies"
            width={3009}
            height={1573}
            loading="lazy"
            className="block h-auto w-full"
          />
        </div>
        <div className="laptop-base" />
        <p className="tag mt-5 text-center">Root Academy — Web</p>
      </div>


      {/* 3. Portrait : aucun châssis, c'est une silhouette posée sur le crème */}
      <div
        className="stage-item w-[min(21rem,78vw)] justify-self-center self-end"
        data-etat={etat(2)}
        aria-hidden={etat(2) !== 'actif'}
      >
        {/* La photo s'arrête net en bas du buste. Un filet posé sous elle
            transforme cette coupe en ligne de sol : la silhouette se tient
            sur un trait, ce qui est un parti pris de mise en page, au lieu
            de donner l'impression d'une image tronquée. */}
        <img
          src="/images/moi-detoure.webp"
          alt="Yann Dipita"
          width={1100}
          height={1326}
          loading="lazy"
          className="block h-auto w-full border-b border-line"
        />
        <p className="tag mt-5 text-center">Yann Dipita — Paris</p>
      </div>
    </div>
  )
}
