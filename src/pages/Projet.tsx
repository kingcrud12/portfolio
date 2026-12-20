import { Link, Navigate, useParams } from 'react-router-dom'

import EnTetePage from '@/components/EnTetePage'
import Reveal from '@/components/Reveal'
import { projetParSlug, projetSuivant } from '@/content'

/**
 * Page d'un projet.
 *
 * L'ordre suit la question que se pose un lecteur : de quoi s'agit-il,
 * pourquoi ce projet existe, ce que j'ai fait, ce que j'ai choisi et
 * pourquoi, avec quoi, et où ça en est. Les décisions sont la seule partie
 * qu'un autre développeur lira vraiment : elles ont leur place avant la
 * liste des outils.
 */
export default function Projet() {
  const { slug } = useParams()
  const projet = projetParSlug(slug)

  // Adresse inconnue : retour à la liste plutôt qu'une page d'erreur.
  if (!projet) return <Navigate to="/" replace />

  const suivant = projetSuivant(projet.slug)

  return (
    <article>
      <EnTetePage
        surtitre={`Projet — ${projet.annee}`}
        titre={projet.nom}
        chapo={projet.resume}
        enfants={
          <dl className="mt-12 grid gap-8 border-t border-line pt-8 sm:grid-cols-3">
            <div>
              <dt className="tag">Rôle</dt>
              <dd className="mt-3 text-prose">{projet.role}</dd>
            </div>
            <div>
              <dt className="tag">Nature</dt>
              <dd className="mt-3 text-prose">{projet.sujet}</dd>
            </div>
            <div>
              <dt className="tag">État</dt>
              <dd className="mt-3 text-prose">{projet.etat}</dd>
            </div>
          </dl>
        }
      />

      {/* Le visuel : c'est la preuve que le produit existe, donc il occupe
          toute la largeur de l'écran. Pas de cadre autour — un encadrement
          traite une capture comme une illustration, alors qu'elle est la
          pièce à conviction. Une bande teintée la pose, un filet la termine
          et une légende la nomme. */}
      <figure className="border-b border-line bg-surface">
        <Reveal>
          <img
            src={projet.image}
            alt={`Interface de ${projet.nom}`}
            className="block h-auto w-full"
          />
        </Reveal>
        <figcaption className="px-6 py-5 sm:px-10">
          <p className="tag mx-auto max-w-[1400px]">
            {projet.nom} — {projet.sujet}
          </p>
        </figcaption>
      </figure>

      <div className="mx-auto grid max-w-[1400px] gap-16 px-6 pb-(--spacing-section) sm:px-10 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
        <div>
          <h2 className="tag">Le contexte</h2>
        </div>
        <Reveal>
          <p className="t-appui max-w-2xl">{projet.contexte}</p>
        </Reveal>
      </div>

      <section className="border-t border-line px-6 py-(--spacing-section) sm:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <h2 className="tag">Ce que j’ai livré</h2>
          <ul className="max-w-2xl">
            {projet.travail.map((ligne) => (
              <li key={ligne} className="border-b border-line py-5 first:pt-0">
                <Reveal>
                  <p className="text-prose">{ligne}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-surface px-6 py-(--spacing-section) sm:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <h2 className="tag">Décisions</h2>
          <div className="max-w-2xl">
            {projet.decisions.map((decision) => (
              <Reveal key={decision.titre}>
                <div className="border-b border-line py-8 first:pt-0">
                  <h3 className="t3">{decision.titre}</h3>
                  <p className="mt-4 text-prose">{decision.corps}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line px-6 py-(--spacing-section) sm:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <h2 className="tag">Pile technique</h2>
          <div className="grid max-w-2xl gap-8 sm:grid-cols-2">
            {projet.pile.map((bloc) => (
              <div key={bloc.groupe}>
                <p className="tag">{bloc.groupe}</p>
                <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                  {bloc.outils.map((outil) => (
                    <li key={outil} className="text-prose">
                      {outil}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Jamais de cul-de-sac : le projet suivant, puis le contact */}
      <nav className="border-t border-line px-6 py-14 sm:px-10">
        <div className="mx-auto max-w-[1400px]">
          <p className="tag">Projet suivant</p>
          <Link to={`/projets/${suivant.slug}`} className="row mt-6 block">
            <div className="flex items-baseline justify-between gap-8 py-6">
              <span className="row-move t-projet">{suivant.nom}</span>
              <span className="row-arrow shrink-0 text-xl">→</span>
            </div>
          </Link>
        </div>
      </nav>
    </article>
  )
}
