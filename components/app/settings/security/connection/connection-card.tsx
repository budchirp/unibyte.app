'use client'

import type React from 'react'

import { useLocale, useTranslations } from 'next-intl'

import { ApplicationSummary } from '@/components/app/developers/applications/application'
import { DetailsTable } from '@/components/ui/details-table'
import { format } from '@/lib/date'

import { Box, BoxContent, Button, Divider } from '@trash-kit/ui'

import { PermissionsSection } from '../permissions-section'

import type { Connection } from '@/types/api/connection'

type ConnectionCardProps = {
  connection: Connection
  onRevoke: () => void
}

export const ConnectionCard: React.FC<ConnectionCardProps> = ({
  connection,
  onRevoke
}: ConnectionCardProps): React.ReactNode => {
  const t = useTranslations('settings')
  const locale = useLocale()

  return (
    <Box color='secondary'>
      <BoxContent>
        <ApplicationSummary application={connection.application}>
          <Button onClick={onRevoke}>{t('security.revoke')}</Button>
        </ApplicationSummary>
      </BoxContent>

      <Divider />

      <BoxContent>
        <DetailsTable
          variant='plain'
          rows={[
            { label: t('security.created_at'), value: format(connection.createdAt, locale) },
            {
              label: t('security.expires_at'),
              value: format(connection.token.expiresAt, locale)
            }
          ]}
        />
      </BoxContent>

      <Divider />

      <BoxContent>
        <PermissionsSection permissions={connection.token.permissions} />
      </BoxContent>
    </Box>
  )
}
