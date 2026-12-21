import EnTetePage from "@/components/EnTetePage";
import LienSuivant from "@/components/LienSuivant";
import Reveal from "@/components/Reveal";
import { humaines, techniques, type Competence } from "@/content";

/**
 * Page des compétences.
 *
 * Techniques puis humaines, chacune avec une phrase qui dit ce qu'elle
 * permet de faire. Le niveau est rendu par un trait, pas par un
 * pourcentage affiché : un chiffre invite à comparer des compétences qui ne
 * se comparent pas, le trait donne seulement un ordre de grandeur.
 */
function Ligne({
  competence,
  teinte,
}: {
  competence: Competence;
  teinte: string;
}) {
  return (
    <Reveal>
      <div className="border-b border-line py-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h3 className="t3">{competence.titre}</h3>
        </div>

        <p className="mt-3 max-w-2xl text-prose">{competence.resume}</p>

        {/* Trait de niveau : une mesure relative, lue d'un coup d'œil */}
        <div
          className="mt-6 h-px w-full bg-line"
          role="img"
          aria-label={`Niveau estimé : ${competence.niveau} sur 100`}
        >
          <div
            className={`h-px ${teinte}`}
            style={{ width: `${competence.niveau}%` }}
          />
        </div>
      </div>
    </Reveal>
  );
}

export default function Competences() {
  return (
    <>
      <EnTetePage
        surtitre="Compétences"
        titre="Au-delà de la stack technique."
        chapo="Ici, pas de simple liste d’outils. Chaque compétence est traduite par son impact réel sur votre produit : moins de bugs en production, des mises en ligne sereines et un code qui tient la route"
        enfants={
          <dl className="mt-10 grid gap-8 border-t border-line pt-8 sm:mt-14 sm:gap-10 sm:pt-10 sm:grid-cols-3">
            <div>
              <dt className="tag">Techniques</dt>
              <dd className="mt-4 text-prose">
                {String(techniques.length).padStart(2, "0")}
              </dd>
            </div>
            <div>
              <dt className="tag">Humaines</dt>
              <dd className="mt-4 text-prose">
                {String(humaines.length).padStart(2, "0")}
              </dd>
            </div>
            <div>
              <dt className="tag">Mises en pratique</dt>
              <dd className="mt-4 text-prose">
                Sur les quatre projets de la page Travaux
              </dd>
            </div>
          </dl>
        }
      />

      <section className="px-6 py-(--spacing-section) sm:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-8 lg:grid-cols-[1fr_2fr] lg:gap-24">
          <div>
            <h2 className="t2">Techniques</h2>
            <p className="mt-4 max-w-xs text-mute">
              Ce que je construis, teste et mets en production moi-même.
            </p>
          </div>
          <div>
            {techniques.map((c) => (
              <Ligne key={c.slug} competence={c} teinte="bg-ink" />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-surface px-6 py-(--spacing-section) sm:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-8 lg:grid-cols-[1fr_2fr] lg:gap-24">
          <div>
            <h2 className="t2">Humaines</h2>
            <p className="mt-4 max-w-xs text-mute">
              Ce qui décide du résultat une fois que le code compile.
            </p>
          </div>
          <div>
            {humaines.map((c) => (
              <Ligne key={c.slug} competence={c} teinte="bg-human" />
            ))}
          </div>
        </div>
      </section>

      <LienSuivant surtitre="Page suivante" titre="À propos" to="/a-propos" />
    </>
  );
}
