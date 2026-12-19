import Image from 'next/image'
import Link from 'next/link'

import Reveal from '@/components/Reveal'

import {
  getCompetences,
  getExperiences,
  getPresentation,
  getProfil,
  getRealisations,
} from '@/lib/content'

/**
 * Page d'accueil.
 *
 * La composition suit, section pour section, la direction artistique prise
 * pour référence : déclaration centrée en très grand, bande sombre des
 * organisations, série de lignes « faits marquants », puis un bloc par projet,
 * chacun avec sa couleur, son surtitre, son grand titre, son paragraphe large
 * et ses chiffres. Le contenu, lui, est celui du CMS — aucun élément de la
 * référence n'est repris, ni texte, ni image, ni logo.
 */

/**
 * Le CMS contient encore des valeurs de gabarit (« [À COMPLÉTER] … »). Elles
 * n'ont rien à faire dans un titre ni dans une bande d'organisations : on les
 * traite comme absentes, la section concernée disparaît d'elle-même.
 */
function propre(valeur?: string | null): string | undefined {
  if (!valeur) return undefined
  const v = valeur.trim()
  if (!v || /à compléter/i.test(v)) return undefined
  return v
}

/** Couleurs d'étude de cas, dans l'ordre où les projets se présentent. */
const COULEURS_CAS = ['#0044ff', '#2f0681', '#0430aa', '#1a1b1f']

