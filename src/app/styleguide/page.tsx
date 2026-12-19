import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Système de design',
  description:
    'Les fondations visuelles du portfolio : attributs, couleurs, typographie, composants.',
}

/** Les trois mots qui arbitrent tous les choix du système. */
const ATTRIBUTS = [
  {
    mot: 'Direct',
    regle: 'Une affirmation par écran, jamais deux.',
    consequence:
      'Un seul bouton plein par page. Les titres énoncent un fait, pas une promesse.',
  },
  {
    mot: 'Documenté',
    regle: 'Chaque affirmation traîne sa preuve.',
    consequence:
      'Un chiffre, une capture ou un lien accompagne chaque projet. Rien n’est posé sans appui.',
  },
  {
    mot: 'Artisanal',
    regle: 'Papier chaud, encre dense, un seul accent.',
    consequence:
      'Pas de dégradé, pas d’ombre portée, aucun rayon. La séparation se fait au filet.',
  },
]

const COULEURS = [
  { nom: 'Papier', jeton: '--color-paper', valeur: '#FBFAF7', emploi: 'Fond de page' },
  { nom: 'Surface', jeton: '--color-surface', valeur: '#F2F0EA', emploi: 'Blocs et cadres' },
  { nom: 'Filet', jeton: '--color-line', valeur: '#DDD9CF', emploi: 'Séparations' },
  { nom: 'Encre', jeton: '--color-ink', valeur: '#121212', emploi: 'Titres et texte fort' },
  { nom: 'Prose', jeton: '--color-prose', valeur: '#35332E', emploi: 'Paragraphes' },
  { nom: 'Atone', jeton: '--color-mute', valeur: '#6D6A62', emploi: 'Étiquettes, métadonnées' },
  { nom: 'Vermillon', jeton: '--color-accent', valeur: '#D8431F', emploi: 'Points d’entrée' },
  { nom: 'Bouteille', jeton: '--color-human', valeur: '#1F5E54', emploi: 'Compétences humaines' },
]

const TITRES = [
  { classe: 't1', role: 'Déclaration d’accueil', taille: '44 → 88 px' },
  { classe: 't2', role: 'Titre de section', taille: '32 → 52 px' },
  { classe: 't3', role: 'Titre de bloc', taille: '24 → 32 px' },
  { classe: 't4', role: 'Titre de carte', taille: '19 px' },
]

