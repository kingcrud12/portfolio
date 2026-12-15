import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import RichText from '@/components/RichText'
import { getRealisation, getRealisations } from '@/lib/content'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const realisations = await getRealisations()
  return realisations.map((r) => ({ slug: r.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const realisation = await getRealisation(slug)
  if (!realisation) return {}
  return { title: realisation.titre, description: realisation.descriptifCourt }
}

/**
 * Article de réalisation structuré selon les 7 notions de la grille.
 * Se termine par la liste des compétences rattachées (navigation circulaire).
 */
export default async function PageRealisation({ params }: Props) {
  const { slug } = await params
  const [realisation, toutes] = await Promise.all([
    getRealisation(slug),
    getRealisations(),
  ])

  if (!realisation) notFound()

  const voisines = toutes.filter((r) => r.slug !== slug)

  const sections = [
    { id: 'presentation', titre: 'La présentation du projet', contenu: realisation.presentation },
    { id: 'objectifs', titre: 'Objectifs, contexte, enjeu et risques', contenu: realisation.objectifs },
    { id: 'etapes', titre: 'Les étapes — ce que j’ai fait', contenu: realisation.etapes },
    { id: 'acteurs', titre: 'Les acteurs et les interactions', contenu: realisation.acteurs },
    { id: 'resultats', titre: 'Les résultats', contenu: realisation.resultats },
    { id: 'lendemains', titre: 'Les lendemains du projet', contenu: realisation.lendemains },
    { id: 'regard', titre: 'Mon regard critique', contenu: realisation.regardCritique },
  ]

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <div className="lg:grid lg:grid-cols-[1fr_240px] lg:gap-12">
        <article className="max-w-3xl">
          <nav aria-label="Fil d’Ariane" className="font-mono text-xs text-(--color-muted)">
            <Link href="/realisations" className="hover:text-(--color-accent)">
              Réalisations
            </Link>
            {realisation.periode && (
              <>
                <span className="mx-2">/</span>
                <span>{realisation.periode}</span>
              </>
            )}
          </nav>

          <header className="mt-5 border-b border-(--color-border) pb-8">
            <h1 className="text-3xl font-bold sm:text-4xl">{realisation.titre}</h1>
            <p className="mt-4 text-lg leading-relaxed text-(--color-muted)">
              {realisation.descriptifCourt}
            </p>

            {realisation.technologies?.length ? (
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {realisation.technologies.map((t) => (
                  <li
                    key={t}
                    className="rounded border border-(--color-border) px-2.5 py-1 font-mono text-[11px] text-(--color-tech)"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            ) : null}

            {/* Le lecteur doit pouvoir aller voir la réalisation, pas seulement en lire le récit. */}
            {realisation.liens?.length ? (
              <ul className="mt-5 flex flex-wrap gap-2">
                {realisation.liens.map((lien) => (
                  <li key={lien.url}>
                    <a
                      href={lien.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-(--color-border) px-3.5 py-1.5 text-[13px] text-(--color-muted) transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
                    >
                      {lien.libelle}
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden
                      >
                        <path d="M7 17 17 7M9 7h8v8" />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </header>

          {realisation.imageUrl && (
            <Image
              src={realisation.imageUrl}
              alt={realisation.titre}
              width={1200}
              height={675}
              className="mt-8 w-full rounded-lg border border-(--color-border) object-cover"
            />
          )}

          <div className="mt-12 space-y-14">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-28">
                <h2 className="mb-4 flex items-baseline gap-3 text-2xl font-bold">
                  <span className="font-mono text-sm text-(--color-accent)">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {s.titre}
                </h2>
                <RichText value={s.contenu} />
              </section>
            ))}
          </div>

          {/* Navigation circulaire : compétences rattachées */}
          <section className="mt-16 border-t border-(--color-border) pt-8">
            <h2 className="font-mono text-sm tracking-widest text-(--color-accent) uppercase">
              Compétences mobilisées dans cette réalisation
            </h2>
            {realisation.competences?.length ? (
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {realisation.competences.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/competences/${c.slug}`}
                      className="flex items-center justify-between gap-3 rounded-lg border border-(--color-border) bg-(--color-surface) p-4 transition-colors hover:border-(--color-accent)"
                    >
                      <span className="text-sm font-medium">{c.titre}</span>
                      <span
                        className="shrink-0 font-mono text-[10px] tracking-wider uppercase"
                        style={{
                          color: c.domaine === 'technique' ? 'var(--color-tech)' : 'var(--color-human)',
                        }}
                      >
                        {c.domaine === 'technique' ? 'Tech' : 'Humaine'}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm text-(--color-muted)">
                Rattachez des compétences à cette réalisation dans Sanity Studio.
              </p>
            )}
          </section>
        </article>

        {/* Sous-menu latéral : accès direct aux autres réalisations */}
        <aside className="mt-16 hidden lg:mt-0 lg:block">
          <div className="sticky top-28">
            <p className="font-mono text-[11px] tracking-widest text-(--color-muted) uppercase">
              Autres réalisations
            </p>
            <ul className="mt-4 space-y-1">
              {voisines.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/realisations/${r.slug}`}
                    className="block py-1 text-sm text-(--color-muted) transition-colors hover:text-(--color-accent)"
                  >
                    {r.titre}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/realisations"
              className="mt-4 inline-block font-mono text-xs text-(--color-accent) hover:underline"
            >
              Toutes les réalisations →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  )
}
