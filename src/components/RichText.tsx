import { PortableText, type PortableTextComponents } from '@portabletext/react'
import type { PortableTextBlock } from '@portabletext/react'
import Image from 'next/image'
import Link from 'next/link'

import { urlFor } from '@/sanity/client'

const components: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      const url = urlFor(value)?.width(1200).url()
      if (!url) return null
      return (
        <figure className="my-8">
          <Image
            src={url}
            alt={value?.alt ?? ''}
            width={1200}
            height={675}
            className="w-full rounded-xl border border-(--color-border)"
          />
          {value?.alt && (
            <figcaption className="mt-2 text-xs text-(--color-muted)">
              {value.alt}
            </figcaption>
          )}
        </figure>
      )
    },
  },
  marks: {
    link: ({ value, children }) => (
      <a href={value?.href} target="_blank" rel="noreferrer">
        {children}
      </a>
    ),
    // Liens internes assurant la navigation circulaire depuis le corps des articles.
    lienCompetence: ({ value, children }) => {
      const slug = value?.reference?.slug?.current ?? value?.reference?.slug
      return slug ? <Link href={`/competences/${slug}`}>{children}</Link> : <>{children}</>
    },
    lienRealisation: ({ value, children }) => {
      const slug = value?.reference?.slug?.current ?? value?.reference?.slug
      return slug ? <Link href={`/realisations/${slug}`}>{children}</Link> : <>{children}</>
    },
  },
}

export default function RichText({ value }: { value?: PortableTextBlock[] }) {
  if (!value?.length) return null
  return (
    <div className="prose-portfolio">
      <PortableText value={value} components={components} />
    </div>
  )
}
