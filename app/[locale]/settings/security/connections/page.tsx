import { getTranslations } from 'next-intl/server'

import { ConnectionsClientPage } from './page.client'
import { requireSession } from '@/lib/auth'
import { LINKS } from '@/lib/link'
import { createPrivateMetadata } from '@/lib/metadata'
import { ConnectionService } from '@/service/connection'

import type { Metadata } from 'next'

export default async function Page() {
  const { token } = await requireSession(LINKS.settings.connections)
  const response = await ConnectionService.getAll(token)

  return (
    <ConnectionsClientPage
      token={token}
      initialConnections={response.error ? [] : response.data}
      initialError={response.error ? response.message : null}
    />
  )
}

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations()

  return createPrivateMetadata(t('settings.connection.title'), t('seo.settings.connections'))
}
