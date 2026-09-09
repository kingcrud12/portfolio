# Portfolio — Expert en ingénierie du logiciel

Portfolio construit avec **Next.js 15** (App Router) et **Sanity v3** comme CMS.
L'architecture suit point par point la grille d'évaluation du diplôme.

## Démarrer

```bash
pnpm install
pnpm dev
```

Le site tourne sur http://localhost:3000 et le CMS sur http://localhost:3000/studio.

> Tant qu'aucun projet Sanity n'est configuré, le site s'affiche avec un contenu
> de secours (`src/data/fallback.ts`) : rien ne casse, mais tous les textes sont
> des gabarits marqués `[À COMPLÉTER]`.

## Connecter Sanity

1. Créez un projet sur [sanity.io/manage](https://sanity.io/manage) (offre gratuite).
2. Copiez `.env.local.example` en `.env.local` et renseignez votre `projectId` :

```bash
cp .env.local.example .env.local
```

```
NEXT_PUBLIC_SANITY_PROJECT_ID=votre_project_id
NEXT_PUBLIC_SANITY_DATASET=production
```

3. Dans les réglages du projet Sanity, ajoutez `http://localhost:3000` puis l'URL
   de production aux **CORS origins** (avec « Allow credentials »).
4. Relancez `pnpm dev`, ouvrez `/studio` et connectez-vous.

Dès qu'un document existe dans Sanity, il remplace automatiquement le contenu de secours.

## Ce qu'il faut saisir dans le Studio

| Rubrique | Quantité attendue | Points |
| --- | --- | --- |
| Profil (identité) | 1 document | — |
| Article de présentation | 1 document, 4 notions | 15 |
| Compétences | 10 minimum (4-6 techniques, 4-7 humaines) | 30 + 10 |
| Réalisations | 5, avec les 7 notions | 20 + 5 |
| Parcours | expériences, formations, certifications | 5 |

Chaque champ du Studio porte le libellé exact de la notion attendue par la grille.

### Points de vigilance

- **Navigation circulaire** : rattachez les compétences à chaque réalisation
  (champ « Compétences rattachées »). La relation inverse est calculée
  automatiquement, il n'y a rien à saisir deux fois.
- **Niveaux de compétence** : différenciez les valeurs. Un schéma où tout est à 90
  ne compare rien et la grille demande explicitement une comparaison.
- **Anecdotes** : chacune doit énoncer un résultat, votre valeur ajoutée, et
  pointer vers la réalisation concernée.
- **Orthographe** : 1 % de pénalité toutes les 5 fautes. Relisez dans le Studio
  avant publication.

## Structure

```
src/
├── app/
│   ├── page.tsx                    Accueil
│   ├── presentation/               Article de présentation (15 pts)
│   ├── competences/                Schéma comparatif + liste (10 pts)
│   │   └── [slug]/                 Article par compétence (30 pts)
│   ├── realisations/               Liste des réalisations (5 pts)
│   │   └── [slug]/                 Article par réalisation (20 pts)
│   ├── parcours/                   Frise antichronologique (5 pts)
│   ├── contact/                    Coordonnées (2 pts)
│   └── studio/                     Sanity Studio embarqué
├── components/
│   ├── Header.tsx                  Identité + menu persistant (3 pts)
│   ├── Footer.tsx                  Coordonnées sur chaque page
│   ├── SchemaCompetences.tsx       Radars + classement comparatif
│   ├── Frise.tsx                   Parcours, 2 niveaux de lecture
│   └── RichText.tsx                Rendu du contenu Sanity
├── sanity/
│   ├── schemas/                    Modèles de contenu
│   ├── queries.ts                  Requêtes GROQ
│   └── client.ts
├── lib/content.ts                  Accès aux données (Sanity ou secours)
└── data/fallback.ts                Gabarits à remplacer
```

## Déployer

Poussez le dépôt sur GitHub puis importez-le sur [Vercel](https://vercel.com).
Ajoutez les mêmes variables d'environnement dans les réglages du projet, et
n'oubliez pas d'ajouter l'URL de production aux CORS origins de Sanity.
