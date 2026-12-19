/**
 * Applique le thème choisi avant le premier rendu.
 *
 * Le script est injecté en clair dans le document et s'exécute avant que la
 * page ne s'affiche : sans cela, un visiteur en thème sombre verrait le fond
 * clair pendant une image avant la bascule.
 */
export default function ThemeScript() {
  const script = `
    try {
      var choix = localStorage.getItem('theme')
      if (choix === 'dark' || choix === 'light') {
        document.documentElement.setAttribute('data-theme', choix)
      }
    } catch (e) {}
  `

  return <script dangerouslySetInnerHTML={{ __html: script }} />
}
