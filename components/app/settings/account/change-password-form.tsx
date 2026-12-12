'use client'

import type React from 'react'

import { useCookies } from 'next-client-cookies'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import { useForm } from 'react-hook-form'

import { CredentialsFields } from '@/components/app/auth/credentials-fields'
import { LINKS } from '@/lib/link'
import { remove as removeSession } from '@/lib/session'
import { SecurityService } from '@/service/security'
import { UserService } from '@/service/user'
import { changePasswordSchema, type ChangePasswordValues } from '@/service/user/schema'

import { Button, Column, Section, toast } from '@trash-kit/ui'

type ChangePasswordFormProps = {
  token: string
}

export const ChangePasswordForm: React.FC<ChangePasswordFormProps> = ({ token }) => {
  const t = useTranslations('auth.change_password')
  const common = useTranslations('common')
  const cookies = useCookies()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting }
  } = useForm<ChangePasswordValues>({
    resolver: zodResolver(changePasswordSchema)
  })

  const onSubmit = async ({ currentPassword, password }: ChangePasswordValues) => {
    const security = await SecurityService.createToken(currentPassword, token)

    if (security.error) {
      if (security.code === 'invalid_password') {
        setError('currentPassword', { message: security.message })
        return
      }

      if (security.code === 'validation_failed') {
        setError('currentPassword', {
          message: security.details?.password ?? security.message
        })
        return
      }

      toast(security.message)
      return
    }

    const response = await UserService.changePassword(token, security.data.token, password)

    if (response.error) {
      if (response.code === 'validation_failed' && response.details?.password) {
        setError('password', { message: response.details.password })
        return
      }

      toast(response.message)
      return
    }

    removeSession(cookies, token)
    window.location.replace(LINKS.auth.signIn)
  }

  return (
    <Section title={t('title')}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Column className='gap-4'>
          <CredentialsFields
            disabled={isSubmitting}
            fields={[
              {
                name: 'currentPassword',
                registration: register('currentPassword'),
                error: errors.currentPassword?.message,
                autoComplete: 'current-password'
              },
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

          <Button className='w-full' disabled={isSubmitting} loading={isSubmitting} type='submit'>
            {isSubmitting ? common('loading') : t('submit')}
          </Button>
        </Column>
      </form>
    </Section>
  )
}
