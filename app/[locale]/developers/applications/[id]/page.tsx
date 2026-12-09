import { ApplicationDetailClientPage } from './page.client'
import { getDeveloperApplication } from '@/lib/developer-application'
import { LINKS } from '@/lib/link'

import type { DynamicPageProps } from '@/types/app/page'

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
