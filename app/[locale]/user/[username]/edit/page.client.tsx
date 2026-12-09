'use client'

import type React from 'react'

import { Avatar } from '@/components/app/user/avatar'
import { ProfileForm } from '@/components/app/user/profile/profile-form'
import { ProfileView } from '@/components/app/user/profile/profile-view'

type ProfileEditClientPageProps = {
  token: string
}

export const ProfileEditClientPage: React.FC<ProfileEditClientPageProps> = ({
  token
}: ProfileEditClientPageProps): React.ReactNode => (
  <ProfileView avatar={<Avatar token={token} className='size-32 md:size-48' />}>
    <ProfileForm token={token} />
  </ProfileView>
)
