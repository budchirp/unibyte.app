'use client'

import type React from 'react'
import { useState } from 'react'

import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import { useForm } from 'react-hook-form'

import { CredentialsFields } from '@/components/app/auth/credentials-fields'
import { Link, useRouter } from '@/lib/i18n/navigation'
import { LINKS } from '@/lib/link'
import { UserService } from '@/service/user'
import { resetPasswordSchema, type ResetPasswordValues } from '@/service/user/schema'

import { Alert, Button, Column, Container, Section, toast } from '@trash-kit/ui'

type ResetPasswordClientPageProps = {
  token: string | null
}

export const ResetPasswordClientPage: React.FC<ResetPasswordClientPageProps> = ({ token }) => {
  const t = useTranslations('auth.reset_password')
  const common = useTranslations('common')
  const router = useRouter()

  const [invalidToken, setInvalidToken] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting }
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema)
  })

  const onSubmit = async ({ password }: ResetPasswordValues) => {
    if (!token) return

    const response = await UserService.resetPassword(token, password)

    if (response.error) {
      if (response.code === 'invalid_password_reset_token') {
        setInvalidToken(response.message || t('invalid_link'))
        return
      }

      if (response.code === 'validation_failed' && response.details?.password) {
        setError('password', { message: response.details.password })
        return
      }

      toast(response.message)
      return
    }

    toast(t('success'))
    router.replace(LINKS.auth.signIn)
  }

  return (
    <Container className='max-w-lg!'>
      <Section title={t('title')}>
        {!token || invalidToken ? (
          <Column className='gap-4'>
            <Alert color='danger' description={invalidToken ?? t('invalid_link')} />

            <Link href={LINKS.auth.forgotPassword}>
              <Button className='w-full' color='secondary'>
                {t('forgot_password_link')}
              </Button>
            </Link>
          </Column>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)}>
            <Column className='gap-4'>
              <CredentialsFields
                disabled={isSubmitting}
                fields={[
                  {
                    name: 'password',
                    registration: register('password'),
                    error: errors.password?.message,
                    autoComplete: 'new-password'
                  },
                  {
                    name: 'confirmPassword',
                    registration: register('confirmPassword'),
                    error: errors.confirmPassword?.message,
                    autoComplete: 'new-password'
                  }
                ]}
              />

              <Button
                className='w-full'
                disabled={isSubmitting}
                loading={isSubmitting}
                type='submit'
              >
                {isSubmitting ? common('loading') : t('submit')}
              </Button>
            </Column>
          </form>
        )}
      </Section>
    </Container>
  )
}
