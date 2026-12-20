import { Link } from 'react-router-dom'

/**
 * Lien de fin de page, en grand.
 *
 * Toutes les pages intérieures se terminent de la même façon : un surtitre,
 * la destination en gros, une flèche qui avance au survol. Une page qui ne
 * propose rien à la fin renvoie le lecteur à la barre de navigation, c'est-
 * à-dire nulle part.
 */
export default function LienSuivant({
  surtitre,
  titre,
  to,
}: {
  surtitre: string
  titre: string
  to: string
}) {
  return (
    <nav className="border-t border-line px-6 py-10 sm:px-10 sm:py-14">
      <div className="mx-auto max-w-[1400px]">
        <p className="tag">{surtitre}</p>
        <Link to={to} className="group mt-6 block">
          <div className="flex items-baseline justify-between gap-4 border-b border-line py-6 transition-transform duration-500 ease-out group-hover:translate-x-2 sm:gap-8">
            <span className="t-projet">{titre}</span>
            <span className="shrink-0 text-xl">→</span>
          </div>
        </Link>
      </div>
    </nav>
  )
}
