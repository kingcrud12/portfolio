import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import RichText from '@/components/RichText'
import { getCompetence, getCompetences } from '@/lib/content'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const competences = await getCompetences()
  return competences.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const competence = await getCompetence(slug)
  if (!competence) return {}
  return { title: competence.titre, description: competence.resume }
}

/**
 * Article de compétence structuré selon les 4 notions de la grille :
 * définition, éléments de preuve, autocritique, évolution.
 * Se termine par la liste des réalisations rattachées (navigation circulaire).
 */
export default async function PageCompetence({ params }: Props) {
  const { slug } = await params
  const [competence, toutes] = await Promise.all([getCompetence(slug), getCompetences()])

  if (!competence) notFound()

  const estTechnique = competence.domaine === 'technique'
  const couleur = estTechnique ? 'var(--color-tech)' : 'var(--color-human)'
  const voisines = toutes.filter((c) => c.slug !== slug).slice(0, 6)

  const autocritique = [
    { titre: 'Mon niveau de maîtrise', texte: competence.niveauMaitrise },
    { titre: 'Sa place dans mon profil', texte: competence.placeDansProfil },
    { titre: 'Ma vitesse d’acquisition', texte: competence.vitesseAcquisition },
    { titre: 'Mon recul sur la compétence', texte: competence.recul },
  ].filter((b) => b.texte)

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <div className="lg:grid lg:grid-cols-[1fr_240px] lg:gap-12">
        <article className="max-w-3xl">
          <nav aria-label="Fil d’Ariane" className="font-mono text-xs text-(--color-muted)">
            <Link href="/competences" className="hover:text-(--color-accent)">
              Compétences
            </Link>
            <span className="mx-2">/</span>
            <span style={{ color: couleur }}>
              {estTechnique ? 'Technique' : 'Humaine'}
            </span>
          </nav>

          <header className="mt-5 border-b border-(--color-border) pb-8">
            <h1 className="text-3xl font-bold sm:text-4xl">{competence.titre}</h1>
            <p className="mt-4 text-lg leading-relaxed text-(--color-muted)">
              {competence.resume}
            </p>

            <div className="mt-6 flex items-center gap-4">
              <div className="h-1.5 w-40 rounded-full bg-(--color-surface-2)">
                <div
                  className="h-1.5 rounded-full"
                  style={{ width: `${competence.niveau}%`, backgroundColor: couleur }}
                />
              </div>
              <span className="font-mono text-xs text-(--color-muted)">
                {competence.niveau}/100
              </span>
            </div>
          </header>

          <div className="mt-12 space-y-14">
            {/* 1. Définition */}
            <section id="definition" className="scroll-mt-28">
              <h2 className="mb-4 flex items-baseline gap-3 text-2xl font-bold">
                <span className="font-mono text-sm text-(--color-accent)">01</span>
                Ma définition
              </h2>
              <RichText value={competence.definition} />
            </section>

            {/* 2. Éléments de preuve */}
            {competence.anecdotes?.length ? (
              <section id="preuves" className="scroll-mt-28">
                <h2 className="mb-4 flex items-baseline gap-3 text-2xl font-bold">
                  <span className="font-mono text-sm text-(--color-accent)">02</span>
                  Mes éléments de preuve
                </h2>

                <div className="space-y-8">
                  {competence.anecdotes.map((a, i) => (
                    <article
                      key={a.titre + i}
                      className="rounded-lg border border-(--color-border) bg-(--color-surface) p-6"
                    >
                      <h3 className="text-lg font-semibold">{a.titre}</h3>
                      <div className="mt-3">
                        <RichText value={a.recit} />
                      </div>

                      <dl className="mt-5 grid gap-4 border-t border-(--color-border) pt-5 sm:grid-cols-2">
                        <div>
                          <dt className="font-mono text-[11px] tracking-widest text-(--color-accent) uppercase">
                            Résultat
                          </dt>
                          <dd className="mt-1.5 text-sm leading-relaxed text-(--color-prose)">
                            {a.resultat}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono text-[11px] tracking-widest text-(--color-accent) uppercase">
                            Ma valeur ajoutée
                          </dt>
                          <dd className="mt-1.5 text-sm leading-relaxed text-(--color-prose)">
                            {a.valeurAjoutee}
                          </dd>
                        </div>
                      </dl>

                      {/* Lien vers la réalisation évoquée : exigé par la grille */}
                      {a.realisation && (
                        <Link
                          href={`/realisations/${a.realisation.slug}`}
                          className="mt-5 inline-flex items-center gap-2 font-mono text-sm text-(--color-accent) hover:underline"
                        >
                          → Voir la réalisation : {a.realisation.titre}
                        </Link>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            ) : null}

            {/* 3. Autocritique */}
            {autocritique.length > 0 && (
              <section id="autocritique" className="scroll-mt-28">
                <h2 className="mb-4 flex items-baseline gap-3 text-2xl font-bold">
                  <span className="font-mono text-sm text-(--color-accent)">03</span>
                  Mon autocritique
                </h2>
                <div className="space-y-6">
                  {autocritique.map((bloc) => (
                    <div key={bloc.titre}>
                      <h3 className="font-mono text-sm font-semibold text-(--color-text)">
                        {bloc.titre}
                      </h3>
                      <p className="mt-1.5 leading-relaxed text-(--color-prose)">{bloc.texte}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 4. Évolution */}
            <section id="evolution" className="scroll-mt-28">
              <h2 className="mb-4 flex items-baseline gap-3 text-2xl font-bold">
                <span className="font-mono text-sm text-(--color-accent)">04</span>
                Mon évolution dans cette compétence
              </h2>
              {competence.objectif && (
                <div className="mb-6">
                  <h3 className="font-mono text-sm font-semibold">
                    Le niveau visé à moyen terme
                  </h3>
                  <p className="mt-1.5 leading-relaxed text-(--color-prose)">
                    {competence.objectif}
                  </p>
                </div>
              )}
              {competence.formations && (
                <div>
                  <h3 className="mb-2 font-mono text-sm font-semibold">
                    Mes formations et autoformations
                  </h3>
                  <RichText value={competence.formations} />
                </div>
              )}
            </section>
          </div>

          {/* Navigation circulaire : réalisations rattachées */}
          <section className="mt-16 border-t border-(--color-border) pt-8">
            <h2 className="font-mono text-sm tracking-widest text-(--color-accent) uppercase">
              Réalisations rattachées à cette compétence
            </h2>
            {competence.realisations?.length ? (
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {competence.realisations.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/realisations/${r.slug}`}
                      className="block rounded-lg border border-(--color-border) bg-(--color-surface) p-4 text-sm font-medium transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
                    >
                      {r.titre}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm text-(--color-muted)">
                Rattachez des réalisations à cette compétence dans Sanity Studio.
              </p>
            )}
          </section>
        </article>

        {/* Sous-menu latéral : accès direct aux autres compétences */}
        <aside className="mt-16 hidden lg:mt-0 lg:block">
          <div className="sticky top-28">
            <p className="font-mono text-[11px] tracking-widest text-(--color-muted) uppercase">
              Autres compétences
            </p>
            <ul className="mt-4 space-y-1">
              {voisines.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/competences/${c.slug}`}
                    className="block py-1 text-sm text-(--color-muted) transition-colors hover:text-(--color-accent)"
                  >
                    {c.titre}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/competences"
              className="mt-4 inline-block font-mono text-xs text-(--color-accent) hover:underline"
            >
              Toutes les compétences →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  )
}
