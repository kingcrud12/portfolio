import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

import { profil } from '@/content'

/**
 * Barre de navigation.
 *
 * Sur écran large, le nom occupe l'extrémité gauche et les entrées
 * l'extrémité droite : rien au centre, la ligne reste lisible d'un coup
 * d'œil. L'entrée de la page courante est marquée, discrètement, par la
 * couleur de l'encre.
 *
 * Sous 48 rem, les quatre entrées et le nom ne tiennent plus sur une ligne.
 * Elles passent alors derrière un bouton et se déploient en plein écran, en
 * grand : un menu de téléphone est un écran à part entière, pas une barre
 * rétrécie. Le défilement de la page est suspendu tant qu'il est ouvert, la
 * touche d'échappement le ferme et rend le focus au bouton, et un changement
 * d'adresse le referme de lui-même.
 */
const liens = [
  { to: '/projets/tickeazy', label: 'Travaux', racine: '/projets' },
  { to: '/competences', label: 'Compétences', racine: '/competences' },
  { to: '/a-propos', label: 'À propos', racine: '/a-propos' },
  { to: '/contact', label: 'Contact', racine: '/contact' },
]

export default function Header() {
  const [defile, setDefile] = useState(false)
  const [ouvert, setOuvert] = useState(false)
  const { pathname, hash } = useLocation()
  const bouton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const auDefilement = () => setDefile(window.scrollY > 4)
    auDefilement()
    window.addEventListener('scroll', auDefilement, { passive: true })
    return () => window.removeEventListener('scroll', auDefilement)
  }, [])

  // Le menu ne survit pas à une navigation : on vient d'arriver ailleurs, il
  // n'a plus rien à proposer.
  useEffect(() => {
    setOuvert(false)
  }, [pathname, hash])

  // Pendant l'ouverture : plus de défilement derrière le panneau, et la touche
  // d'échappement referme. Sans le blocage, le doigt fait défiler la page sous
  // un menu qui, lui, ne bouge pas.
  useEffect(() => {
    if (!ouvert) return

    const auClavier = (evenement: KeyboardEvent) => {
      if (evenement.key === 'Escape') {
        setOuvert(false)
        bouton.current?.focus()
      }
    }

    document.addEventListener('keydown', auClavier)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', auClavier)
      document.body.style.overflow = ''
    }
  }, [ouvert])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          // Le panneau ouvert est opaque : la barre qui le surmonte doit
          // l'être aussi, sinon le titre de la page transparaît par-dessus.
          ouvert ? 'bg-paper' : 'bg-paper/90 backdrop-blur-md'
        } ${defile && !ouvert ? 'border-b border-line' : 'border-b border-transparent'}`}
      >
        <div className="flex h-16 items-center justify-between gap-6 px-6 sm:px-10">
          {/* Extrémité gauche : le nom, seul */}
          <Link to="/" className="t4 transition-colors hover:text-accent">
            {profil.prenom} {profil.nom}
          </Link>

          {/* Extrémité droite, écran large : les quatre entrées */}
          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-2 md:flex"
          >
            {liens.map((lien) => (
              <Link
                key={lien.racine}
                to={lien.to}
                aria-current={pathname.startsWith(lien.racine) ? 'page' : undefined}
                className="nav-lien px-3 py-2"
              >
                {lien.label}
              </Link>
            ))}
          </nav>

          {/* Extrémité droite, téléphone : le bouton */}
          <button
            ref={bouton}
            type="button"
            onClick={() => setOuvert((etat) => !etat)}
            aria-expanded={ouvert}
            aria-controls="menu-navigation"
            aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'}
            data-ouvert={ouvert || undefined}
            className="burger flex md:hidden"
          >
            <span className="burger-trait" />
            <span className="burger-trait" />
          </button>
        </div>
      </header>

      {/* Le panneau. Il reste dans le document pour que son ouverture et sa
          fermeture s'animent toutes les deux ; fermé, il est rendu inerte,
          donc invisible au clavier comme aux lecteurs d'écran.

          Il est frère de la barre, et non son enfant : le flou d'arrière-plan
          de celle-ci ferait d'elle le bloc conteneur de tout descendant fixe,
          et le panneau n'occuperait alors que les 64 px de la barre. */}
      <div
        id="menu-navigation"
        inert={!ouvert}
        data-ouvert={ouvert || undefined}
        className="menu-panneau fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-paper md:hidden"
      >
        <nav
          aria-label="Navigation principale"
          className="flex min-h-full flex-col px-6 pt-6 pb-10"
        >
          <ul className="border-t border-line">
            {liens.map((lien, rang) => (
              <li key={lien.racine} className="border-b border-line">
                <Link
                  to={lien.to}
                  aria-current={pathname.startsWith(lien.racine) ? 'page' : undefined}
                  onClick={() => setOuvert(false)}
                  className="menu-entree flex items-baseline justify-between gap-4 py-6"
                  style={{ transitionDelay: ouvert ? `${80 + rang * 55}ms` : '0ms' }}
                >
                  <span className="menu-lien">{lien.label}</span>
                  <span className="tag shrink-0">{String(rang + 1).padStart(2, '0')}</span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Le menu ne se termine pas sur un cul-de-sac : l'adresse y est,
              c'est la seule action que le site demande. */}
          <div
            className="menu-entree mt-auto pt-10"
            style={{ transitionDelay: ouvert ? '320ms' : '0ms' }}
          >
            <p className="tag">Écrire</p>
            <a
              href={`mailto:${profil.email}`}
              className="mt-2 block text-lg break-all text-ink transition-colors hover:text-accent"
            >
              {profil.email}
            </a>
          </div>
        </nav>
      </div>
    </>
  )
}
