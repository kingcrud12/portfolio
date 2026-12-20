import { Link, Navigate, useParams } from 'react-router-dom'

import EnTetePage from '@/components/EnTetePage'
import Reveal from '@/components/Reveal'
import { projetParSlug, projetSuivant, projets, visuelsDe } from '@/content'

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
          <>
            <dl className="mt-10 grid gap-8 border-t border-line pt-8 sm:mt-14 sm:gap-10 sm:pt-10 sm:grid-cols-3">
              <div>
                <dt className="tag">Rôle & prestations</dt>
                <dd className="mt-4">
                  <p className="text-ink">{projet.role}</p>
                  <ul className="mt-2">
                    {projet.services.map((service) => (
                      <li key={service} className="text-prose">
                        {service}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div>
                <dt className="tag">Lieu & année</dt>
                <dd className="mt-4 text-prose">
                  {projet.lieu}
                  <br />
                  {projet.annee}
                </dd>
              </div>
              <div>
                <dt className="tag">État</dt>
                <dd className="mt-4 text-prose">{projet.etat}</dd>
              </div>
            </dl>

            {/* Le lien n'apparaît que si le projet est visitable : un bouton
                qui mène à une page morte coûte plus qu'il ne rapporte. */}
            {projet.lien && (
              <a
                href={projet.lien.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ink mt-10"
              >
                {projet.lien.libelle} ↗
              </a>
            )}
          </>
        }
      />

      {/* Le visuel : c'est la preuve que le produit existe, donc il occupe
          toute la largeur de l'écran. Pas de cadre autour — un encadrement
          traite une capture comme une illustration, alors qu'elle est la
          pièce à conviction. Une bande teintée la pose, un filet la termine
          et une légende la nomme. */}
      {/* Les visuels respirent : ils s'alignent sur la colonne du titre et
          s'arrêtent bien avant le bord droit. Une capture qui touche les
          deux bords de la fenêtre écrase le texte qui l'entoure, et une
          capture encadrée au filet se lit comme une vignette. Ni l'un ni
          l'autre : une image posée sur la page, tenue par la grille, et un
          filet sous elle en guise de sol. */}
      <div className="px-6 py-(--spacing-section) sm:px-10">
        <div className="mx-auto max-w-[1400px]">
          {visuelsDe(projet).map((visuel) => (
            <figure key={visuel.src} className="mb-14 w-full max-w-[64rem] last:mb-0 sm:mb-20">
              <Reveal>
                <img
                  src={visuel.src}
                  alt={visuel.alt}
                  className={
                    visuel.cadre === 'large'
                      ? // Le filet sert de sol à la capture
                        'block h-auto w-full border-b border-line'
                      : // Un téléphone n'a pas besoin de sol : il se tient seul
                        'block h-auto w-[min(17rem,62vw)]'
                  }
                />
              </Reveal>
              <figcaption className="tag mt-4">{visuel.alt}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-[1400px] gap-6 px-6 pb-(--spacing-section) sm:px-10 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
        <div>
          <h2 className="tag">Le contexte</h2>
        </div>
        <Reveal>
          <p className="t-appui max-w-2xl">{projet.contexte}</p>
        </Reveal>
      </div>

      <section className="border-t border-line px-6 py-(--spacing-section) sm:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-6 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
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
        <div className="mx-auto grid max-w-[1400px] gap-6 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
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
        <div className="mx-auto grid max-w-[1400px] gap-6 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <h2 className="tag">Pile technique</h2>
          <div className="grid max-w-2xl gap-8 md:grid-cols-2">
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

      {/* Jamais de cul-de-sac : le projet suivant, puis la liste entière */}
      <nav className="border-t border-line px-6 py-10 sm:px-10 sm:py-14">
        <div className="mx-auto max-w-[1400px]">
          <p className="tag">Projet suivant</p>
          <Link to={`/projets/${suivant.slug}`} className="group mt-6 block">
            <div className="flex items-baseline justify-between gap-4 border-b border-line py-6 transition-transform duration-500 ease-out group-hover:translate-x-2 sm:gap-8">
              <span className="t-projet">{suivant.nom}</span>
              <span className="shrink-0 text-xl">→</span>
            </div>
          </Link>

          <Link
            to="/#travaux"
            className="group mt-6 flex items-baseline justify-between gap-8 py-2"
          >
            <span className="tag transition-colors group-hover:text-ink">
              Tous les travaux
            </span>
            <span className="tag transition-colors group-hover:text-ink">
              {String(projets.length).padStart(2, '0')}
            </span>
          </Link>
        </div>
      </nav>
    </article>
  )
}
