import Link from 'next/link'

import type { Competence } from '@/sanity/types'

/**
 * Schéma synthétique comparant les compétences entre elles (exigence de la grille).
 * Deux lectures complémentaires :
 *  - un radar par domaine, qui montre la forme du profil ;
 *  - un classement global trié, qui situe chaque compétence par rapport aux autres.
 * Rendu en SVG statique : lisible sans JavaScript et imprimable. Les traits
 * reprennent les tokens de thème, pour rester lisibles en clair comme en sombre.
 */

const TAILLE = 320
const CENTRE = TAILLE / 2
const RAYON = 118
/*
 * Les étiquettes débordent du cercle : la zone de dessin est élargie à gauche
 * et à droite pour les contenir. Sans cette marge, les étiquettes des deux
 * radars voisins se chevauchent au milieu de la grille.
 */
const MARGE_X = 104
const VUE = `${-MARGE_X} -14 ${TAILLE + MARGE_X * 2} ${TAILLE + 28}`
const LONGUEUR_MAX_ETIQUETTE = 18

function pointsRadar(competences: Competence[]) {
  return competences.map((c, i) => {
    const angle = (Math.PI * 2 * i) / competences.length - Math.PI / 2
    const distance = (c.niveau / 100) * RAYON
    return {
      competence: c,
      angle,
      x: CENTRE + Math.cos(angle) * distance,
      y: CENTRE + Math.sin(angle) * distance,
      xLabel: CENTRE + Math.cos(angle) * (RAYON + 24),
      yLabel: CENTRE + Math.sin(angle) * (RAYON + 24),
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
  const moyenne = Math.round(
    competences.reduce((somme, c) => somme + c.niveau, 0) / competences.length,
  )

  return (
    <figure className="carte p-5 sm:p-6">
      <figcaption className="flex items-baseline justify-between gap-3">
        <span
          className="font-mono text-xs tracking-widest uppercase"
          style={{ color: couleur }}
        >
          {titre}
        </span>
        <span className="font-mono text-[11px] text-(--color-muted)">
          moyenne {moyenne}
        </span>
      </figcaption>

      <svg
        viewBox={VUE}
        className="mx-auto mt-3 h-auto w-full max-w-md"
        role="img"
        aria-label={`Radar comparatif des compétences ${titre.toLowerCase()} : ${competences
          .map((c) => `${c.titre} ${c.niveau}`)
          .join(', ')}`}
      >
        {/* Cercles de graduation : 25, 50, 75, 100 */}
        {[0.25, 0.5, 0.75, 1].map((r) => (
          <circle
            key={r}
            cx={CENTRE}
            cy={CENTRE}
            r={RAYON * r}
            fill="none"
            stroke="var(--color-border)"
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
            stroke="var(--color-border)"
            strokeWidth="1"
          />
        ))}

        {/* Graduation chiffrée : sans elle, le rayon ne dit aucune valeur. */}
        {[50, 100].map((v) => (
          <text
            key={v}
            x={CENTRE + 4}
            y={CENTRE - (RAYON * v) / 100 + 3}
            className="font-mono"
            fontSize="8"
            fill="var(--color-muted)"
          >
            {v}
          </text>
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
            stroke="var(--color-surface)"
            strokeWidth="1.5"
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
              fill="var(--color-muted)"
            >
              {p.competence.titre.length > LONGUEUR_MAX_ETIQUETTE
                ? `${p.competence.titre.slice(0, LONGUEUR_MAX_ETIQUETTE - 1)}…`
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
    <div className="space-y-5">
      <div className="grid gap-5 lg:grid-cols-2">
        <Radar
          competences={techniques}
          couleur="var(--color-tech)"
          titre="Compétences techniques"
        />
        <Radar
          competences={humaines}
          couleur="var(--color-human)"
          titre="Compétences humaines"
        />
      </div>

      {/* Classement global : la comparaison directe entre toutes les compétences */}
      <div className="carte p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h3 className="font-mono text-xs tracking-widest text-(--color-muted) uppercase">
            Classement comparatif
          </h3>
          <div className="flex gap-4">
            <span className="flex items-center gap-2 font-mono text-[11px] text-(--color-muted)">
              <span className="h-2 w-5 rounded-full bg-(--color-tech)" /> Technique
            </span>
            <span className="flex items-center gap-2 font-mono text-[11px] text-(--color-muted)">
              <span className="h-2 w-5 rounded-full bg-(--color-human)" /> Humaine
            </span>
          </div>
        </div>

        <ul className="mt-5 space-y-1">
          {classement.map((c, i) => (
            <li key={c.slug}>
              <Link
                href={`/competences/${c.slug}`}
                className="group grid grid-cols-[1.25rem_minmax(0,1fr)] items-center gap-x-3 gap-y-1 rounded-lg px-2 py-1.5 transition-colors hover:bg-(--color-surface-2) sm:grid-cols-[1.25rem_14rem_minmax(0,1fr)_2rem]"
              >
                <span className="text-right font-mono text-[11px] text-(--color-muted)">
                  {i + 1}
                </span>
                <span className="truncate text-sm transition-colors group-hover:text-(--color-accent)">
                  {c.titre}
                </span>
                {/* Piste pleine largeur : les barres se comparent sur la même échelle. */}
                <span className="col-start-2 h-2 rounded-full bg-(--color-surface-2) sm:col-start-3">
                  <span
                    className="block h-2 rounded-full"
                    style={{
                      width: `${c.niveau}%`,
                      backgroundColor:
                        c.domaine === 'technique'
                          ? 'var(--color-tech)'
                          : 'var(--color-human)',
                    }}
                  />
                </span>
                <span className="hidden text-right font-mono text-[11px] text-(--color-muted) sm:block">
                  {c.niveau}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