export default async function Accueil() {
  const [profil, presentation, competences, realisations, experiences] =
    await Promise.all([
      getProfil(),
      getPresentation(),
      getCompetences(),
      getRealisations(),
      getExperiences(),
    ])

  const techniques = competences.filter((c) => c.domaine === 'technique')
  const humaines = competences.filter((c) => c.domaine === 'humaine')
  const nomComplet = `${profil.prenom} ${profil.nom}`

  const titreEnPhrase = profil.titre
    ? profil.titre.charAt(0).toLocaleLowerCase('fr') + profil.titre.slice(1)
    : ''

  // Employeur courant : l'expérience en entreprise sans date de fin, la plus
  // récente. Le nom est coupé avant le tiret ; « OMEA ID — groupe Paragon ID »
  // n'entrerait pas dans une phrase de titre.
  const parDateDesc = [...experiences].sort(
    (a, b) => new Date(b.dateDebut).getTime() - new Date(a.dateDebut).getTime(),
  )
  const employeur = parDateDesc.find((e) => e.type === 'entreprise' && !e.dateFin)
  const nomEmployeur = propre(employeur?.lieu?.split('—')[0])

  // Les organisations traversées, sans doublon : entreprises d'abord.
  const organisations = Array.from(
    new Set(
      [...parDateDesc]
        .sort((a, b) => (a.type === 'entreprise' ? -1 : 1))
        .map((e) => propre(e.lieu?.split('—')[0]))
        .filter(Boolean) as string[],
    ),
  )

  const premiereAnnee = experiences.length
    ? new Date(
        [...experiences].sort(
          (a, b) => new Date(a.dateDebut).getTime() - new Date(b.dateDebut).getTime(),
        )[0].dateDebut,
      ).getFullYear()
    : null

  const cas = realisations.slice(0, 3)
  const faits = realisations.slice(0, 6)

  return (
    <>
      {/* ================================================================ */}
      {/* Déclaration */}
      <section className="mx-auto max-w-[1100px] px-5 pt-20 pb-16 text-center sm:pt-28">
        <h1 className="display t-hero">
          {nomComplet} est {titreEnPhrase}
          {nomEmployeur ? ` chez ${nomEmployeur}` : ''}
        </h1>

        {/* Liens de contact, en ligne sous le titre */}
        <ul className="mt-10 flex items-center justify-center gap-3">
          {[
            profil.email && { label: 'E-mail', titre: 'E-mail', href: `mailto:${profil.email}` },
            profil.linkedin && { label: 'LinkedIn', titre: 'LinkedIn', href: profil.linkedin },
            profil.github && { label: 'GitHub', titre: 'GitHub', href: profil.github },
          ]
            .filter(Boolean)
            .map((l) => {
              const lien = l as { label: string; titre: string; href: string }
              return (
                <li key={lien.href}>
                  <a
                    href={lien.href}
                    title={lien.titre}
                    {...(lien.href.startsWith('http')
                      ? { target: '_blank', rel: 'noreferrer' }
                      : {})}
                    className="flex h-10 items-center justify-center border border-(--color-border) px-5 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors hover:border-(--color-text) hover:bg-(--color-text) hover:text-(--color-bg)"
                  >
                    {lien.label}
                  </a>
                </li>
              )
            })}
        </ul>

        <p className="t-support mx-auto mt-10 max-w-3xl">
          {[
            premiereAnnee ? `Depuis ${premiereAnnee}.` : null,
            `${realisations.length} projets livrés.`,
            profil.ville ? `Basé à ${profil.ville}.` : null,
          ]
            .filter(Boolean)
            .join(' ')}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link href="/realisations" className="btn btn-jumbo btn-ink">
            Voir les réalisations
          </Link>
          <Link href="/contact" className="btn btn-jumbo btn-line">
            Me contacter
          </Link>
        </div>
      </section>

      {/* Portrait, pleine largeur de la colonne */}
      {profil.photoUrl && (
        <section className="mx-auto max-w-[1100px] px-5">
          <Reveal className="relative aspect-[16/9] w-full overflow-hidden bg-(--color-surface)">
            <Image
              src={profil.photoUrl}
              alt={nomComplet}
              fill
              priority
              sizes="(max-width: 1100px) 100vw, 1100px"
              className="object-cover object-[center_22%]"
            />
          </Reveal>
        </section>
      )}

      {/* ================================================================ */}
      {/* Bande sombre : les organisations traversées */}
      {organisations.length > 0 && (
        <section className="strip-ink mt-20">
          <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-center gap-x-10 gap-y-4 px-5 py-9">
            {organisations.map((o) => (
              <span
                key={o}
                className="text-[13px] font-semibold tracking-[0.18em] text-white/70 uppercase"
              >
                {o}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* ================================================================ */}
      {/* Faits marquants */}
      <section className="mx-auto max-w-[1100px] px-5 pt-24">
        <p className="eyebrow text-center">Faits marquants</p>

        <div className="mt-12">
          {faits.map((r, i) => (
            <Reveal key={r.slug} delai={i * 70}>
            <Link href={`/realisations/${r.slug}`} className="row-link group">
              <span className="flex min-w-0 flex-1 items-baseline gap-5 sm:gap-7">
                <span
                  className="mt-1 h-3 w-3 shrink-0"
                  style={{ backgroundColor: COULEURS_CAS[i % COULEURS_CAS.length] }}
                  aria-hidden
                />
                <span className="min-w-0">
                  <span className={`display block ${i === 0 ? 't-impact' : 't-row'}`}>
                    {r.titre}
                  </span>
                  {propre(r.periode) && (
                    <span className="eyebrow mt-2 block">{propre(r.periode)}</span>
                  )}
                </span>
              </span>
              <span className="row-arrow shrink-0 text-xl" aria-hidden>
                →
              </span>
            </Link>
            </Reveal>
          ))}
          <div className="border-t border-(--color-border)" />
        </div>
      </section>

      {/* ================================================================ */}
      {/* Études de cas : un bloc par projet, chacun sa couleur */}
      {cas.map((r, i) => {
        const couleur = COULEURS_CAS[i % COULEURS_CAS.length]
        const chiffres = [
          r.technologies?.length
            ? { valeur: r.technologies.length, label: 'technologies' }
            : null,
          r.competences?.length
            ? { valeur: r.competences.length, label: 'compétences mobilisées' }
            : null,
          propre(r.periode) ? { valeur: propre(r.periode)!, label: 'période' } : null,
        ].filter(Boolean) as { valeur: string | number; label: string }[]

        return (
          <section
            key={r.slug}
            className="case mt-24"
            style={{ ['--case' as string]: couleur }}
          >
            <Reveal className="mx-auto max-w-[1100px] px-5 py-20 text-center">
              <p className="display t-over case-over">
                {propre(r.periode) ?? `Projet ${String(i + 1).padStart(2, '0')}`}
              </p>
              <h2 className="display t-case mx-auto mt-5 max-w-4xl">{r.titre}</h2>
              <p className="t-big mx-auto mt-7 max-w-2xl">{r.descriptifCourt}</p>

              {chiffres.length > 0 && (
                <dl className="mx-auto mt-12 grid max-w-3xl gap-px sm:grid-cols-3">
                  {chiffres.map((c) => (
                    <div key={c.label} className="case-stat px-6 py-7">
                      <dd className="case-stat-value" style={{ color: couleur }}>
                        {c.valeur}
                      </dd>
                      <dt className="eyebrow mt-3">{c.label}</dt>
                    </div>
                  ))}
                </dl>
              )}

              {r.technologies?.length ? (
                <p className="mt-8 text-[11px] font-semibold tracking-[0.16em] text-(--color-muted) uppercase">
                  {r.technologies.join(' · ')}
                </p>
              ) : null}

              <Link
                href={`/realisations/${r.slug}`}
                className="btn mt-10"
                style={{ backgroundColor: couleur, borderColor: couleur, color: '#ffffff' }}
              >
                Lire l’étude de cas
              </Link>
            </Reveal>
          </section>
        )
      })}

      {/* ================================================================ */}
      {/* Compétences */}
      <section className="mx-auto max-w-[1100px] px-5 pt-24">
        <div className="text-center">
          <p className="eyebrow">Compétences</p>
          <h2 className="display t-case mt-5">
            {techniques.length} techniques, {humaines.length} humaines
          </h2>
        </div>

        <Reveal className="mt-14 grid gap-x-14 gap-y-10 md:grid-cols-2">
          {[
            { titre: 'Techniques', couleur: 'var(--color-tech)', liste: techniques },
            { titre: 'Humaines', couleur: 'var(--color-human)', liste: humaines },
          ].map((groupe) => (
            <div key={groupe.titre}>
              <p
                className="eyebrow border-b border-(--color-border) pb-3"
                style={{ color: groupe.couleur }}
              >
                {groupe.titre}
              </p>
              <ul>
                {groupe.liste.slice(0, 6).map((c) => (
                  <li key={c.slug} className="border-b border-(--color-border)">
                    <Link
                      href={`/competences/${c.slug}`}
                      className="group block py-4 transition-colors hover:text-(--color-accent)"
                    >
                      <span className="flex items-baseline justify-between gap-4">
                        <span className="display-sm">{c.titre}</span>
                        <span className="shrink-0 text-xs tabular-nums text-(--color-muted)">
                          {c.niveau}
                        </span>
                      </span>
                      <span className="mt-3 block h-px w-full bg-(--color-surface-2)">
                        <span
                          className="block h-px"
                          style={{ width: `${c.niveau}%`, backgroundColor: groupe.couleur }}
                        />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>

        <div className="mt-10 text-center">
          <Link href="/competences" className="btn btn-line">
            Le détail des {competences.length} compétences
          </Link>
        </div>
      </section>

      {/* ================================================================ */}
      {/* Parti pris */}
      {presentation.chapeau && (
        <section className="mx-auto max-w-3xl px-5 pt-28 text-center">
          <blockquote className="quote text-[clamp(1.25rem,2.4vw,1.75rem)]">
            {presentation.chapeau}
          </blockquote>
          <Link
            href="/presentation"
            className="mt-8 inline-block text-[11px] font-semibold tracking-[0.18em] text-(--color-accent) uppercase hover:underline"
          >
            Lire la présentation
          </Link>
        </section>
      )}

      {/* ================================================================ */}
      {/* Appel */}
      <section className="mt-28 bg-(--color-text) text-(--color-bg)">
        <Reveal className="mx-auto max-w-[1100px] px-5 py-24 text-center">
          <p className="eyebrow text-(--color-bg)/60">Disponible</p>
          <p className="display t-case mt-5">Parlons de votre projet</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {profil.email && (
              <a
                href={`mailto:${profil.email}`}
                className="btn border-(--color-bg) bg-(--color-bg) text-(--color-text) hover:border-(--color-accent) hover:bg-(--color-accent) hover:text-white"
              >
                {profil.email}
              </a>
            )}
            <Link
              href="/contact"
              className="btn border-(--color-bg)/40 text-(--color-bg) hover:border-(--color-bg)"
            >
              Toutes mes coordonnées
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
