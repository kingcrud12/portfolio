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

  return (
    <>
      {/* Bandeau d'accueil */}
      <section className="grid-bg border-b border-(--color-border)">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[1.4fr_1fr] md:py-28">
          <div>
            <p className="font-mono text-xs tracking-widest text-(--color-accent) uppercase">
              {profil.titre}
            </p>
            <h1 className="mt-4 text-4xl leading-[1.1] font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {profil.prenom}{' '}
              <span className="text-(--color-muted)">{profil.nom}</span>
            </h1>
            {profil.accroche && (
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-(--color-muted)">
                {profil.accroche}
              </p>
            )}

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/presentation"
                className="rounded-md bg-(--color-accent) px-5 py-2.5 font-mono text-sm font-medium text-(--color-bg) transition-colors hover:bg-(--color-accent-dim)"
              >
                Lire ma présentation
              </Link>
              <Link
                href="/realisations"
                className="rounded-md border border-(--color-border) px-5 py-2.5 font-mono text-sm text-(--color-text) transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
              >
                Voir mes réalisations
              </Link>
            </div>

            {/* Repères chiffrés */}
            <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-4 border-t border-(--color-border) pt-6">
              {[
                { valeur: competences.length, label: 'compétences' },
                { valeur: realisations.length, label: 'réalisations' },
                { valeur: techniques.length, label: 'techniques' },
                { valeur: humaines.length, label: 'humaines' },
              ].map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="font-mono text-2xl font-bold text-(--color-accent)">
                      {s.valeur}
                    </span>
                    <span className="ml-2 text-sm text-(--color-muted)">{s.label}</span>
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
                className="w-56 rounded-xl border border-(--color-border) object-cover sm:w-72"
              />
            ) : (
              <div className="flex aspect-4/5 w-56 items-center justify-center rounded-xl border border-dashed border-(--color-border) bg-(--color-surface) p-6 text-center sm:w-72">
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
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-mono text-xl font-semibold">Compétences</h2>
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

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {competences.slice(0, 6).map((c) => (
            <Link
              key={c.slug}
              href={`/competences/${c.slug}`}
              className="group rounded-lg border border-(--color-border) bg-(--color-surface) p-5 transition-colors hover:border-(--color-accent)"
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`font-mono text-[10px] tracking-wider uppercase ${
                    c.domaine === 'technique'
                      ? 'text-(--color-tech)'
                      : 'text-(--color-human)'
                  }`}
                >
                  {c.domaine === 'technique' ? 'Technique' : 'Humaine'}
                </span>
                <span className="font-mono text-xs text-(--color-muted)">
                  {c.niveau}
                </span>
              </div>
              <h3 className="mt-2 font-semibold transition-colors group-hover:text-(--color-accent)">
                {c.titre}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-(--color-muted)">
                {c.resume}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Aperçu des réalisations */}
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-mono text-xl font-semibold">Réalisations</h2>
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

        <div className="mt-8 grid gap-3 md:grid-cols-2">
          {realisations.slice(0, 4).map((r) => (
            <Link
              key={r.slug}
              href={`/realisations/${r.slug}`}
              className="group rounded-lg border border-(--color-border) bg-(--color-surface) p-6 transition-colors hover:border-(--color-accent)"
            >
              {r.periode && (
                <span className="font-mono text-[11px] text-(--color-muted)">
                  {r.periode}
                </span>
              )}
              <h3 className="mt-1.5 text-lg font-semibold transition-colors group-hover:text-(--color-accent)">
                {r.titre}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-(--color-muted)">
                {r.descriptifCourt}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
