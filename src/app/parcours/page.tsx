import type { Metadata } from 'next'

import EnTetePage from '@/components/EnTetePage'
import Frise from '@/components/Frise'
import { getExperiences } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Parcours',
  description: 'Mon parcours professionnel et ma formation, présentés sur une frise.',
}

export default async function PageParcours() {
  const experiences = await getExperiences()

  // Antichronologique : la plus récente en premier (exigence de la grille).
  const triees = [...experiences].sort(
    (a, b) => new Date(b.dateDebut).getTime() - new Date(a.dateDebut).getTime(),
  )

  return (
    <div className="mx-auto max-w-4xl px-5 py-16">
      <EnTetePage
        surtitre="Parcours"
        titre="Expériences, formations et certifications"
        chapeau="Présentées de la plus récente à la plus ancienne. Ouvrez le détail d’une étape pour accéder aux missions et aux liens vers les réalisations et compétences associées."
      />

      <div className="mt-12">
        <Frise experiences={triees} />
      </div>
    </div>
  )
}
