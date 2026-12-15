import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import EnTetePage from '@/components/EnTetePage'
import { getRealisations } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Réalisations',
  description: 'Les projets que j’ai menés, décrits en détail.',
}

export default async function PageRealisations() {
  const realisations = await getRealisations()

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <EnTetePage
        surtitre="Réalisations"
        titre={`${realisations.length} projets menés de bout en bout`}
        chapeau="Chaque projet est décrit dans une page dédiée : contexte, étapes, acteurs, résultats et regard critique."
      />

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {realisations.map((r, i) => (
          <Link
            key={r.slug}
            href={`/realisations/${r.slug}`}
            className="carte group flex flex-col overflow-hidden"
          >
            <div className="relative">
              {r.imageUrl ? (
                <Image
                  src={r.imageUrl}
                  alt={r.titre}
                  width={800}
                  height={450}
                  className="aspect-video w-full border-b border-(--color-border) object-cover"
                />
              ) : (
                <div className="grid-bg flex aspect-video w-full items-center justify-center border-b border-(--color-border)">
                  <span className="font-mono text-4xl font-semibold text-(--color-border-fort)">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
              )}
              {r.periode && (
                <span className="absolute top-3 left-3 rounded-full bg-(--color-bg)/85 px-2.5 py-1 font-mono text-[11px] text-(--color-text) backdrop-blur-sm">
                  {r.periode}
                </span>
              )}
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h2 className="text-lg font-semibold transition-colors group-hover:text-(--color-accent)">
                {r.titre}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-(--color-muted)">
                {r.descriptifCourt}
              </p>

              {r.technologies?.length ? (
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {r.technologies.map((t) => (
                    <li key={t} className="puce">
                      {t}
                    </li>
                  ))}
                </ul>
              ) : null}

              {r.competences?.length ? (
                <p className="mt-4 border-t border-(--color-border) pt-3 font-mono text-[11px] text-(--color-muted)">
                  {r.competences.length} compétences mobilisées
                </p>
              ) : null}
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
