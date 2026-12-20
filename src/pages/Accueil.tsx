import ProjetsRecents from "@/components/ProjetsRecents";
import TravaillonsEnsemble from "@/components/TravaillonsEnsemble";
import SceneAppareils from "@/components/SceneAppareils";
import TexteRevele from "@/components/TexteRevele";
import { profil } from "@/content";

/**
 * Page d'accueil — pour l'instant réduite à la hero et aux deux blocs de
 * texte.
 *
 * Le texte est traité en éditorial : un titre-déclaration qui occupe la
 * largeur de sa colonne, un sous-titre en appui, rien d'autre. La scène
 * d'appareils apporte la preuve visuelle, et le vide autour fait le reste.
 */
export default function Accueil() {
  return (
    <>
      <section className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1400px] flex-col justify-center px-6 py-10 sm:px-10 sm:py-16">
        <div className="grid items-center gap-12 xl:grid-cols-[1.15fr_1fr] xl:gap-16">
          {/* Texte */}
          <div className="min-w-0">
            <p className="tag">
              {profil.ville ? `Portfolio — ${profil.ville}` : "Portfolio"}
            </p>

            {/* Aucune coupure forcée : sur un titre de douze mots, un saut
                de ligne imposé tombe au mauvais endroit dès que la fenêtre
                change. L'équilibrage automatique s'en sort mieux. */}
            <h1 className="t-hero mt-6 max-w-2xl sm:mt-8">
              Je conçois des applications web et mobiles fluides, pensées pour
              vos utilisateurs
            </h1>

            <p className="lede mt-6 max-w-xl text-balance sm:mt-8">
              Développeur web & mobile, j’accompagne startups et entreprises de
              l’idée au déploiement — avec un code propre, maintenable et
              orienté produit.
            </p>
          </div>

          {/* Appareils */}
          <SceneAppareils />
        </div>
      </section>

      {/* ================================================================ */}
      {/* Déclaration et paragraphe d'appui : une seule vue traversée, les
          mots du second prennent le relais de ceux du premier — aucun écran
          vide ne s'intercale entre les deux. */}
      <TexteRevele
        id="a-propos"
        hauteur="h-[230svh]"
        blocs={[
          {
            texte:
              "Je transforme votre idée en produit qui tourne. Du premier atelier jusqu\u2019au déploiement, sans rupture ni intermédiaire. Du logiciel livré, testé, maintenu.",
            className: "t-declaration",
            largeur: "max-w-3xl",
          },
          {
            texte:
              "Des applications publiées sur l\u2019App Store et Google Play, des plateformes web en production : le mobile, le web et l\u2019automatisation des tests sont trois métiers que je pratique ensemble, et c\u2019est ce qui me permet de livrer vite sans livrer fragile.",
            className: "t-appui",
            largeur: "max-w-xl",
            aligne: "droite",
            espace: "mt-10 sm:mt-12",
          },
        ]}
      />
      <ProjetsRecents />

      <TravaillonsEnsemble />
    </>
  );
}
