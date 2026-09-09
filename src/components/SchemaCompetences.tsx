import Link from 'next/link'

import type { Competence } from '@/sanity/types'

/**
 * Schéma synthétique comparant les compétences entre elles (exigence de la grille).
 * Deux lectures complémentaires :
 *  - un radar par domaine, qui montre la forme du profil ;
 *  - un classement global trié, qui situe chaque compétence par rapport aux autres.
 * Rendu en SVG statique : lisible sans JavaScript et imprimable.
 */

const TAILLE = 320
const CENTRE = TAILLE / 2
const RAYON = 118

function pointsRadar(competences: Competence[]) {
  return competences.map((c, i) => {
    const angle = (Math.PI * 2 * i) / competences.length - Math.PI / 2
    const distance = (c.niveau / 100) * RAYON
    return {
      competence: c,
      angle,
      x: CENTRE + Math.cos(angle) * distance,
      y: CENTRE + Math.sin(angle) * distance,
      xLabel: CENTRE + Math.cos(angle) * (RAYON + 26),
      yLabel: CENTRE + Math.sin(angle) * (RAYON + 26),
      xAxe: CENTRE + Math.cos(angle) * RAYON,
      yAxe: CENTRE + Math.sin(angle) * RAYON,
    }
  })
}

function Radar({
  competences,
  couleur,
  titre,
}: {
  competences: Competence[]
  couleur: string
  titre: string
}) {
  if (!competences.length) return null
  const points = pointsRadar(competences)
  const polygone = points.map((p) => `${p.x},${p.y}`).join(' ')

  return (
    <figure className="rounded-lg border border-(--color-border) bg-(--color-surface) p-5">
      <figcaption className="mb-2 font-mono text-xs tracking-widest uppercase" style={{ color: couleur }}>
        {titre}
      </figcaption>
      <svg
        viewBox={`0 0 ${TAILLE} ${TAILLE}`}
        className="mx-auto h-auto w-full max-w-sm overflow-visible"
        role="img"
        aria-label={`Radar comparatif des compétences ${titre.toLowerCase()}`}
      >
        {/* Cercles de graduation : 25, 50, 75, 100 */}
        {[0.25, 0.5, 0.75, 1].map((r) => (
          <circle
            key={r}
            cx={CENTRE}
            cy={CENTRE}
            r={RAYON * r}
            fill="none"
            stroke="#232a36"
            strokeWidth="1"
          />
        ))}

        {/* Axes */}
        {points.map((p) => (
          <line
            key={p.competence.slug}
            x1={CENTRE}
            y1={CENTRE}
            x2={p.xAxe}
            y2={p.yAxe}
            stroke="#232a36"
            strokeWidth="1"
          />
        ))}

        {/* Surface du profil */}
        <polygon
          points={polygone}
          style={{ fill: couleur, stroke: couleur }}
          fillOpacity="0.16"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Sommets */}
        {points.map((p) => (
          <circle
            key={p.competence.slug}
            cx={p.x}
            cy={p.y}
            r="3.5"
            style={{ fill: couleur }}
          />
        ))}

        {/* Étiquettes */}
        {points.map((p) => {
          const ancrage =
            Math.abs(Math.cos(p.angle)) < 0.3
              ? 'middle'
              : Math.cos(p.angle) > 0
                ? 'start'
                : 'end'
          return (
            <text
              key={p.competence.slug}
              x={p.xLabel}
              y={p.yLabel}
              textAnchor={ancrage}
              dominantBaseline="middle"
              className="font-mono"
              fontSize="9"
              fill="#8b97ab"
            >
              {p.competence.titre.length > 22
                ? `${p.competence.titre.slice(0, 20)}…`
                : p.competence.titre}
            </text>
          )
        })}
      </svg>
    </figure>
  )
}

export default function SchemaCompetences({
  competences,
}: {
  competences: Competence[]
}) {
  const techniques = competences.filter((c) => c.domaine === 'technique')
  const humaines = competences.filter((c) => c.domaine === 'humaine')
  const classement = [...competences].sort((a, b) => b.niveau - a.niveau)

  return (
    <div className="space-y-8">
      <div className="grid gap-5 lg:grid-cols-2">
        <Radar competences={techniques} couleur="var(--color-tech)" titre="Compétences techniques" />
        <Radar competences={humaines} couleur="var(--color-human)" titre="Compétences humaines" />
      </div>

      {/* Classement global : la comparaison directe entre toutes les compétences */}
      <div className="rounded-lg border border-(--color-border) bg-(--color-surface) p-5 sm:p-6">
        <h3 className="font-mono text-xs tracking-widest text-(--color-accent) uppercase">
          Classement comparatif
        </h3>
        <ul className="mt-5 space-y-2.5">
          {classement.map((c, i) => (
            <li key={c.slug}>
              <Link
                href={`/competences/${c.slug}`}
                className="group flex items-center gap-3"
              >
                <span className="w-5 shrink-0 text-right font-mono text-[11px] text-(--color-muted)">
                  {i + 1}
                </span>
                <span className="w-44 shrink-0 truncate text-sm transition-colors group-hover:text-(--color-accent) sm:w-56">
                  {c.titre}
                </span>
                <span
                  className="h-2 shrink-0 rounded-full transition-opacity group-hover:opacity-80"
                  style={{
                    width: `${c.niveau * 0.55}%`,
                    backgroundColor:
                      c.domaine === 'technique' ? 'var(--color-tech)' : 'var(--color-human)',
                  }}
                />
                <span className="font-mono text-[11px] text-(--color-muted)">
                  {c.niveau}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex gap-5 border-t border-(--color-border) pt-4">
          <span className="flex items-center gap-2 font-mono text-[11px] text-(--color-muted)">
            <span className="h-2 w-6 rounded-full bg-(--color-tech)" /> Technique
          </span>
          <span className="flex items-center gap-2 font-mono text-[11px] text-(--color-muted)">
            <span className="h-2 w-6 rounded-full bg-(--color-human)" /> Humaine
          </span>
        </div>
      </div>
    </div>
  )
}
