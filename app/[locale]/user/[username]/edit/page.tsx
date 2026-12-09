import type React from 'react'

import { ProfileEditClientPage } from './page.client'
import { getTranslations } from 'next-intl/server'
import { requireSession } from '@/lib/auth'
import { createPrivateMetadata } from '@/lib/metadata'
import { forbidden } from 'next/navigation'

import type { DynamicPageProps } from '@/types/app/page'
import type { Metadata } from 'next'

const Page: React.FC<DynamicPageProps> = async ({
  params
}: DynamicPageProps): Promise<React.ReactNode> => {
  const { username } = await params
  const { token, user } = await requireSession(`/user/${username}/edit`)

  if (user.username !== username) forbidden()

  return <ProfileEditClientPage token={token} />
}

export default Page

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations()

  return createPrivateMetadata(t('profile.edit'), t('seo.profile_edit'))
}
