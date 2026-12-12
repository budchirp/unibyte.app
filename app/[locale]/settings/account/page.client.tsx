'use client'

import type React from 'react'
import { useState } from 'react'

import { useTranslations } from 'next-intl'

import { ChangePasswordForm } from '@/components/app/settings/account/change-password-form'
import { DeleteAccountDialog } from '@/components/dialogs/delete-account-dialog'
import { DetailsTable } from '@/components/ui/details-table'

import { Box, BoxContent, Button, Column, Heading, Row, Section } from '@trash-kit/ui'

import type { User } from '@/types/api/user'

type AccountClientPageProps = {
  token: string
  user: User
}

export const AccountClientPage: React.FC<AccountClientPageProps> = ({
  token,
  user
}: AccountClientPageProps): React.ReactNode => {
  const t = useTranslations('settings.account')

  const [open, setOpen] = useState(false)

  return (
    <Section title={t('title')}>
      <Column className='gap-4'>
        <DetailsTable
          rows={[
            { label: t('name'), value: user.profile?.name },
            { label: t('username'), value: user.username },
            { label: t('email'), value: user.email }
          ]}
        />

        <ChangePasswordForm token={token} />

        <Section title={t('danger_zone')}>
          <Box color='secondary'>
            <BoxContent>
              <Row className='gap-2 justify-between'>
                <Heading size='h4'>{t('delete_account')}</Heading>

                <Button color='danger' onClick={() => setOpen(true)}>
                  {t('delete_account')}
                </Button>
              </Row>
            </BoxContent>
          </Box>
        </Section>
      </Column>

      <DeleteAccountDialog open={open} token={token} onClose={() => setOpen(false)} />
    </Section>
  )
}
