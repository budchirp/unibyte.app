import { ApplicationDetailClientPage } from './page.client'
import { getTranslations } from 'next-intl/server'
import { getDeveloperApplication } from '@/lib/developer-application'
import { LINKS } from '@/lib/link'
import { createPrivateMetadata } from '@/lib/metadata'

import type { DynamicPageProps } from '@/types/app/page'
import type { Metadata } from 'next'

export default async function Page({ params }: DynamicPageProps) {
  const { id } = await params
  const { token, application } = await getDeveloperApplication(id, LINKS.developers.application(id))

  return (
    <ApplicationDetailClientPage
      key={application.error ? id : application.data.id}
      token={token}
      application={application.error ? null : application.data}
      error={application.error ? application.message : null}
    />
  )
}

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations()

  return createPrivateMetadata(
    t('developers.applications.detail_title'),
    t('seo.developers.application')
  )
}
