import { Link } from 'react-router-dom'

import { profil } from '@/content'

/**
 * Pied de page : la dernière occasion d'être joignable. Le nom en grand, les
 * coordonnées réelles, rien de décoratif.
 */
export default function Footer() {
  const annee = new Date().getFullYear()

  return (
    <footer className="mt-(--spacing-section) border-t border-line">
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <p className="t2">
          {profil.prenom} {profil.nom}
        </p>

        <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-3">
          <div>
            <p className="tag">Métier</p>
            <p className="mt-2 text-sm text-prose">{profil.titre}</p>
            {profil.ville && <p className="text-sm text-mute">{profil.ville}</p>}
          </div>

          <div>
            <p className="tag">Me joindre</p>
            {profil.email && (
              <a
                href={`mailto:${profil.email}`}
                className="mt-2 block text-sm text-prose transition-colors hover:text-accent"
              >
                {profil.email}
              </a>
            )}
            {profil.telephone && (
              <p className="text-sm text-mute">{profil.telephone}</p>
            )}
          </div>

          <div>
            <p className="tag">Parcourir</p>
            <Link
              to="/styleguide"
              className="mt-2 block text-sm text-prose transition-colors hover:text-accent"
            >
              Système de design
            </Link>
          </div>
        </div>

        <p className="tag mt-12">© {annee} — site conçu et développé par ses soins</p>
      </div>
    </footer>
  )
}
