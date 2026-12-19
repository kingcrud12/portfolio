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
      <header className="max-w-3xl">
        <p className="eyebrow">Réalisations</p>
        <h1 className="display display-lg mt-5">
          {realisations.length} projets menés de bout en bout
        </h1>
        <p className="lede mt-6">
          Chaque projet est décrit dans une page dédiée : contexte, étapes, acteurs,
          résultats et regard critique.
        </p>
      </header>

      {/* Liste pleine largeur plutôt que grille de vignettes : sans visuel de
          projet dans le CMS, une grille n'afficherait que des cadres vides. Le
          titre fait l'image, et la ligne entière devient la cible du clic. */}
      <div className="mt-14">
        {realisations.map((r, i) => (
          <Link key={r.slug} href={`/realisations/${r.slug}`} className="row-link group">
            <span className="flex min-w-0 flex-1 items-baseline gap-5 sm:gap-8">
              <span className="eyebrow shrink-0 tabular-nums">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="min-w-0">
                {r.periode && <span className="eyebrow block">{r.periode}</span>}
                <span className="display display-md mt-2 block">{r.titre}</span>
                <span className="mt-3 block max-w-2xl text-sm leading-relaxed text-(--color-muted)">
                  {r.descriptifCourt}
                </span>

                {r.technologies?.length ? (
                  <span className="mt-4 flex flex-wrap gap-1.5">
                    {r.technologies.map((t) => (
                      <span
                        key={t}
                        className="border border-(--color-border) px-2 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-(--color-muted) uppercase"
                      >
                        {t}
                      </span>
                    ))}
                  </span>
                ) : null}

                {r.competences?.length ? (
                  <span className="mt-3 block text-[11px] tracking-[0.12em] text-(--color-muted) uppercase">
                    {r.competences.length} compétences mobilisées
                  </span>
                ) : null}
              </span>
            </span>

            {r.imageUrl ? (
              <Image
                src={r.imageUrl}
                alt={r.titre}
                width={220}
                height={140}
                className="hidden h-[140px] w-[220px] shrink-0 object-cover grayscale transition-[filter] duration-300 group-hover:grayscale-0 lg:block"
              />
            ) : (
              <span className="row-arrow shrink-0 text-xl" aria-hidden>
                →
              </span>
            )}
          </Link>
        ))}
        <div className="border-t border-(--color-border)" />
      </div>
    </div>
  )
}
