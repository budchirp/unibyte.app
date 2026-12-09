import type React from 'react'

import { SignUpClientPage } from '@/app/[locale]/auth/signup/page.client'
import { getTranslations } from 'next-intl/server'
import { requireAnonymous } from '@/lib/auth'
import { createMetadata } from '@/lib/metadata'
import { sanitize } from '@/lib/redirect'

import { Section } from '@trash-kit/ui'

import type { DynamicPageProps } from '@/types/app/page'
import type { Metadata } from 'next'

const SignUpPage: React.FC<DynamicPageProps> = async ({
  searchParams
}: DynamicPageProps): Promise<React.ReactNode> => {
  const { redirectTo } = await searchParams

  const url = sanitize(redirectTo)

  await requireAnonymous(url)

  return (
    <Section>
      <SignUpClientPage redirectTo={url} />
    </Section>
  )
}

export default SignUpPage

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations()

  return createMetadata(t('auth.sign_up.title'), t('seo.sign_up'))
}
