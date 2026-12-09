import { ConnectionsClientPage } from './page.client'
import { requireSession } from '@/lib/auth'
import { LINKS } from '@/lib/link'
import { ConnectionService } from '@/service/connection'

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
