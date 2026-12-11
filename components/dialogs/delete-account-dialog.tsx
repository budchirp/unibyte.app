'use client'

import type React from 'react'

import { useCookies } from 'next-client-cookies'
import { useTranslations } from 'next-intl'
import { useForm } from 'react-hook-form'

import { LINKS } from '@/lib/link'
import { remove as removeSession } from '@/lib/session'
import { SecurityService } from '@/service/security'
import { UserService } from '@/service/user'

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  Field,
  Heading,
  Input,
  Label
} from '@trash-kit/ui'

type DeleteAccountFormValues = {
  password: string
}

type DeleteAccountDialogProps = {
  open: boolean
  token: string
  onClose: () => void
}

export const DeleteAccountDialog: React.FC<DeleteAccountDialogProps> = ({
  open,
  token,
  onClose
}: DeleteAccountDialogProps): React.ReactNode => {
  const t = useTranslations('settings.account')
  const common = useTranslations('common')
  const cookies = useCookies()

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting }
  } = useForm<DeleteAccountFormValues>({
    defaultValues: { password: '' }
  })

  const close = () => {
    if (isSubmitting) return

    reset()
    onClose()
  }

  const deleteAccount = handleSubmit(async ({ password }) => {
    const security = await SecurityService.createToken(password, token)

    if (security.error) {
      setError('password', {
        message:
          security.code === 'invalid_password'
            ? t('wrong_password')
            : (security.details?.password ?? security.message)
      })
      return
    }

    const response = await UserService.delete(security.data.token, token)

    if (response.error) {
      setError('password', { message: response.message })
      return
    }

    removeSession(cookies, token)
    window.location.replace(LINKS.home)
  })

  return (
    <Dialog open={open} onClose={close} role='alertdialog' color='primary'>
      <form onSubmit={deleteAccount}>
        <DialogContent>
          <Heading size='h3'>{t('delete_account_confirm_title')}</Heading>

          <Field name='password' error={errors.password?.message}>
            <Label>{t('password')}:</Label>
            <Input
              color='secondary'
              type='password'
              autoComplete='current-password'
              placeholder={common('enter_field', { field: t('password') })}
              disabled={isSubmitting}
              autoFocus
              {...register('password', { required: t('password_required') })}
            />
          </Field>
        </DialogContent>

        <DialogActions>
          <Button type='button' color='secondary' disabled={isSubmitting} onClick={close}>
            {common('cancel')}
          </Button>

          <Button type='submit' color='danger' loading={isSubmitting}>
            {t('delete_account_confirm')}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}
