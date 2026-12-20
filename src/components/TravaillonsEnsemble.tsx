import { profil } from '@/content'

/**
 * Section de clôture : l'appel au contact.
 *
 * C'est le dernier écran, donc le seul endroit où l'adresse de courriel
 * s'affiche en grand. Un seul chemin est proposé — écrire — parce qu'une page
 * qui offre quatre façons de prendre contact n'en obtient aucune.
 */
export default function TravaillonsEnsemble() {
  return (
    <section
      id="contact"
      className="border-t border-line bg-surface px-6 py-(--spacing-section) sm:px-10"
    >
      <div className="mx-auto max-w-[1400px]">
        <p className="tag">Disponible pour de nouveaux projets</p>

        <h2 className="t1 mt-6 max-w-4xl sm:mt-8">Travaillons ensemble</h2>

        <p className="lede mt-6 max-w-xl sm:mt-8">
          Un besoin à cadrer, une application à livrer, une équipe à renforcer :
          dites-moi où vous en êtes, je vous réponds sous vingt-quatre heures.
        </p>

        {/* L'adresse en grand : c'est l'action de la page. */}
        <a
          href={`mailto:${profil.email}`}
          className="group mt-10 block border-t border-line pt-8 sm:mt-14"
        >
          <span className="t-courriel block transition-colors duration-300 group-hover:text-accent">
            {profil.email}
          </span>
        </a>

        <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-3 border-t border-line pt-8">
          {profil.telephone && (
            <p className="tag">
              Téléphone <span className="ml-3 text-ink">{profil.telephone}</span>
            </p>
          )}
          {profil.ville && (
            <p className="tag">
              Lieu <span className="ml-3 text-ink">{profil.ville}, France</span>
            </p>
          )}
          <p className="tag">
            Délai de réponse <span className="ml-3 text-ink">24 heures</span>
          </p>
        </div>
      </div>
    </section>
  )
}