export default function PageStyleguide() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-16">
      <header className="max-w-3xl">
        <p className="tag">Système de design</p>
        <h1 className="t1 mt-6">Les fondations, avant les pages</h1>
        <p className="lede mt-6">
          Cette page n’est pas une vitrine : c’est la référence. Chaque couleur,
          chaque degré typographique et chaque composant du site est défini ici et
          nulle part ailleurs. Un élément qui n’y figure pas n’a pas lieu d’exister
          dans une page.
        </p>
      </header>

      {/* ============================================================== */}
      <section className="mt-(--spacing-section)">
        <p className="tag">01 — Attributs</p>
        <h2 className="t2 mt-4">Trois mots qui tranchent</h2>
        <p className="lede mt-4 max-w-2xl">
          Un adjectif utile exclut quelque chose. Ceux-ci servent d’arbitre quand
          deux options se valent sur le plan esthétique.
        </p>

        <div className="mt-10 grid gap-px bg-line sm:grid-cols-3">
          {ATTRIBUTS.map((a) => (
            <div key={a.mot} className="bg-paper p-6">
              <p className="t3">{a.mot}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink">{a.regle}</p>
              <p className="mt-3 text-sm leading-relaxed text-mute">{a.consequence}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================== */}
      <section className="mt-(--spacing-section)">
        <p className="tag">02 — Couleur</p>
        <h2 className="t2 mt-4">Un papier, une encre, un accent</h2>
        <p className="lede mt-4 max-w-2xl">
          Le fond n’est pas blanc et l’encre n’est pas noire : un papier chaud fait
          exister les captures d’écran, une encre adoucie fatigue moins en lecture
          longue. Le vermillon ne sert qu’aux points d’entrée — un accent employé
          partout ne signale plus rien.
        </p>

        <div className="mt-10 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {COULEURS.map((c) => (
            <div key={c.jeton} className="bg-paper p-5">
              <div
                className="h-20 w-full border border-line"
                style={{ backgroundColor: `var(${c.jeton})` }}
              />
              <p className="t4 mt-4">{c.nom}</p>
              <p className="tag mt-1">{c.valeur}</p>
              <p className="mt-2 text-sm text-mute">{c.emploi}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================== */}
      <section className="mt-(--spacing-section)">
        <p className="tag">03 — Typographie</p>
        <h2 className="t2 mt-4">Trois voix, cinq degrés</h2>

        <div className="mt-10 grid gap-px bg-line sm:grid-cols-3">
          {[
            {
              fonte: 'Bricolage Grotesque',
              role: 'Titres',
              exemple: 'Déclaration',
              classe: 't3',
            },
            {
              fonte: 'Instrument Sans',
              role: 'Texte courant',
              exemple: 'Lecture suivie',
              classe: 'text-lg',
            },
            {
              fonte: 'JetBrains Mono',
              role: 'Données et étiquettes',
              exemple: '2024 — AUJOURD’HUI',
              classe: 'font-mono text-sm',
            },
          ].map((v) => (
            <div key={v.fonte} className="bg-paper p-6">
              <p className="tag">{v.role}</p>
              <p className={`mt-4 ${v.classe}`}>{v.exemple}</p>
              <p className="mt-4 text-sm text-mute">{v.fonte}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-line">
          {TITRES.map((t) => (
            <div
              key={t.classe}
              className="flex flex-wrap items-baseline justify-between gap-4 border-b border-line py-6"
            >
              <p className={t.classe}>{t.role}</p>
              <p className="tag shrink-0">
                .{t.classe} — {t.taille}
              </p>
            </div>
          ))}
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-line py-6">
            <p className="tag">Étiquette de donnée</p>
            <p className="tag shrink-0">.tag — 11 px</p>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      <section className="mt-(--spacing-section)">
        <p className="tag">04 — Composants</p>
        <h2 className="t2 mt-4">Les pièces du site</h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <div>
            <p className="tag">Boutons</p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="btn btn-fill">Me contacter</span>
              <span className="btn btn-ink">Voir le projet</span>
              <span className="btn btn-line">En savoir plus</span>
            </div>
            <p className="mt-4 text-sm text-mute">
              Un seul bouton plein par écran. L’encre pour l’action secondaire, le
              filet pour tout le reste.
            </p>
          </div>

          <div>
            <p className="tag">Ligne de liste</p>
            <div className="mt-4">
              <div className="row">
                <div className="row-move">
                  <p className="t4">Une billetterie en ligne</p>
                  <p className="tag mt-1">2026 — Go, React</p>
                </div>
                <span className="row-arrow text-xl">→</span>
              </div>
              <div className="row">
                <div className="row-move">
                  <p className="t4">Un outil de cartes cadeaux</p>
                  <p className="tag mt-1">2025 — Go, React</p>
                </div>
                <span className="row-arrow text-xl">→</span>
              </div>
            </div>
          </div>

          <div>
            <p className="tag">Cadre de capture — navigateur</p>
            <div className="frame mt-4">
              <div className="frame-bar">
                <span className="frame-dot" />
                <span className="frame-dot" />
                <span className="frame-dot" />
              </div>
              <div className="relative h-48">
                <div className="grid-paper absolute inset-0" />
                <p className="tag absolute inset-0 flex items-center justify-center">
                  Capture de l’application
                </p>
              </div>
            </div>
          </div>

          <div>
            <p className="tag">Cadre de capture — téléphone</p>
            <div className="frame-phone mt-4 w-44">
              <div className="relative h-72 bg-surface">
                <div className="grid-paper absolute inset-0" />
                <p className="tag absolute inset-0 flex items-center justify-center">
                  Écran mobile
                </p>
              </div>
            </div>
          </div>

          <div>
            <p className="tag">Chiffre de preuve</p>
            <div className="mt-4 grid grid-cols-3 gap-px bg-line">
              {[
                { v: '8', l: 'projets' },
                { v: '12', l: 'compétences' },
                { v: '2021', l: 'depuis' },
              ].map((c) => (
                <div key={c.l} className="bg-paper px-4 py-5">
                  <p className="t3 text-accent">{c.v}</p>
                  <p className="tag mt-2">{c.l}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="tag">Étiquette de technologie</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {['Go', 'React', 'TypeScript', 'PostgreSQL', 'Docker'].map((t) => (
                <span key={t} className="tag border border-line px-2.5 py-1">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      <section className="mt-(--spacing-section) border-t border-line pt-10">
        <p className="tag">05 — Règles d’emploi</p>
        <ul className="mt-6 max-w-3xl space-y-3 text-prose">
          {[
            'Aucun rayon de bordure, sauf le cadre de téléphone — un téléphone a des coins ronds, pas une carte.',
            'Aucune ombre portée : la profondeur se fait au filet et au fond de surface.',
            'Le vermillon ne s’emploie jamais sur une grande surface : un bouton, un chiffre, une flèche au survol.',
            'Le vert bouteille est réservé aux compétences humaines, face au versant technique.',
            'Les métadonnées — dates, technologies, compteurs — sont toujours en mono, toujours en capitales.',
            'Chaque projet mis en avant affiche au moins une capture réelle de son interface.',
          ].map((r) => (
            <li key={r} className="flex gap-3 border-b border-line pb-3">
              <span className="text-accent">—</span>
              <span className="text-sm leading-relaxed">{r}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
