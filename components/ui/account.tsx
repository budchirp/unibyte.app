'use client'

import { useTranslations } from 'next-intl'

import { Link } from '@/lib/i18n/navigation'
import { LINKS } from '@/lib/link'
import { ProfileAvatar } from '@/components/app/user/profile-avatar'

import { Button, Column, Heading, Row, Text, cn } from '@trash-kit/ui'

import type { User } from '@/types/api/user'

// -----------------------------------------------------------------------------
// Account Details
// -----------------------------------------------------------------------------

type AccountDetailsProps = {
  user: User
}

export const AccountDetails = ({ user }: AccountDetailsProps) => {
  const name = user.profile?.name?.trim() || user.username

  return (
    <Row className='min-w-0 items-center gap-3'>
      <ProfileAvatar name={name} src={user.profile?.picture?.url} />

      <Column className='min-w-0 gap-1'>
        <Heading size='h3' className='truncate font-semibold'>
          {name}
        </Heading>

        <Text className='truncate text-content-tertiary'>@{user.username}</Text>
      </Column>
    </Row>
  )
}

// -----------------------------------------------------------------------------
// Auth Buttons
// -----------------------------------------------------------------------------

type AuthButtonsProps = {
  direction?: 'row' | 'column'
}

export const AuthButtons = ({ direction = 'row' }: AuthButtonsProps) => {
  const t = useTranslations('auth')
  const vertical = direction === 'column'

  return (
    <div className={cn('flex gap-2', vertical ? 'w-full flex-col' : 'flex-row')}>
      <Link href={LINKS.auth.signIn} className={vertical ? 'w-full' : undefined}>
        <Button color='secondary' className='w-full md:w-fit'>
          {t('sign_in.title')}
        </Button>
      </Link>

      <Link href={LINKS.auth.signUp} className={vertical ? 'w-full' : undefined}>
        <Button color='secondary' className='w-full md:w-fit'>
          {t('sign_up.title')}
        </Button>
      </Link>
    </div>
  )
}
