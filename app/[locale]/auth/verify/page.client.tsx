'use client'

import type React from 'react'
import { useEffect, useRef, useState } from 'react'

import { useTranslations } from 'next-intl'

import { useUser } from '@/context/user'
import { UserService } from '@/service/user'
import { Link } from '@/lib/i18n/navigation'
import { LINKS } from '@/lib/link'

import {
  Box,
  BoxContent,
  Button,
  Column,
  Container,
  Row,
  Section,
  Spinner,
  Text
} from '@trash-kit/ui'

type VerifyEmailClientPageProps = {
  token: string | null
}

export const VerifyEmailClientPage: React.FC<VerifyEmailClientPageProps> = ({ token }) => {
  const t = useTranslations('auth.verification')
  const { user, setUser } = useUser()

  const [result, setResult] = useState({
    loading: Boolean(token),
    message: token ? '' : t('missing_description')
  })
  const started = useRef<string | null>(null)

  useEffect(() => {
    if (!token || started.current === token) return

    started.current = token

    void UserService.verifyEmail(token).then((response) => {
      setResult({ loading: false, message: response.message })

      if (!response.error) {
        setUser((previous) => (previous ? { ...previous, verified: true } : previous))
      }
    })
  }, [token, setUser])

  return (
    <Container className='max-w-lg!'>
      <Section title={t('verify_title')}>
        {result.loading ? (
          <Box color='secondary'>
            <BoxContent>
              <Row className='items-center gap-3'>
                <Spinner />
                <Text>{t('verifying')}</Text>
              </Row>
            </BoxContent>
          </Box>
        ) : (
          <Column className='gap-4'>
            <Box color='secondary'>
              <BoxContent>
                <Text>{result.message}</Text>
              </BoxContent>
            </Box>

            <Link href={user ? LINKS.dashboard : LINKS.auth.signIn}>
              <Button className='w-full'>{user ? t('go_to_dashboard') : t('go_to_sign_in')}</Button>
            </Link>
          </Column>
        )}
      </Section>
    </Container>
  )
}
