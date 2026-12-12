'use client'

import type React from 'react'
import { useState } from 'react'

import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import { useForm } from 'react-hook-form'

import { CredentialsFields } from '@/components/app/auth/credentials-fields'
import { TurnstileWidget } from '@/components/turnstile'
import { useAuthentication } from '@/lib/hooks/use-authentication'
import { Link } from '@/lib/i18n/navigation'
import { LINKS } from '@/lib/link'
import { UserService } from '@/service/user'
import { forgotPasswordSchema, type ForgotPasswordValues } from '@/service/user/schema'

import {
  Box,
  BoxContent,
  Button,
  Column,
  Container,
  Field,
  Heading,
  Section,
  Text,
  toast
} from '@trash-kit/ui'

export const ForgotPasswordClientPage: React.FC = () => {
  const t = useTranslations('auth.forgot_password')
  const common = useTranslations('common')
  const { turnstileRef, verifyCaptcha } = useAuthentication(null)

  const [sent, setSent] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors, isSubmitting }
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema)
  })

  const onSubmit = async ({ email, captcha }: ForgotPasswordValues) => {
    if (!(await verifyCaptcha(captcha, 'forgot'))) return

    const response = await UserService.requestPasswordReset(email)

    if (response.error) {
      turnstileRef.current?.reset()

      if (response.code === 'validation_failed' && response.details?.email) {
        setError('email', { message: response.details.email })
        return
      }

      toast(response.message)
      return
    }

    setSent(true)
  }

  return (
    <Container className='max-w-lg!'>
      <Section
        title={t('title')}
        description={
          <Link href={LINKS.auth.signIn}>
            <Heading className='text-content-tertiary' size='h4'>
              {t('back_to_sign_in')}
            </Heading>
          </Link>
        }
      >
        {sent ? (
          <Box color='secondary'>
            <BoxContent>
              <Text>{t('sent')}</Text>
            </BoxContent>
          </Box>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)}>
            <Column className='gap-4'>
              <CredentialsFields
                disabled={isSubmitting}
                fields={[
                  {
                    name: 'email',
                    registration: register('email'),
                    error: errors.email?.message,
                    autoComplete: 'email'
                  }
                ]}
              />

              <Field name='captcha' error={errors.captcha?.message}>
                <input type='hidden' {...register('captcha')} />
                <TurnstileWidget
                  ref={turnstileRef}
                  action='forgot'
                  onToken={(value) => setValue('captcha', value, { shouldValidate: true })}
                  onExpired={() => setValue('captcha', '', { shouldValidate: false })}
                />
              </Field>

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
