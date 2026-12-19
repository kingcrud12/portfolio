import type { Metadata } from 'next'
import Image from 'next/image'

import RichText from '@/components/RichText'
import { getPresentation, getProfil } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Présentation',
  description: 'Mes valeurs, mon projet, mes qualités et mes centres d’intérêt.',
}

/**
 * Article de présentation dans sa page dédiée, structuré autour
 * des 4 notions imposées par la grille.
 */
export default async function PagePresentation() {
  const [profil, presentation] = await Promise.all([getProfil(), getPresentation()])

  const sections = [
    { id: 'valeurs', titre: 'Mes valeurs', contenu: presentation.valeurs },
    { id: 'projet', titre: 'Mon projet professionnel et personnel', contenu: presentation.projet },
    { id: 'qualites', titre: 'Mes principales qualités humaines', contenu: presentation.qualites },
    { id: 'interets', titre: 'Mes principaux centres d’intérêt', contenu: presentation.interets },
  ]

  return (
    <article className="mx-auto max-w-3xl px-5 py-16">
      <header className="border-b border-(--color-border) pb-10">
        <p className="eyebrow">
          Présentation
        </p>
        <h1 className="display display-lg mt-5">
          {presentation.titre}
        </h1>
        {presentation.chapeau && (
          <p className="lede mt-6">
            {presentation.chapeau}
          </p>
        )}

        <div className="mt-8 flex items-center gap-4">
          {profil.photoUrl ? (
            <Image
              src={profil.photoUrl}
              alt={`${profil.prenom} ${profil.nom}`}
              width={56}
              height={56}
              className="h-14 w-14 object-cover grayscale"
            />
          ) : null}
          <div>
            <p className="text-sm font-semibold">
              {profil.prenom} {profil.nom}
            </p>
            <p className="text-xs text-(--color-muted)">{profil.titre}</p>
          </div>
        </div>
      </header>

      {/* Sommaire : rend la structure de l'article immédiatement visible */}
      <nav aria-label="Sommaire" className="mt-10 panel p-5">
        <p className="text-xs tracking-widest text-(--color-muted) uppercase">
          Sommaire
        </p>
        <ol className="mt-3 space-y-1.5">
          {sections.map((s, i) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="text-sm text-(--color-muted) transition-colors hover:text-(--color-accent)"
              >
                <span className="display-sm text-(--color-accent)">
                  {String(i + 1).padStart(2, '0')}.
                </span>{' '}
                {s.titre}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="mt-12 space-y-14">
        {sections.map((s, i) => (
          <section key={s.id} id={s.id} className="scroll-mt-28">
            <h2 className="mb-4 flex items-baseline gap-3 text-2xl font-bold">
              <span className="text-sm text-(--color-accent)">
                {String(i + 1).padStart(2, '0')}
              </span>
              {s.titre}
            </h2>
            <RichText value={s.contenu} />
          </section>
        ))}
      </div>
    </article>
  )
}
