import { Link } from 'react-router-dom'

import HeureLocale from '@/components/HeureLocale'
import { profil } from '@/content'

/**
 * Pied de page.
 *
 * Trois colonnes de métadonnées — version, heure locale, réseaux — et le nom
 * en grand. L'heure locale n'est pas un gadget : elle dit à un interlocuteur
 * étranger s'il est raisonnable d'appeler maintenant.
 */
const VERSION_ANNEE = 2026
const VERSION_NOM = 'Édition 1'

export default function Footer() {
  const reseaux = (profil.reseaux ?? []).filter((r) => r.url.trim() !== '')

  return (
    <footer className="border-t border-line px-6 py-14 sm:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <p className="tag">Version</p>
            <p className="mt-3 text-sm text-prose">
              {VERSION_ANNEE} © {VERSION_NOM}
            </p>
          </div>

          <div>
            <p className="tag">Heure locale</p>
            <p className="mt-3 text-sm text-prose">
              <HeureLocale />
            </p>
          </div>

          <div>
            <p className="tag">Réseaux</p>
            {reseaux.length > 0 ? (
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                {reseaux.map((reseau) => (
                  <li key={reseau.nom}>
                    <a
                      href={reseau.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-prose underline-offset-4 transition-colors hover:text-accent hover:underline"
                    >
                      {reseau.nom}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <a
                href={`mailto:${profil.email}`}
                className="mt-3 block text-sm text-prose underline-offset-4 transition-colors hover:text-accent hover:underline"
              >
                {profil.email}
              </a>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-end justify-between gap-6 border-t border-line pt-8">
          <p className="t2">
            {profil.prenom} {profil.nom}
          </p>
          <Link
            to="/styleguide"
            className="tag transition-colors hover:text-ink"
          >
            Système de design
          </Link>
        </div>
      </div>
    </footer>
  )
}
