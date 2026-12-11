'use client'

import type React from 'react'
import { useState } from 'react'

import { useCookies } from 'next-client-cookies'
import { useTranslations } from 'next-intl'

import { CONSTANTS } from '@/lib/constants'
import { UserService } from '@/service/user'

import { Button, toast } from '@trash-kit/ui'

export const ResendVerificationEmail: React.FC = (): React.ReactNode => {
  const cookies = useCookies()
  const t = useTranslations('auth.verification')
  const t_common = useTranslations('common')

  const [loading, setLoading] = useState(false)

  const resend = async (): Promise<void> => {
    if (loading) return

    const token = cookies.get(CONSTANTS.COOKIES.TOKEN)
    if (!token) return

    setLoading(true)

    const response = await UserService.resendVerificationEmail(token)

    setLoading(false)

    if (response.error) {
      toast(t_common('error'), { description: response.message })
      return
    }

    toast(t('resend_sent'), {
      description: t('resend_sent_description')
    })
  }

  return (
    <Button type='button' color='secondary' disabled={loading} loading={loading} onClick={resend}>
      {loading ? t_common('loading') : t('resend')}
    </Button>
  )
}
