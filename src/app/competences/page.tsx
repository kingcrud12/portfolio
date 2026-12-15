import type { Metadata } from 'next'
import Link from 'next/link'

import EnTetePage from '@/components/EnTetePage'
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
      <h2 className="flex items-center gap-3 border-b border-(--color-border) pb-3 font-mono text-sm tracking-widest uppercase">
        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: couleur }} />
        <span style={{ color: couleur }}>{titre}</span>
        <span className="text-(--color-muted)">{competences.length}</span>
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {competences.map((c) => (
          <Link
            key={c.slug}
            href={`/competences/${c.slug}`}
            className="carte group p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-semibold transition-colors group-hover:text-(--color-accent)">
                {c.titre}
              </h3>
              <span className="shrink-0 font-mono text-xs text-(--color-muted)">
                {c.niveau}/100
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-(--color-muted)">
              {c.resume}
            </p>
            {/* Barre de niveau : comparaison visuelle immédiate */}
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
      <EnTetePage
        surtitre="Compétences"
        titre={`Un profil en ${competences.length} compétences`}
        chapeau={`Le schéma ci-dessous situe chaque compétence par rapport aux autres, en distinguant deux domaines : ${techniques.length} compétences techniques et ${humaines.length} compétences humaines.`}
      />

      <div className="mt-12">
        <SchemaCompetences competences={competences} />
      </div>

      <div className="mt-16 space-y-14">
        <Groupe
          titre="Techniques"
          couleur="var(--color-tech)"
          competences={techniques}
        />
        <Groupe titre="Humaines" couleur="var(--color-human)" competences={humaines} />
      </div>
    </div>
  )
}
