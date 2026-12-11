'use client'

import type React from 'react'

import { useLocale, useTranslations } from 'next-intl'

import { ApplicationSummary } from '@/components/app/developers/applications/application'
import { DetailsTable } from '@/components/ui/details-table'
import { format } from '@/lib/date'

import { Box, BoxContent, Button, Divider, Row, Section, Tag } from '@trash-kit/ui'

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
  const t_permissions = useTranslations('permissions')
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
        <Section subsection description={t_permissions('title')}>
          <Row className='overflow-x-auto w-full gap-2'>
            {connection.token.permissions.map((permission, index) => (
              <Tag color='tertiary' className='shrink-0' key={index}>
                {t_permissions.has(permission as never)
                  ? t_permissions(permission as never)
                  : permission}
              </Tag>
            ))}
          </Row>
        </Section>
      </BoxContent>
    </Box>
  )
}
