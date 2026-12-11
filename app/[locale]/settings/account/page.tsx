import { getTranslations } from 'next-intl/server'

import { AccountClientPage } from './page.client'
import { requireSession } from '@/lib/auth'
import { LINKS } from '@/lib/link'
import { createPrivateMetadata } from '@/lib/metadata'

import type { Metadata } from 'next'

export default async function Page() {
  const { token, user } = await requireSession(LINKS.settings.account)

  return <AccountClientPage token={token} user={user} />
}

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations()

  return createPrivateMetadata(t('settings.account.title'), t('seo.settings.account'))
}
