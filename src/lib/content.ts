import { client } from '@/sanity/client'
import {
  competenceQuery,
  competencesQuery,
  experiencesQuery,
  presentationQuery,
  profilQuery,
  realisationQuery,
  realisationsQuery,
} from '@/sanity/queries'
import type {
  Competence,
  Experience,
  Presentation,
  Profil,
  Realisation,
} from '@/sanity/types'
import {
  competenceDetailFallback,
  competencesDeRealisation,
  competencesFallback,
  experiencesFallback,
  presentationFallback,
  profilFallback,
  realisationDetailFallback,
  realisationsDeCompetence,
  realisationsFallback,
} from '@/data/fallback'

/**
 * Chaque accesseur interroge Sanity si le projet est configuré, et retombe
 * sinon sur le gabarit local. Une erreur réseau ne doit jamais casser la page.
 *
 * Les `tags` rattachent la réponse au cache de Next : le webhook Sanity
 * (/api/revalidate) appelle revalidateTag(_type) à la publication, ce qui
 * régénère les seules pages concernées sans rebuild complet.
 */
async function fetchOr<T>(
  query: string,
  params: Record<string, unknown>,
  fallback: T,
  tags: string[],
): Promise<T> {
  if (!client) return fallback
  try {
    const data = await client.fetch<T>(query, params, {
      // Depuis Next 15, fetch n'est plus mis en cache par défaut. Sans
      // force-cache la réponse n'entre pas dans le Data Cache, donc
      // revalidateTag n'a rien à invalider et les pages statiques restent
      // figées sur les données du build.
      cache: 'force-cache',
      next: { tags },
    })
    return data ?? fallback
  } catch (error) {
    console.error('Sanity fetch failed, using fallback content:', error)
    return fallback
  }
}

export async function getProfil(): Promise<Profil> {
  return fetchOr(profilQuery, {}, profilFallback, ['profil'])
}

export async function getPresentation(): Promise<Presentation> {
  return fetchOr(presentationQuery, {}, presentationFallback, ['presentation'])
}

export async function getCompetences(): Promise<Competence[]> {
  const data = await fetchOr<Competence[]>(competencesQuery, {}, competencesFallback, [
    'competence',
  ])
  return data.length ? data : competencesFallback
}

export async function getCompetence(slug: string): Promise<Competence | null> {
  const local = competencesFallback.find((c) => c.slug === slug)
  let fallback: Competence | null = null

  if (local) {
    const realisationsLiees = realisationsDeCompetence(slug)
    const detail = competenceDetailFallback()
    fallback = {
      ...local,
      ...detail,
      realisations: realisationsLiees,
      // La grille impose qu'une anecdote renvoie vers la réalisation évoquée.
      anecdotes: detail.anecdotes?.map((a, i) => ({
        ...a,
        realisation: realisationsLiees[i] ?? realisationsLiees[0] ?? null,
      })),
    }
  }

  // La fiche cite ses réalisations liées : elle doit aussi se régénérer
  // quand une réalisation change.
  return fetchOr<Competence | null>(competenceQuery, { slug }, fallback, [
    'competence',
    'realisation',
  ])
}

export async function getRealisations(): Promise<Realisation[]> {
  const withLinks = realisationsFallback.map((r) => ({
    ...r,
    competences: competencesDeRealisation(r.slug),
  }))
  const data = await fetchOr<Realisation[]>(realisationsQuery, {}, withLinks, [
    'realisation',
    'competence',
  ])
  return data.length ? data : withLinks
}

export async function getRealisation(slug: string): Promise<Realisation | null> {
  const local = realisationsFallback.find((r) => r.slug === slug)
  const fallback: Realisation | null = local
    ? {
        ...local,
        ...realisationDetailFallback(),
        competences: competencesDeRealisation(slug),
      }
    : null
  return fetchOr<Realisation | null>(realisationQuery, { slug }, fallback, [
    'realisation',
    'competence',
  ])
}

export async function getExperiences(): Promise<Experience[]> {
  const data = await fetchOr<Experience[]>(experiencesQuery, {}, experiencesFallback, [
    'experience',
  ])
  return data.length ? data : experiencesFallback
}
