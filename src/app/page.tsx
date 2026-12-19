import Image from 'next/image'
import Link from 'next/link'

import Reveal from '@/components/Reveal'
import { humaines, parcours, premiereAnnee, profil, realisations, techniques } from '@/content'

/**
 * Page d'accueil.
 *
 * Elle répond à trois lecteurs en une seule descente : un client veut savoir
 * ce que je sais livrer, un recruteur veut un parcours lisible, un pair veut
 * voir la matière technique. L'ordre des sections suit cette logique —
 * affirmation, preuves, matière, parcours, contact — et chaque section porte
 * sa preuve plutôt qu'une promesse.
 */
export default function Accueil() {
  const nomComplet = `${profil.prenom} ${profil.nom}`
  const enAvant = realisations.filter((r) => r.enAvant)
  const autres = realisations.filter((r) => !r.enAvant)
  const posteActuel = parcours.find((e) => e.type === 'entreprise' && !e.fin)

  const chiffres = [
    { valeur: String(realisations.length), label: 'projets livrés' },
    { valeur: String(competencesTotal()), label: 'compétences' },
    { valeur: String(premiereAnnee), label: 'depuis' },
  ]

  return (
    <>
      {/* ================================================================ */}
      {/* Affirmation */}
      <section className="mx-auto max-w-[1200px] px-6 pt-20 pb-16">
        <div className="grid items-end gap-12 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <p className="tag">
              {profil.titre}
              {posteActuel ? ` — ${posteActuel.lieu}` : ''}
            </p>

            <h1 className="t1 mt-6">
              Je construis des applications
              <br />
              qui tiennent en production.
            </h1>

            <p className="lede mt-8 max-w-xl">{profil.accroche}</p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a href={`mailto:${profil.email}`} className="btn btn-fill">
                Me contacter
              </a>
              <Link href="#realisations" className="btn btn-line">
                Voir les projets
              </Link>
            </div>
          </div>

          {/* Portrait, ou carte d'identité typographique s'il manque */}
          <div>
            {profil.portrait ? (
              <div className="frame">
                <Image
                  src={profil.portrait}
                  alt={nomComplet}
                  width={640}
                  height={640}
                  priority
                  className="aspect-square w-full object-cover grayscale"
                />
              </div>
            ) : (
              <div className="relative border border-line bg-surface p-8">
                <div className="grid-paper absolute inset-0" />
                <div className="relative">
                  <p className="tag">Fiche</p>
                  <p className="t3 mt-4">{nomComplet}</p>
                  <dl className="mt-6 space-y-3 border-t border-line pt-6">
                    {[
                      ['Métier', profil.titre],
                      ['Lieu', profil.ville],
                      ['Contact', profil.email],
                    ]
                      .filter(([, v]) => Boolean(v))
                      .map(([k, v]) => (
                        <div key={k} className="flex items-baseline justify-between gap-4">
                          <dt className="tag">{k}</dt>
                          <dd className="text-sm text-prose">{v}</dd>
                        </div>
                      ))}
                  </dl>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Chiffres : la première preuve, avant tout discours */}
        <div className="mt-16 grid grid-cols-3 gap-px border border-line bg-line">
          {chiffres.map((c) => (
            <div key={c.label} className="bg-paper px-5 py-6">
              <p className="t3 text-accent">{c.valeur}</p>
              <p className="tag mt-2">{c.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================ */}
      {/* Projets mis en avant */}
      <section id="realisations" className="mx-auto max-w-[1200px] px-6 pt-(--spacing-section)">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-6">
          <div>
            <p className="tag">Réalisations</p>
            <h2 className="t2 mt-4">Ce que j’ai livré</h2>
          </div>
          <p className="lede max-w-md">
            Trois projets en détail, le reste en liste. Chacun est décrit par ce
            qu’il permet de faire, pas par la pile technique employée.
          </p>
        </div>

        <div className="mt-14 space-y-20">
          {enAvant.map((r, i) => (
            <Reveal key={r.slug}>
              <article className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <p className="tag">
                    {String(i + 1).padStart(2, '0')}
                    {r.periode ? ` — ${r.periode}` : ''}
                  </p>
                  <h3 className="t2 mt-4">{r.titre}</h3>
                  <p className="lede mt-5">{r.descriptifCourt}</p>

                  {r.resultats?.length ? (
                    <ul className="mt-6 space-y-2 border-t border-line pt-5">
                      {r.resultats.map((res) => (
                        <li key={res} className="flex gap-3 text-sm text-prose">
                          <span className="text-accent">—</span>
                          {res}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {r.technologies.length ? (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {r.technologies.map((t) => (
                        <span key={t} className="tag border border-line px-2.5 py-1">
                          {t}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>

                {/* Capture, ou cadre vide qui dit exactement ce qui manque */}
                <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                  {r.captures?.length ? (
                    <div className="frame">
                      <div className="frame-bar">
                        <span className="frame-dot" />
                        <span className="frame-dot" />
                        <span className="frame-dot" />
                      </div>
                      <Image
                        src={r.captures[0].src}
                        alt={r.captures[0].alt}
                        width={1200}
                        height={750}
                        className="w-full"
                      />
                    </div>
                  ) : (
                    <div className="frame">
                      <div className="frame-bar">
                        <span className="frame-dot" />
                        <span className="frame-dot" />
                        <span className="frame-dot" />
                      </div>
                      <div className="relative aspect-[16/10]">
                        <div className="grid-paper absolute inset-0" />
                        <p className="tag absolute inset-0 flex items-center justify-center">
                          Capture à ajouter
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Le reste, en lignes */}
        <div className="mt-20 border-t border-line">
          {autres.map((r) => (
            <div key={r.slug} className="row">
              <div className="row-move min-w-0">
                <p className="t4">{r.titre}</p>
                <p className="tag mt-2">
                  {[r.periode, r.technologies.slice(0, 3).join(' · ')]
                    .filter(Boolean)
                    .join(' — ')}
                </p>
              </div>
              <span className="row-arrow shrink-0 text-xl">→</span>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================ */}
      {/* Compétences */}
      <section className="mx-auto max-w-[1200px] px-6 pt-(--spacing-section)">
        <div className="border-b border-line pb-6">
          <p className="tag">Compétences</p>
          <h2 className="t2 mt-4">
            {techniques.length} techniques, {humaines.length} humaines
          </h2>
        </div>

        <div className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-2">
          {[
            { titre: 'Techniques', liste: techniques, couleur: 'var(--color-accent)' },
            { titre: 'Humaines', liste: humaines, couleur: 'var(--color-human)' },
          ].map((groupe) => (
            <div key={groupe.titre}>
              <p className="tag border-b border-line pb-3" style={{ color: groupe.couleur }}>
                {groupe.titre}
              </p>
              <ul>
                {groupe.liste.map((c) => (
                  <li key={c.slug} className="border-b border-line py-5">
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="t4">{c.titre}</p>
                      <p className="tag shrink-0">{c.niveau}</p>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-mute">{c.resume}</p>
                    <div className="mt-4 h-px w-full bg-surface-2">
                      <div
                        className="h-px"
                        style={{ width: `${c.niveau}%`, backgroundColor: groupe.couleur }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================ */}
      {/* Parcours */}
      <section className="mx-auto max-w-[1200px] px-6 pt-(--spacing-section)">
        <div className="border-b border-line pb-6">
          <p className="tag">Parcours</p>
          <h2 className="t2 mt-4">Du test à la conception</h2>
        </div>

        <div className="mt-10">
          {parcours.map((e) => (
            <div
              key={`${e.lieu}-${e.debut}`}
              className="grid gap-2 border-b border-line py-5 sm:grid-cols-[10rem_1fr_auto] sm:items-baseline"
            >
              <p className="tag">
                {formatPeriode(e.debut, e.fin)}
              </p>
              <div>
                <p className="t4">{e.intitule}</p>
                <p className="text-sm text-mute">{e.lieu}</p>
              </div>
              <p className="tag" style={{ color: e.type === 'entreprise' ? 'var(--color-accent)' : 'var(--color-human)' }}>
                {e.type === 'entreprise' ? 'Entreprise' : 'Formation'}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================ */}
      {/* Contact */}
      <section className="mt-(--spacing-section) bg-ink text-paper">
        <div className="mx-auto max-w-[1200px] px-6 py-20">
          <p className="tag">Disponible</p>
          <p className="t2 mt-5 max-w-2xl">
            Un projet à livrer, un poste à pourvoir ? Écrivez-moi.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href={`mailto:${profil.email}`} className="btn btn-fill">
              {profil.email}
            </a>
            {profil.telephone && (
              <span className="tag">{profil.telephone}</span>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

/** Nombre total de compétences, tous domaines confondus. */
function competencesTotal() {
  return techniques.length + humaines.length
}

/** « 2024 — aujourd'hui », « 2022 — 2024 ». */
function formatPeriode(debut: string, fin?: string) {
  const a = debut.slice(0, 4)
  return fin ? `${a} — ${fin.slice(0, 4)}` : `${a} — aujourd’hui`
}
