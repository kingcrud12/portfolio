import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { getRealisations } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Réalisations',
  description: 'Les projets que j’ai menés, décrits en détail.',
}

export default async function PageRealisations() {
  const realisations = await getRealisations()

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <header className="max-w-2xl">
        <p className="font-mono text-xs tracking-widest text-(--color-accent) uppercase">
          Réalisations
        </p>
        <h1 className="mt-4 text-3xl font-bold sm:text-4xl">
          {realisations.length} projets menés de bout en bout
        </h1>
        <p className="mt-4 leading-relaxed text-(--color-muted)">
          Chaque projet est décrit dans une page dédiée : contexte, étapes, acteurs,
          résultats et regard critique.
        </p>
      </header>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {realisations.map((r, i) => (
          <Link
            key={r.slug}
            href={`/realisations/${r.slug}`}
            className="group flex flex-col overflow-hidden rounded-lg border border-(--color-border) bg-(--color-surface) transition-colors hover:border-(--color-accent)"
          >
            {r.imageUrl ? (
              <Image
                src={r.imageUrl}
                alt={r.titre}
                width={800}
                height={450}
                className="aspect-video w-full object-cover"
              />
            ) : (
              <div className="grid-bg flex aspect-video w-full items-center justify-center border-b border-(--color-border)">
                <span className="font-mono text-3xl font-bold text-(--color-border)">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
            )}

            <div className="flex flex-1 flex-col p-6">
              {r.periode && (
                <span className="font-mono text-[11px] text-(--color-muted)">
                  {r.periode}
                </span>
              )}
              <h2 className="mt-1.5 text-lg font-semibold transition-colors group-hover:text-(--color-accent)">
                {r.titre}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-(--color-muted)">
                {r.descriptifCourt}
              </p>

              {r.technologies?.length ? (
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {r.technologies.map((t) => (
                    <li
                      key={t}
                      className="rounded border border-(--color-border) px-2 py-0.5 font-mono text-[10px] text-(--color-muted)"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              ) : null}

              {r.competences?.length ? (
                <p className="mt-3 font-mono text-[11px] text-(--color-muted)">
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
