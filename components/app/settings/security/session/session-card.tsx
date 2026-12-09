'use client'

import type React from 'react'

import { Download, Globe, Laptop, Smartphone, Tablet } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'

import { DetailsTable } from '@/components/ui/details-table'
import { format } from '@/lib/date'

import {
  Box,
  BoxContent,
  Button,
  Column,
  Divider,
  Heading,
  IconBox,
  Row,
  Text
} from '@trash-kit/ui'

import type { Session } from '@/types/api/session'

type SessionCardProps = {
  session: Session
  isCurrent: boolean
  onRevoke: () => void
}

export const SessionCard: React.FC<SessionCardProps> = ({
  session,
  isCurrent,
  onRevoke
}: SessionCardProps): React.ReactNode => {
  const t = useTranslations('settings')
  const locale = useLocale()

  const DeviceIcon =
    session.device.platform === 'MOBILE'
      ? Smartphone
      : session.device.platform === 'TABLET'
        ? Tablet
        : Laptop

  return (
    <Box color='secondary'>
      <BoxContent>
        <Row className='w-full flex-wrap items-center gap-3'>
          <IconBox
            color='secondary'
            size='lg'
            className='shrink-0 bg-surface-tertiary text-content-tertiary'
          >
            <DeviceIcon />
          </IconBox>

          <Column className='min-w-0 flex-1 gap-1'>
            <Heading size='h3' className='wrap-break-word'>
              {session.device.name}
            </Heading>

            <Row className='flex-wrap gap-3 text-content-tertiary'>
              <Row className='gap-1'>
                <Globe className='size-4' />
                <Text>{session.ip}</Text>
              </Row>

              <Row className='gap-1'>
                <Download className='size-4' />
                <Text>{session.browser}</Text>
              </Row>
            </Row>
          </Column>

          <div className='w-full shrink-0 sm:w-auto'>
            {isCurrent ? (
              <Text className='text-content-tertiary'>{t('session.current_session')}</Text>
            ) : (
              <Button onClick={onRevoke}>{t('security.revoke')}</Button>
            )}
          </div>
        </Row>
      </BoxContent>

      <Divider />

      <BoxContent>
        <DetailsTable
          variant='plain'
          rows={[
            { label: t('security.created_at'), value: format(session.createdAt, locale) },
            {
              label: t('security.expires_at'),
              value: format(session.token.expiresAt, locale)
            }
          ]}
        />
      </BoxContent>
    </Box>
  )
}
