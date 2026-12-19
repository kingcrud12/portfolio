'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

import RichText from '@/components/RichText'
import type { Experience } from '@/sanity/types'

const MOIS = [
  'janv.', 'févr.', 'mars', 'avril', 'mai', 'juin',
  'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.',
]

function formatDate(iso?: string) {
  if (!iso) return null
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return `${MOIS[d.getMonth()]} ${d.getFullYear()}`
}

function periode(exp: Experience) {
  const debut = formatDate(exp.dateDebut)
  const fin = exp.dateFin ? formatDate(exp.dateFin) : "aujourd'hui"
  return exp.type === 'certification' ? debut : `${debut} — ${fin}`
}

const LIBELLE_TYPE: Record<Experience['type'], string> = {
  entreprise: 'Expérience',
  formation: 'Formation',
  certification: 'Certification',
}

const COULEUR_TYPE: Record<Experience['type'], string> = {
  entreprise: '#4ade80',
  formation: 'var(--color-tech)',
  certification: 'var(--color-human)',
}

/**
 * Frise antichronologique.
 * 1er niveau de lecture : période, intitulé, lieu et logo.
 * 2e niveau : le détail s'ouvre au clic (responsabilité, statut, missions, liens).
 */
export default function Frise({ experiences }: { experiences: Experience[] }) {
  const [ouvert, setOuvert] = useState<string | null>(null)

  return (
    <ol className="relative space-y-4 border-l border-(--color-border) pl-6 sm:pl-8">
      {experiences.map((exp) => {
        const estOuvert = ouvert === exp.slug
        const couleur = COULEUR_TYPE[exp.type]
        const aDetail =
          Boolean(exp.detail) ||
          Boolean(exp.responsabilite) ||
          Boolean(exp.realisations?.length) ||
          Boolean(exp.competences?.length)

        return (
          <li key={exp.slug} className="relative">
            {/* Point sur l'axe */}
            <span
              className="absolute top-6 -left-[1.6rem] h-2.5 w-2.5 rounded-full border-2 sm:-left-[2.1rem]"
              style={{ borderColor: couleur, backgroundColor: 'var(--color-bg)' }}
              aria-hidden
            />

            <div className="panel">
              {/* 1er niveau de lecture */}
              <div className="flex items-start gap-4 p-5">
                {exp.logoUrl ? (
                  exp.siteWeb ? (
                    <a
                      href={exp.siteWeb}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0"
                      aria-label={`Site de ${exp.lieu}`}
                    >
                      <Image
                        src={exp.logoUrl}
                        alt={exp.lieu}
                        width={48}
                        height={48}
                        className="h-12 w-12 rounded border border-(--color-border) bg-white object-contain p-1"
                      />
                    </a>
                  ) : (
                    <Image
                      src={exp.logoUrl}
                      alt={exp.lieu}
                      width={48}
                      height={48}
                      className="h-12 w-12 shrink-0 rounded border border-(--color-border) bg-white object-contain p-1"
                    />
                  )
                ) : (
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded border border-(--color-border) text-sm"
                    style={{ color: couleur }}
                  >
                    {exp.lieu?.[0]?.toUpperCase() ?? '·'}
                  </span>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span
                      className="text-[10px] font-semibold tracking-[0.18em] uppercase"
                      style={{ color: couleur }}
                    >
                      {LIBELLE_TYPE[exp.type]}
                    </span>
                    <span className="text-[11px] tracking-[0.1em] uppercase text-(--color-muted)">
                      {periode(exp)}
                    </span>
                    {exp.statut && (
                      <span className="rounded border border-(--color-border) px-1.5 py-0.5 text-[10px] tracking-[0.12em] uppercase text-(--color-muted) capitalize">
                        {exp.statut}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-1.5 font-semibold">{exp.intitule}</h3>
                  <p className="text-sm text-(--color-muted)">
                    {exp.siteWeb ? (
                      <a
                        href={exp.siteWeb}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-(--color-accent)"
                      >
                        {exp.lieu}
                      </a>
                    ) : (
                      exp.lieu
                    )}
                  </p>

                  {aDetail && (
                    <button
                      type="button"
                      onClick={() => setOuvert(estOuvert ? null : exp.slug)}
                      aria-expanded={estOuvert}
                      className="mt-3 text-xs text-(--color-accent) hover:underline"
                    >
                      {estOuvert ? '− Masquer le détail' : '+ Voir le détail'}
                    </button>
                  )}
                </div>
              </div>

              {/* 2e niveau de lecture */}
              {estOuvert && (
                <div className="border-t border-(--color-border) p-5">
                  {exp.responsabilite && (
                    <p className="mb-4 text-sm">
                      <span className="text-[11px] tracking-[0.1em] uppercase tracking-widest text-(--color-muted) uppercase">
                        Responsabilité
                      </span>
                      <br />
                      <span className="text-(--color-prose)">{exp.responsabilite}</span>
                    </p>
                  )}

                  <RichText value={exp.detail} />

                  {exp.realisations?.length ? (
                    <div className="mt-5">
                      <p className="text-[11px] tracking-[0.1em] uppercase tracking-widest text-(--color-muted) uppercase">
                        Réalisations rattachées
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {exp.realisations.map((r) => (
                          <li key={r.slug}>
                            <Link
                              href={`/realisations/${r.slug}`}
                              className="rounded border border-(--color-border) px-2.5 py-1 text-xs transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
                            >
                              {r.titre}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {exp.competences?.length ? (
                    <div className="mt-4">
                      <p className="text-[11px] tracking-[0.1em] uppercase tracking-widest text-(--color-muted) uppercase">
                        Compétences rattachées
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {exp.competences.map((c) => (
                          <li key={c.slug}>
                            <Link
                              href={`/competences/${c.slug}`}
                              className="rounded border border-(--color-border) px-2.5 py-1 text-xs transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
                            >
                              {c.titre}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              )}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
