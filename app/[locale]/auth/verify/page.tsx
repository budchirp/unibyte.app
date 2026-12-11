import type React from 'react'

import { getLocale, getTranslations } from 'next-intl/server'

import { VerifyEmailClientPage } from './page.client'
import { requireSession } from '@/lib/auth'
import { redirect } from '@/lib/i18n/navigation'
import { LINKS } from '@/lib/link'
import { createPrivateMetadata } from '@/lib/metadata'

import { Section } from '@trash-kit/ui'

import type { DynamicPageProps } from '@/types/app/page'
import type { Metadata } from 'next'

const VerifyEmailPage: React.FC<DynamicPageProps> = async ({
  searchParams
}: DynamicPageProps): Promise<React.ReactNode> => {
  const params = await searchParams
  const token = params.token ?? null

  const { user } = await requireSession(
    token ? `${LINKS.auth.verify}?token=${encodeURIComponent(token)}` : LINKS.dashboard
  )

  if (user.verified) {
    redirect({
      href: LINKS.dashboard,
      locale: await getLocale()
    })
  }

  return (
    <Section>
      <VerifyEmailClientPage token={token} />
    </Section>
  )
}

export default VerifyEmailPage

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations()

  return createPrivateMetadata(t('auth.verification.verify_title'), t('seo.verify_email'))
}
