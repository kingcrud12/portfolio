import type { ReactNode } from 'react'

/**
 * En-tête commun aux pages intérieures.
 *
 * Même gabarit partout — surtitre, titre, chapô — pour qu'on sache toujours
 * où l'on est sans avoir à relire la barre de navigation.
 */
export default function EnTetePage({
  surtitre,
  titre,
  chapo,
  enfants,
}: {
  surtitre: string
  titre: string
  chapo?: string
  enfants?: ReactNode
}) {
  return (
    <header className="border-b border-line px-6 pt-20 pb-12 sm:px-10 sm:pt-32 sm:pb-16">
      <div className="mx-auto max-w-[1400px]">
        <p className="tag">{surtitre}</p>
        <h1 className="t1 mt-6 max-w-4xl sm:mt-8">{titre}</h1>
        {chapo && <p className="lede mt-6 max-w-2xl sm:mt-8">{chapo}</p>}
        {enfants}
      </div>
    </header>
  )
}
