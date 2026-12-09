import { NewApplicationClientPage } from './page.client'
import { requireDeveloper } from '@/lib/auth'
import { LINKS } from '@/lib/link'

export default async function Page() {
  const { token } = await requireDeveloper(LINKS.developers.newApplication)

  return <NewApplicationClientPage token={token} />
}
