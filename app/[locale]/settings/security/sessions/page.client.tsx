'use client'

import type React from 'react'
import { useEffect, useState } from 'react'

import { useTranslations } from 'next-intl'

import { SessionCard } from '@/components/app/settings/security/session/session-card'
import { RevokeSessionDialog } from '@/components/dialogs/revoke-session-dialog'
import { handle } from '@/lib/handle'
import { SessionService } from '@/service/session'

import { Alert, Column, Section, Text, toast } from '@trash-kit/ui'

import type { Session } from '@/types/api/session'

type SessionsClientPageProps = {
  token: string
  currentTokenId: string | null
  initialSessions: Session[]
  initialError?: string | null
}

export const SessionsClientPage: React.FC<SessionsClientPageProps> = ({
  token,
  currentTokenId,
  initialSessions,
  initialError = null
}: SessionsClientPageProps): React.ReactNode => {
  const t = useTranslations('settings')

  const [sessions, setSessions] = useState(initialSessions)
  const [error, setError] = useState(initialError ?? null)
  const [selected, setSelected] = useState<Session | null>(null)

  const fetchSessions = async () => {
    const response = await SessionService.getAll(token)

    if (handle(response, setError)) return

    setError(null)
    setSessions(response.data)
  }

  useEffect(() => {
    if (initialSessions.length === 0) void fetchSessions()
  }, [])

  const revoke = async () => {
    if (!selected || selected.token.id === currentTokenId) return false

    const response = await SessionService.delete(selected.token.id, token)

    if (handle(response)) return false

    setSessions((previous) => previous.filter((session) => session.token.id !== selected.token.id))
    toast(t('security.revoked'))

    return true
  }

  return (
    <Section title={t('session.title')}>
      <Column className='gap-4'>
        {error && <Alert color='danger' description={error} />}

        {sessions.map((session) => (
          <SessionCard
            key={session.token.id}
            session={session}
            isCurrent={session.token.id === currentTokenId}
            onRevoke={() => setSelected(session)}
          />
        ))}

        {sessions.length === 0 && !error && <Text>{t('session.no_sessions')}</Text>}
      </Column>

      <RevokeSessionDialog
        open={selected !== null}
        onClose={() => setSelected(null)}
        onConfirm={revoke}
      />
    </Section>
  )
}
