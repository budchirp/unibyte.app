'use client'

import type React from 'react'

import { useTranslations } from 'next-intl'

import { Box, BoxContent, Button, Text, Column, Heading, Row } from '@trash-kit/ui'
import { ProfileAvatar } from '@/components/app/user/profile-avatar'

import type { User } from '@/types/api/user'

type AccountCardContentProps = {
  user: User
}

type AccountCardProps = {
  user: User
  active?: boolean
  onClick?: (() => void) | null
}

export const AccountCardContent: React.FC<AccountCardContentProps> = ({
  user
}: AccountCardContentProps): React.ReactNode => {
  const name = user.profile?.name?.trim() || user.username

  return (
    <Row className='gap-3'>
      <ProfileAvatar name={name} src={user.profile?.picture?.url} />

      <Column>
        <Heading className='truncate' size='h3'>
          {name}
        </Heading>

        <Text className='truncate text-content-tertiary'>{user.email}</Text>
      </Column>
    </Row>
  )
}

export const AccountCard: React.FC<AccountCardProps> = ({
  user,
  active = true,
  onClick = null
}: AccountCardProps): React.ReactNode => {
  const t = useTranslations()

  return (
    <Box color='secondary'>
      <BoxContent className='flex-row justify-between gap-4'>
        <AccountCardContent user={user} />

        {onClick != null && (
          <Row className='items-center'>
            <Button color={active ? 'accent' : 'secondary'} onClick={onClick}>
              {t(active ? 'common.continue' : 'auth.account.switch_account')}
            </Button>
          </Row>
        )}
      </BoxContent>
    </Box>
  )
}
