import jsonwebtoken from 'jsonwebtoken'
import { getTranslations } from 'next-intl/server'

import { SessionsClientPage } from './page.client'
import { requireSession } from '@/lib/auth'
import { LINKS } from '@/lib/link'
import { createPrivateMetadata } from '@/lib/metadata'
import { SessionService } from '@/service/session'

import type { Metadata } from 'next'

export default async function Page() {
  const { token } = await requireSession(LINKS.settings.sessions)
  const response = await SessionService.getAll(token)

  const decoded = jsonwebtoken.decode(token)
  const currentTokenId =
    decoded && typeof decoded === 'object' && typeof decoded.id === 'string' ? decoded.id : null

  return (
    <SessionsClientPage
      token={token}
      currentTokenId={currentTokenId}
      initialSessions={response.error ? [] : response.data}
      initialError={response.error ? response.message : null}
    />
  )
}

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations()

  return createPrivateMetadata(t('settings.session.title'), t('seo.settings.sessions'))
}
