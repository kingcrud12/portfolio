import { useEffect, useState } from 'react'

/**
 * Heure locale à Paris, remise à jour chaque minute.
 *
 * Le fuseau est écrit en dur plutôt que lu dans le navigateur : c'est mon
 * heure qui intéresse un client ou un recruteur à l'étranger, pas la sienne.
 * Le décalage affiché est calculé, donc il suit l'heure d'été sans
 * intervention.
 */
const FUSEAU = 'Europe/Paris'

function lire() {
  const maintenant = new Date()

  const heure = new Intl.DateTimeFormat('fr-FR', {
    timeZone: FUSEAU,
    hour: '2-digit',
    minute: '2-digit',
  }).format(maintenant)

  // « GMT+1 » ou « GMT+2 » selon la saison, ramené à la notation UTC.
  const partie = new Intl.DateTimeFormat('en-US', {
    timeZone: FUSEAU,
    timeZoneName: 'shortOffset',
  })
    .formatToParts(maintenant)
    .find((p) => p.type === 'timeZoneName')

  const decalage = (partie?.value ?? 'GMT+1').replace('GMT', 'UTC')

  return `${heure} ${decalage}`
}

export default function HeureLocale() {
  const [heure, setHeure] = useState(lire)

  useEffect(() => {
    // Première remise à jour au changement de minute, puis toutes les
    // minutes : inutile de réveiller le navigateur chaque seconde pour un
    // affichage qui n'a pas de secondes.
    const msAvantMinute = 60000 - (Date.now() % 60000)
    let intervalle: ReturnType<typeof setInterval> | null = null

    const amorce = setTimeout(() => {
      setHeure(lire())
      intervalle = setInterval(() => setHeure(lire()), 60000)
    }, msAvantMinute)

    return () => {
      clearTimeout(amorce)
      if (intervalle) clearInterval(intervalle)
    }
  }, [])

  return <time dateTime={heure}>{heure}</time>
}
