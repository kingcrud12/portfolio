import EnTetePage from '@/components/EnTetePage'
import LienSuivant from '@/components/LienSuivant'
import Reveal from '@/components/Reveal'
import { profil } from '@/content'

/**
 * Page de contact.
 *
 * Pas de formulaire : un formulaire exige un serveur, un service tiers et
 * une page de remerciement, pour finir dans la même boîte de réception
 * qu'un courriel. L'adresse est donnée en grand, et la page dit ce qu'il
 * est utile d'y mettre.
 */
const aPreciser = [
  'Ce que vous voulez obtenir, décrit par l’usage plutôt que par la solution.',
  'L’échéance, même approximative, et ce qui la fixe.',
  'Ce qui existe déjà : code, maquettes, données, contraintes d’hébergement.',
  'Qui décide, et avec qui je travaillerai au quotidien.',
]

export default function Contact() {
  return (
    <>
      <EnTetePage
        surtitre="Contact"
        titre="Travaillons ensemble"
        chapo="Freelance ou poste en CDI, cadrage d’un besoin, reprise d’un projet en cours : écrivez-moi, je réponds sous vingt-quatre heures."
      />

      <section className="px-6 py-(--spacing-section) sm:px-10">
        <div className="mx-auto max-w-[1400px]">
          <a href={`mailto:${profil.email}`} className="group block">
            <span className="t-courriel block transition-colors duration-300 group-hover:text-accent">
              {profil.email}
            </span>
          </a>

          <dl className="mt-10 grid gap-8 border-t border-line pt-8 sm:mt-12 sm:grid-cols-3">
            {profil.telephone && (
              <div>
                <dt className="tag">Téléphone</dt>
                <dd className="mt-3 text-prose">
                  <a
                    href={`tel:${profil.telephone.replace(/\s/g, '')}`}
                    className="transition-colors hover:text-accent"
                  >
                    {profil.telephone}
                  </a>
                </dd>
              </div>
            )}
            <div>
              <dt className="tag">Lieu</dt>
              <dd className="mt-3 text-prose">
                {profil.ville}, France — à distance partout ailleurs
              </dd>
            </div>
            <div>
              <dt className="tag">Délai de réponse</dt>
              <dd className="mt-3 text-prose">24 heures</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="border-t border-line bg-surface px-6 py-(--spacing-section) sm:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-8 lg:grid-cols-[1fr_2fr] lg:gap-24">
          <div>
            <h2 className="t2">Ce qui m’aide à répondre vite</h2>
            <p className="mt-4 max-w-xs text-mute">
              Rien d’obligatoire. Chaque point évité est un aller-retour en moins.
            </p>
          </div>
          <ul className="max-w-2xl">
            {aPreciser.map((ligne) => (
              <li key={ligne} className="border-b border-line py-5 first:pt-0">
                <Reveal>
                  <p className="text-prose">{ligne}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <LienSuivant surtitre="Revenir aux" titre="Travaux récents" to="/#travaux" />
    </>
  )
}
