import type { SchemaTypeDefinition } from 'sanity'

import { blocContenu } from './blocContenu'
import { competence } from './competence'
import { experience } from './experience'
import { presentation } from './presentation'
import { profil } from './profil'
import { realisation } from './realisation'

export const schemaTypes: SchemaTypeDefinition[] = [
  profil,
  presentation,
  competence,
  realisation,
  experience,
  blocContenu,
]
