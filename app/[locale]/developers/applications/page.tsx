import type React from 'react'

import { ApplicationsClientPage } from './page.client'
import { requireSession } from '@/lib/auth'
import { redirect } from '@/lib/i18n/navigation'
import { LINKS } from '@/lib/link'
import { withRedirect } from '@/lib/redirect'
import { ApplicationService } from '@/service/application'
import { getLocale, getTranslations } from 'next-intl/server'
import { createPrivateMetadata } from '@/lib/metadata'

import type { Metadata } from 'next'

const Page: React.FC = async (): Promise<React.ReactNode> => {
  const { token, user } = await requireSession(LINKS.developers.applications)

  if (!user.profile?.dev) {
    return <ApplicationsClientPage token={token} applications={null} />
  }

  const applications = await ApplicationService.getAll(token)
  if (applications.error && applications.status === 401) {
    redirect({
      href: withRedirect(LINKS.auth.signIn, LINKS.developers.applications),
      locale: await getLocale()
    })
  }

  return (
    <ApplicationsClientPage
      token={token}
      applications={applications.error ? [] : applications.data}
      error={applications.error ? applications.message : null}
    />
  )
}

export default Page

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations()

  return createPrivateMetadata(t('developers.applications.title'), t('seo.developers.applications'))
}
