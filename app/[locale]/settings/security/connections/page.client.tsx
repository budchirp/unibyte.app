'use client'

import type React from 'react'
import { useEffect, useState } from 'react'

import { useTranslations } from 'next-intl'

import { ConnectionCard } from '@/components/app/settings/security/connection/connection-card'
import { ConfirmationDialog } from '@/components/dialogs/confirmation-dialog'
import { handle } from '@/lib/handle'
import { ConnectionService } from '@/service/connection'

import { Alert, Box, BoxContent, Column, Section, Text, toast } from '@trash-kit/ui'

import type { Connection } from '@/types/api/connection'

type ConnectionsClientPageProps = {
  token: string
  initialConnections: Connection[]
  initialError?: string | null
}

export const ConnectionsClientPage: React.FC<ConnectionsClientPageProps> = ({
  token,
  initialConnections,
  initialError = null
}: ConnectionsClientPageProps): React.ReactNode => {
  const t = useTranslations('settings')

  const [connections, setConnections] = useState(initialConnections)
  const [error, setError] = useState(initialError ?? null)
  const [selected, setSelected] = useState<Connection | null>(null)

  const fetchConnections = async () => {
    const response = await ConnectionService.getAll(token)

    if (handle(response, setError)) return

    setError(null)
    setConnections(response.data)
  }

  useEffect(() => {
    if (initialConnections.length === 0) void fetchConnections()
  }, [])

  const revoke = async () => {
    if (!selected) return false

    const response = await ConnectionService.delete(selected.token.id, token)

    if (handle(response)) return false

    setConnections((previous) =>
      previous.filter((connection) => connection.token.id !== selected.token.id)
    )
    toast(t('security.revoked'))

    return true
  }

  return (
    <Section title={t('connection.title')}>
      <Column className='gap-4'>
        {error && <Alert color='danger' description={error} />}

        {connections.map((connection) => (
          <ConnectionCard
            key={connection.token.id}
            connection={connection}
            onRevoke={() => setSelected(connection)}
          />
        ))}

        {connections.length === 0 && !error && (
          <Box color='secondary'>
            <BoxContent>
              <Text>{t('connection.no_connections')}</Text>
            </BoxContent>
          </Box>
        )}
      </Column>

      <ConfirmationDialog
        open={selected !== null}
        onClose={() => setSelected(null)}
        onConfirm={revoke}
        title={t('security.revoke_connection')}
        description={t('security.revoke_connection_description')}
        confirmLabel={t('security.revoke')}
      />
    </Section>
  )
}
