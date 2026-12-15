import Image from 'next/image'
import Link from 'next/link'

import { getCompetences, getProfil, getRealisations } from '@/lib/content'

export default async function Accueil() {
  const [profil, competences, realisations] = await Promise.all([
    getProfil(),
    getCompetences(),
    getRealisations(),
  ])

  const techniques = competences.filter((c) => c.domaine === 'technique')
  const humaines = competences.filter((c) => c.domaine === 'humaine')

  // Les six compétences les mieux maîtrisées plutôt que les six premières :
  // la page d'accueil montre les points forts, pas l'ordre de saisie.
  const enAvant = [...competences].sort((a, b) => b.niveau - a.niveau).slice(0, 6)

  const reperes = [
    { valeur: competences.length, label: 'compétences' },
    { valeur: techniques.length, label: 'techniques', couleur: 'var(--color-tech)' },
    { valeur: humaines.length, label: 'humaines', couleur: 'var(--color-human)' },
    { valeur: realisations.length, label: 'réalisations' },
  ]

  return (
    <>
      {/* Bandeau d'accueil */}
      <section className="grid-bg border-b border-(--color-border)">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.45fr_1fr] md:py-24">
          <div>
            <p className="surtitre">{profil.titre}</p>
            <h1 className="mt-5 font-display text-[2.5rem] leading-[1.05] font-bold tracking-tight sm:text-6xl">
              {profil.prenom}{' '}
              <span className="text-(--color-muted)">{profil.nom}</span>
            </h1>
            {profil.accroche && (
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-(--color-prose)">
                {profil.accroche}
              </p>
            )}

            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/presentation" className="bouton bouton-principal">
                Lire ma présentation
              </Link>
              <Link href="/realisations" className="bouton bouton-secondaire">
                Voir mes réalisations
              </Link>
            </div>

            {/* Repères chiffrés : ce que contient le site, en un coup d'œil. */}
            <dl className="mt-12 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-(--color-border) bg-(--color-border) sm:grid-cols-4">
              {reperes.map((s) => (
                <div key={s.label} className="bg-(--color-bg) px-4 py-3.5">
                  <dt className="font-mono text-[11px] tracking-wider text-(--color-muted) uppercase">
                    {s.label}
                  </dt>
                  <dd
                    className="mt-1 font-mono text-2xl font-semibold"
                    style={{ color: s.couleur ?? 'var(--color-text)' }}
                  >
                    {s.valeur}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Photo : présente aussi sur la page d'accueil */}
          <div className="justify-self-center md:justify-self-end">
            {profil.photoUrl ? (
              <Image
                src={profil.photoUrl}
                alt={`${profil.prenom} ${profil.nom}`}
                width={320}
                height={400}
                priority
                className="w-56 rounded-2xl border border-(--color-border) object-cover shadow-(--shadow-carte-active) sm:w-72"
              />
            ) : (
              <div className="flex aspect-4/5 w-56 items-center justify-center rounded-2xl border border-dashed border-(--color-border-fort) bg-(--color-surface) p-6 text-center sm:w-72">
                <span className="font-mono text-xs text-(--color-muted)">
                  Ajoutez votre photo
                  <br />
                  dans Sanity Studio
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Aperçu des compétences */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-(--color-border) pb-5">
          <div>
            <h2 className="font-display text-2xl font-semibold">Compétences</h2>
            <p className="mt-1.5 text-sm text-(--color-muted)">
              {techniques.length} techniques et {humaines.length} humaines, comparées
              entre elles.
            </p>
          </div>
          <Link
            href="/competences"
            className="shrink-0 font-mono text-sm text-(--color-accent) hover:underline"
          >
            Tout voir →
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {enAvant.map((c) => {
            const couleur =
              c.domaine === 'technique' ? 'var(--color-tech)' : 'var(--color-human)'
            return (
              <Link key={c.slug} href={`/competences/${c.slug}`} className="carte group p-5">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="font-mono text-[10px] tracking-wider uppercase"
                    style={{ color: couleur }}
                  >
                    {c.domaine === 'technique' ? 'Technique' : 'Humaine'}
                  </span>
                  <span className="font-mono text-xs text-(--color-muted)">
                    {c.niveau}
                  </span>
                </div>
                <h3 className="mt-2.5 font-semibold transition-colors group-hover:text-(--color-accent)">
                  {c.titre}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-(--color-muted)">
                  {c.resume}
                </p>
                {/* Même barre que sur la page Compétences : une seule échelle partout. */}
                <div
                  className="mt-4 h-1 rounded-full bg-(--color-surface-2)"
                  role="img"
                  aria-label={`Niveau ${c.niveau} sur 100`}
                >
                  <div
                    className="h-1 rounded-full"
                    style={{ width: `${c.niveau}%`, backgroundColor: couleur }}
                  />
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Aperçu des réalisations */}
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-(--color-border) pb-5">
          <div>
            <h2 className="font-display text-2xl font-semibold">Réalisations</h2>
            <p className="mt-1.5 text-sm text-(--color-muted)">
              Des projets menés de bout en bout.
            </p>
          </div>
          <Link
            href="/realisations"
            className="shrink-0 font-mono text-sm text-(--color-accent) hover:underline"
          >
            Tout voir →
          </Link>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {realisations.slice(0, 4).map((r) => (
            <Link
              key={r.slug}
              href={`/realisations/${r.slug}`}
              className="carte group flex gap-5 overflow-hidden p-5"
            >
              {r.imageUrl && (
                <Image
                  src={r.imageUrl}
                  alt=""
                  width={160}
                  height={160}
                  className="hidden h-24 w-24 shrink-0 rounded-lg border border-(--color-border) object-cover sm:block"
                />
              )}
              <div className="min-w-0">
                {r.periode && (
                  <span className="font-mono text-[11px] text-(--color-muted)">
                    {r.periode}
                  </span>
                )}
                <h3 className="mt-1 text-lg font-semibold transition-colors group-hover:text-(--color-accent)">
                  {r.titre}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-(--color-muted)">
                  {r.descriptifCourt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
