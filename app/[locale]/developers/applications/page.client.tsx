'use client'

import type React from 'react'
import { useState } from 'react'

import { useTranslations } from 'next-intl'

import { ApplicationSummary } from '@/components/app/developers/applications/application'
import { useUser } from '@/context/user'
import { handle } from '@/lib/handle'
import { Link, useRouter } from '@/lib/i18n/navigation'
import { LINKS } from '@/lib/link'
import { UserService } from '@/service/user'

import {
  Alert,
  Box,
  BoxContent,
  Button,
  Column,
  Grid,
  Heading,
  Row,
  Section,
  Text,
  toast
} from '@trash-kit/ui'

import type { Application } from '@/types/api/application'

type ApplicationsClientPageProps = {
  token: string
  applications: Application[] | null
  error?: string | null
}

export const ApplicationsClientPage: React.FC<ApplicationsClientPageProps> = ({
  token,
  applications,
  error = null
}: ApplicationsClientPageProps): React.ReactNode => {
  const t = useTranslations('developers.applications')
  const t_gate = useTranslations('developers.gate')
  const t_common = useTranslations('common')

  const { user, setUser } = useUser()
  const router = useRouter()

  const [isJoining, setIsJoining] = useState(false)

  const join = async () => {
    if (isJoining) return

    setIsJoining(true)

    const response = await UserService.updateProfile({ dev: true }, token)

    setIsJoining(false)

    if (handle(response)) return

    if (user) {
      setUser({ ...user, profile: { ...user.profile, dev: true } })
    }

    router.refresh()

    toast(t_gate('joined'))
  }

  return (
    <Section
      title={
        applications === null ? (
          t('title')
        ) : (
          <Row className='w-full flex-wrap justify-between gap-4'>
            <Heading size='h1'>{t('title')}</Heading>

            <Link href={LINKS.developers.newApplication}>
              <Button>{t_common('new')}</Button>
            </Link>
          </Row>
        )
      }
    >
      {applications === null ? (
        <Column className='gap-4'>
          <Column>
            <Heading size='h3'>{t_gate('title')}</Heading>

            <Text className='text-content-tertiary'>{t_gate('description')}</Text>
          </Column>

          <Button
            className='w-full'
            disabled={isJoining}
            loading={isJoining}
            onClick={() => void join()}
          >
            {isJoining ? t_common('loading') : t_common('submit')}
          </Button>
        </Column>
      ) : error ? (
        <Alert color='danger' description={error} />
      ) : applications.length === 0 ? (
        <Box color='secondary'>
          <BoxContent>
            <Text>{t('empty')}</Text>
          </BoxContent>
        </Box>
      ) : (
        <Grid className='grid-cols-1 gap-4 xl:grid-cols-2'>
          {applications.map((application) => (
            <Link href={LINKS.developers.application(application.id)} key={application.id}>
              <Box color='secondary' clickable className='h-full'>
                <BoxContent>
                  <ApplicationSummary application={application} />
                </BoxContent>
              </Box>
            </Link>
          ))}
        </Grid>
      )}
    </Section>
  )
}
