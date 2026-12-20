import EnTetePage from '@/components/EnTetePage'
import LienSuivant from '@/components/LienSuivant'
import Reveal from '@/components/Reveal'
import { apropos, parcours, profil } from '@/content'

/** « 2024-03 » devient « mars 2024 ». */
function mois(valeur: string) {
  const [annee, mois] = valeur.split('-')
  const date = new Date(Number(annee), Number(mois) - 1, 1)
  return new Intl.DateTimeFormat('fr-FR', {
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export default function APropos() {
  return (
    <>
      <EnTetePage
        surtitre="À propos"
        titre={apropos.titre}
        enfants={
          <dl className="mt-10 grid gap-8 border-t border-line pt-8 sm:mt-14 sm:gap-10 sm:pt-10 sm:grid-cols-3">
            <div>
              <dt className="tag">Poste actuel</dt>
              <dd className="mt-4 text-prose">
                {parcours[0].intitule}
                <br />
                {parcours[0].lieu}
              </dd>
            </div>
            <div>
              <dt className="tag">Lieu</dt>
              <dd className="mt-4 text-prose">{profil.ville}, France</dd>
            </div>
            <div>
              <dt className="tag">Disponibilité</dt>
              <dd className="mt-4 text-prose">
                Missions freelance et postes en CDI
              </dd>
            </div>
          </dl>
        }
      />

      <section className="px-6 py-(--spacing-section) sm:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
          <div className="max-w-2xl">
            {apropos.paragraphes.map((p) => (
              <Reveal key={p.slice(0, 24)} className="mb-8 last:mb-0">
                <p className="t-appui">{p}</p>
              </Reveal>
            ))}
          </div>

          {/* Le portrait, posé sans cadre, sur le filet qui lui sert de sol */}
          <div className="justify-self-start lg:justify-self-end">
            <img
              src="/images/moi-detoure.webp"
              alt="Yann Dipita"
              width={1100}
              height={1326}
              className="block h-auto w-[min(22rem,80vw)] border-b border-line"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-surface px-6 py-(--spacing-section) sm:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-8 lg:grid-cols-[1fr_2fr] lg:gap-24">
          <h2 className="tag">Ce à quoi je me tiens</h2>
          <div className="max-w-2xl">
            {apropos.principes.map((principe) => (
              <Reveal key={principe.titre}>
                <div className="border-b border-line py-8 first:pt-0">
                  <h3 className="t3">{principe.titre}</h3>
                  <p className="mt-4 text-prose">{principe.corps}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line px-6 py-(--spacing-section) sm:px-10">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="tag">Comment se passe un projet</h2>
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {apropos.methode.map((etape) => (
              <Reveal key={etape.etape}>
                <div className="border-t border-line pt-6">
                  <p className="tag">{etape.etape}</p>
                  <h3 className="t4 mt-4">{etape.titre}</h3>
                  <p className="mt-3 text-prose">{etape.corps}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line px-6 py-(--spacing-section) sm:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-8 lg:grid-cols-[1fr_2fr] lg:gap-24">
          <h2 className="tag">Parcours</h2>
          <ul className="max-w-2xl">
            {parcours.map((etape) => (
              <li
                key={`${etape.intitule}-${etape.debut}`}
                className="grid gap-2 border-b border-line py-6 sm:grid-cols-[1fr_auto] sm:items-baseline"
              >
                <div>
                  <p className="t4">{etape.intitule}</p>
                  <p className="mt-1 text-mute">{etape.lieu}</p>
                </div>
                <p className="tag sm:text-right">
                  {mois(etape.debut)} — {etape.fin ? mois(etape.fin) : 'aujourd’hui'}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LienSuivant surtitre="Page suivante" titre="Contact" to="/contact" />
    </>
  )
}
