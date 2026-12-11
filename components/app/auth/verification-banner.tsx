'use client'

import type React from 'react'

import { useTranslations } from 'next-intl'

import { useUser } from '@/context/user'
import { ResendVerificationEmail } from '@/components/app/auth/resend-verification-email'

import { Column, Container, Heading, Row, Text } from '@trash-kit/ui'

export const EmailVerificationBanner: React.FC = (): React.ReactNode => {
  const t = useTranslations('auth.verification')
  const { user } = useUser()

  if (!user || user.verified) return null

  return (
    <div className='bg-surface-warning text-surface-content-warning'>
      <Container>
        <Row className='flex-col justify-between gap-4 py-3 sm:flex-row items-center'>
          <Column className='flex-1'>
            <Heading size='h4'>{t('banner_title')}</Heading>
            <Text className='text-sm opacity-90'>
              {t('banner_description', { email: user.email })}
            </Text>
          </Column>

          <ResendVerificationEmail />
        </Row>
      </Container>
    </div>
  )
}
