import type { Metadata } from 'next'
import Image from 'next/image'

import EnTetePage from '@/components/EnTetePage'
import { getProfil } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Mes coordonnées pour me joindre.',
}

export default async function PageContact() {
  const profil = await getProfil()

  const coordonnees = [
    profil.email && {
      label: 'Email',
      valeur: profil.email,
      href: `mailto:${profil.email}`,
    },
    profil.telephone && {
      label: 'Téléphone',
      valeur: profil.telephone,
      href: `tel:${profil.telephone.replace(/\s/g, '')}`,
    },
    profil.linkedin && {
      label: 'LinkedIn',
      valeur: profil.linkedin.replace(/^https?:\/\/(www\.)?/, ''),
      href: profil.linkedin,
    },
    profil.github && {
      label: 'GitHub',
      valeur: profil.github.replace(/^https?:\/\/(www\.)?/, ''),
      href: profil.github,
    },
  ].filter(Boolean) as { label: string; valeur: string; href: string }[]

  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <EnTetePage
        surtitre="Contact"
        titre="Me joindre"
        chapeau="Une question, une proposition de collaboration ou un projet à discuter : voici comment me contacter directement."
      />

      <div className="carte mt-12 p-6 sm:p-8">
        <div className="flex items-center gap-4 border-b border-(--color-border) pb-6">
          {profil.photoUrl ? (
            <Image
              src={profil.photoUrl}
              alt={`${profil.prenom} ${profil.nom}`}
              width={64}
              height={64}
              className="h-16 w-16 rounded-full border border-(--color-border) object-cover"
            />
          ) : (
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-(--color-border) bg-(--color-surface-2) font-mono text-(--color-accent)">
              {profil.prenom?.[0]}
              {profil.nom?.[0]}
            </span>
          )}
          <div>
            <p className="font-display text-lg font-semibold">
              {profil.prenom} {profil.nom}
            </p>
            <p className="font-mono text-sm text-(--color-muted)">{profil.titre}</p>
            {profil.ville && (
              <p className="mt-0.5 text-sm text-(--color-muted)">{profil.ville}</p>
            )}
          </div>
        </div>

        <dl className="mt-6 grid gap-5 sm:grid-cols-2">
          {coordonnees.map((c) => (
            <div key={c.label}>
              <dt className="font-mono text-[11px] tracking-widest text-(--color-muted) uppercase">
                {c.label}
              </dt>
              <dd className="mt-1">
                <a
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="text-sm break-all text-(--color-text) transition-colors hover:text-(--color-accent)"
                >
                  {c.valeur}
                </a>
              </dd>
            </div>
          ))}
        </dl>

        {profil.email && (
          <a href={`mailto:${profil.email}`} className="bouton bouton-principal mt-8">
            Envoyer un message
          </a>
        )}
      </div>
    </div>
  )
}
