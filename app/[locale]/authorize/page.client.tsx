'use client'

import type React from 'react'
import { useState } from 'react'

import { ApplicationSummary } from '@/components/app/developers/applications/application'
import { useTranslations } from 'next-intl'
import { AccountCard } from '@/components/app/settings/account/account-card'
import { currentPath, withRedirect } from '@/lib/redirect'
import { LINKS } from '@/lib/link'
import { ConnectionService } from '@/service/connection'

import {
  Box,
  BoxContent,
  Button,
  Column,
  Container,
  Divider,
  Heading,
  Row,
  Section,
  Switch,
  Text,
  toast
} from '@trash-kit/ui'

import type { Application } from '@/types/api/application'
import type { PermissionRequest } from '@/lib/permission'
import type { User } from '@/types/api/user'

type AuthorizeClientPageProps = {
  token: string
  user: User

  callback: string
  application: Application
  permissions: PermissionRequest[]
}

export const AuthorizeClientPage: React.FC<AuthorizeClientPageProps> = ({
  token,
  user,
  callback,
  application,
  permissions
}): React.ReactNode => {
  const t = useTranslations('auth.authorize')
  const t_permissions = useTranslations('permissions')
  const t_common = useTranslations('common')
  const account = useTranslations('auth.account')

  const [loading, setLoading] = useState(false)
  const [selected, setSelected] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(permissions.map((permission) => [permission.key, true]))
  )

  const granted = permissions
    .filter((permission) => permission.mandatory || selected[permission.key])
    .map((permission) => permission.key)

  const togglePermission = (key: string, checked: boolean) => {
    setSelected((previous) => ({ ...previous, [key]: checked }))
  }

  const authorize = async () => {
    if (loading || granted.length === 0) return

    setLoading(true)

    const { error, message, data } = await ConnectionService.connect(application.id, granted, token)

    if (error) {
      toast(t_common('error'), { description: message })

      setLoading(false)
    } else {
      setLoading(false)

      const separator = callback.includes('?') ? '&' : '?'
      window.location.replace(`${callback}${separator}token=${encodeURIComponent(data.token)}`)
    }
  }

  return (
    <Container className='max-w-lg!'>
      <Section title={t('title')}>
        <Column className='gap-4'>
          <ApplicationSummary application={application} />

          <Box color='secondary'>
            <BoxContent>
              <Heading size='h3'>{t_permissions('title')}</Heading>
            </BoxContent>

            <Divider />

            <Column>
              {permissions.map((permission) => {
                const label = t_permissions.has(permission.key as never)
                  ? t_permissions(permission.key as never)
                  : permission.key

                return (
                  <Row
                    key={permission.key}
                    className='items-center gap-3 px-4 py-3 even:bg-surface-tertiary'
                  >
                    <Column>
                      <Heading size='h4'>{label}</Heading>

                      <Text className='text-sm text-content-tertiary'>{permission.key}</Text>
                    </Column>

                    {permission.mandatory ? (
                      <Text className='text-content-tertiary'>{t('required')}</Text>
                    ) : (
                      <Switch
                        checked={selected[permission.key] ?? true}
                        onChange={(event) => togglePermission(permission.key, event.target.checked)}
                        aria-label={label}
                      />
                    )}
                  </Row>
                )
              })}
            </Column>
          </Box>

          <Section subsection description={account('this_account')}>
            <Column className='gap-4'>
              <AccountCard user={user} />

              <Button
                className='w-full'
                color='secondary'
                onClick={() =>
                  window.location.replace(withRedirect(LINKS.auth.signIn, currentPath()))
                }
              >
                {account('use_another_account')}
              </Button>

              <Button
                className='w-full'
                disabled={loading || granted.length === 0}
                loading={loading}
                onClick={authorize}
              >
                {loading ? t_common('loading') : t('authorize')}
              </Button>

              {granted.length === 0 && (
                <Text className='text-center text-sm text-content-tertiary'>
                  {t('no_permissions')}
                </Text>
              )}
            </Column>
          </Section>
        </Column>
      </Section>
    </Container>
  )
}
