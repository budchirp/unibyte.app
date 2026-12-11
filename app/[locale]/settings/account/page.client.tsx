'use client'

import type React from 'react'
import { useState } from 'react'

import { useTranslations } from 'next-intl'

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

  const [deleteOpen, setDeleteOpen] = useState(false)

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

        <Section title={t('danger_zone')}>
          <Box color='secondary'>
            <BoxContent>
              <Row className='gap-2 justify-between'>
                <Heading size='h4'>{t('delete_account')}</Heading>

                <Button color='danger' onClick={() => setDeleteOpen(true)}>
                  {t('delete_account')}
                </Button>
              </Row>
            </BoxContent>
          </Box>
        </Section>
      </Column>

      <DeleteAccountDialog open={deleteOpen} token={token} onClose={() => setDeleteOpen(false)} />
    </Section>
  )
}
