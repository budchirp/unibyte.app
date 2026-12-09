import type React from 'react'

import { LegalPage } from '@/components/app/legal/legal-page'
import { createMetadata } from '@/lib/metadata'
import { getTranslations } from 'next-intl/server'

import type { Metadata } from 'next'

const PrivacyPolicyPage: React.FC = async (): Promise<React.ReactNode> => {
  const t = await getTranslations()

  return <LegalPage t={t} scope='legal.privacy' />
}

export default PrivacyPolicyPage

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations('legal.privacy')

  return createMetadata(t('title'), t('description'))
}
