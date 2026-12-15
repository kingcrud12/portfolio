/**
 * En-tête de page : surtitre, titre, chapeau.
 * Partagé par toutes les pages de second niveau pour que le point de départ
 * du regard soit au même endroit d'une page à l'autre.
 */
export default function EnTetePage({
  surtitre,
  titre,
  chapeau,
}: {
  surtitre: string
  titre: string
  chapeau?: string
}) {
  return (
    <header className="max-w-2xl">
      <p className="surtitre">{surtitre}</p>
      <h1 className="mt-4 font-display text-3xl font-bold sm:text-[2.5rem] sm:leading-[1.1]">
        {titre}
      </h1>
      {chapeau && (
        <p className="mt-5 text-[17px] leading-relaxed text-(--color-prose)">
          {chapeau}
        </p>
      )}
    </header>
  )
}
