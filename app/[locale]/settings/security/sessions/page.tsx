import jsonwebtoken from 'jsonwebtoken'

import { SessionsClientPage } from './page.client'
import { requireSession } from '@/lib/auth'
import { LINKS } from '@/lib/link'
import { SessionService } from '@/service/session'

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
