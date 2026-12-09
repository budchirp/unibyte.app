'use client'

import type React from 'react'

import { useTranslations } from 'next-intl'

import { ApplicationForm } from '@/components/app/developers/applications/application-form'

import { Alert, Section } from '@trash-kit/ui'

import type { Application } from '@/types/api/application'

type EditApplicationClientPageProps = {
  token: string
  application: Application | null
  error: string | null
}

export const EditApplicationClientPage: React.FC<EditApplicationClientPageProps> = ({
  token,
  application,
  error
}: EditApplicationClientPageProps): React.ReactNode => {
  const t = useTranslations('developers.applications')
  const common = useTranslations('common')

  return (
    <Section title={t('edit_title')}>
      {application ? (
        <ApplicationForm key={application.id} token={token} application={application} />
      ) : (
        <Alert color='danger' description={error ?? common('error')} />
      )}
    </Section>
  )
}
