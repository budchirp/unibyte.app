import type React from 'react'

import { getTranslations } from 'next-intl/server'

import { ForgotPasswordClientPage } from './page.client'
import { requireAnonymous } from '@/lib/auth'
import { createMetadata } from '@/lib/metadata'

import { Section } from '@trash-kit/ui'

import type { Metadata } from 'next'

const ForgotPasswordPage: React.FC = async (): Promise<React.ReactNode> => {
  await requireAnonymous()

  return (
    <Section>
      <ForgotPasswordClientPage />
    </Section>
  )
}

export default ForgotPasswordPage

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations()

  return createMetadata(t('auth.forgot_password.title'), t('seo.forgot_password'))
}
