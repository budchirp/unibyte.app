import type { Metadata } from 'next'

import { CONSTANTS } from '@/lib/constants'

export const createMetadata = (title: string, description: string, rest?: Metadata): Metadata => {
  const { openGraph, twitter, ...restMetadata } = rest || {}

  return {
    title,
    description,
    applicationName: CONSTANTS.APP_NAME,

    openGraph: {
      type: 'website',
      siteName: CONSTANTS.APP_NAME,
      title,
      description,
      ...openGraph
    },

    twitter: {
      card: 'summary',
      title,
      description,
      ...twitter
    },

    ...restMetadata
  }
}

export const createPrivateMetadata = (
  title: string,
  description: string,
  rest?: Metadata
): Metadata =>
  createMetadata(title, description, {
    ...rest,
    robots: {
      index: false,
      follow: false
    }
  })
