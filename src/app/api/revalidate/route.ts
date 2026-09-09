import { revalidateTag } from 'next/cache'
import { type NextRequest, NextResponse } from 'next/server'
import { parseBody } from 'next-sanity/webhook'

/**
 * Webhook appelé par Sanity à chaque publication.
 *
 * Sanity signe la requête (en-tête sanity-webhook-signature) avec le secret
 * partagé : parseBody rejette tout appel non signé, ce qui évite qu'un tiers
 * puisse déclencher des revalidations en boucle.
 *
 * Le corps attendu est { _type } — on invalide le tag correspondant, posé sur
 * les requêtes de src/lib/content.ts.
 */
type WebhookPayload = { _type: string }

export async function POST(req: NextRequest) {
  try {
    const { isValidSignature, body } = await parseBody<WebhookPayload>(
      req,
      process.env.SANITY_REVALIDATE_SECRET,
    )

    if (!isValidSignature) {
      return NextResponse.json({ message: 'Signature invalide' }, { status: 401 })
    }

    if (!body?._type) {
      return NextResponse.json({ message: '_type manquant' }, { status: 400 })
    }

    revalidateTag(body._type)

    return NextResponse.json({
      revalidated: true,
      type: body._type,
      now: Date.now(),
    })
  } catch (error) {
    console.error('Revalidation échouée:', error)
    const message = error instanceof Error ? error.message : 'Erreur inconnue'
    return NextResponse.json({ message }, { status: 500 })
  }
}
