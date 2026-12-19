import type { Metadata } from 'next'
import Link from 'next/link'

import SchemaCompetences from '@/components/SchemaCompetences'
import { getCompetences } from '@/lib/content'
import type { Competence } from '@/sanity/types'

export const metadata: Metadata = {
  title: 'Compétences',
  description:
    'Mes compétences techniques et humaines, comparées les unes aux autres dans un schéma synthétique.',
}

function Groupe({
  titre,
  couleur,
  competences,
}: {
  titre: string
  couleur: string
  competences: Competence[]
}) {
  if (!competences.length) return null
  return (
    <section>
      <h2 className="eyebrow text-xs" style={{ color: couleur }}>
        {titre}{' '}
        <span className="text-(--color-muted)">({competences.length})</span>
      </h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {competences.map((c) => (
          <Link
            key={c.slug}
            href={`/competences/${c.slug}`}
            className="group panel panel-hover p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="display-sm transition-colors group-hover:text-(--color-accent)">
                {c.titre}
              </h3>
              <span className="shrink-0 text-xs text-(--color-muted)">
                {c.niveau}/100
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-(--color-muted)">
              {c.resume}
            </p>
            {/* Barre de niveau : comparaison visuelle immédiate */}
            <div className="mt-4 h-px bg-(--color-surface-2)">
              <div
                className="h-px"
                style={{ width: `${c.niveau}%`, backgroundColor: couleur }}
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default async function PageCompetences() {
  const competences = await getCompetences()
  const techniques = competences.filter((c) => c.domaine === 'technique')
  const humaines = competences.filter((c) => c.domaine === 'humaine')

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <header className="max-w-2xl">
        <p className="eyebrow">
          Compétences
        </p>
        <h1 className="display display-lg mt-5">
          Un profil en {competences.length} compétences
        </h1>
        <p className="lede mt-6">
          Le schéma ci-dessous situe chaque compétence par rapport aux autres, en
          distinguant deux domaines : {techniques.length} compétences techniques et{' '}
          {humaines.length} compétences humaines.
        </p>
      </header>

      <div className="mt-12">
        <SchemaCompetences competences={competences} />
      </div>

      <div className="mt-16 space-y-12">
        <Groupe titre="Compétences techniques" couleur="var(--color-tech)" competences={techniques} />
        <Groupe titre="Compétences humaines" couleur="var(--color-human)" competences={humaines} />
      </div>
    </div>
  )
}
