import type React from 'react'

import { getTranslations } from 'next-intl/server'

import { ResetPasswordClientPage } from './page.client'
import { createMetadata } from '@/lib/metadata'

import { Section } from '@trash-kit/ui'

import type { DynamicPageProps } from '@/types/app/page'
import type { Metadata } from 'next'

const ResetPasswordPage: React.FC<DynamicPageProps> = async ({
  searchParams
}: DynamicPageProps): Promise<React.ReactNode> => {
  const { token } = await searchParams

  return (
    <Section>
      <ResetPasswordClientPage token={token || null} />
    </Section>
  )
}

export default ResetPasswordPage

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations()

  return createMetadata(t('auth.reset_password.title'), t('seo.reset_password'))
}
