import { NewApplicationClientPage } from './page.client'
import { getTranslations } from 'next-intl/server'
import { requireDeveloper } from '@/lib/auth'
import { LINKS } from '@/lib/link'
import { createPrivateMetadata } from '@/lib/metadata'

import type { Metadata } from 'next'

export default async function Page() {
  const { token } = await requireDeveloper(LINKS.developers.newApplication)

  return <NewApplicationClientPage token={token} />
}

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations()

  return createPrivateMetadata(
    t('developers.applications.new.title'),
    t('seo.developers.new_application')
  )
}
