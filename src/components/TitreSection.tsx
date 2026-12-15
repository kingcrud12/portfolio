/**
 * Titre de section numéroté des articles (présentation, compétence,
 * réalisation). Le numéro est porté par un élément décoratif : il structure
 * la lecture à l'œil, mais n'est pas lu deux fois par un lecteur d'écran.
 */
export default function TitreSection({
  numero,
  children,
}: {
  numero: number
  children: React.ReactNode
}) {
  return (
    <h2 className="mb-5 flex items-baseline gap-4 border-b border-(--color-border) pb-3 font-display text-[1.75rem] font-bold">
      <span
        aria-hidden
        className="font-mono text-sm font-medium text-(--color-accent)"
      >
        {String(numero).padStart(2, '0')}
      </span>
      <span>{children}</span>
    </h2>
  )
}
