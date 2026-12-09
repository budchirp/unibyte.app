import type React from 'react'

import { getTranslations } from 'next-intl/server'
import { Link } from '@/lib/i18n/navigation'
import { LINKS } from '@/lib/link'
import { requireAnonymous } from '@/lib/auth'
import { createMetadata } from '@/lib/metadata'

import { ArrowRight, CheckCircle2, Database, KeyRound, ShieldCheck, UserRound } from 'lucide-react'

import type { Metadata } from 'next'

import {
  Box,
  BoxContent,
  Section,
  Button,
  Column,
  Container,
  Heading,
  IconBox,
  Row,
  Text,
  Divider,
  Grid
} from '@trash-kit/ui'

type Translate = Awaited<ReturnType<typeof getTranslations>>

const Part: React.FC<{
  children: React.ReactNode
  title?: string
  description?: string
}> = ({ children, title, description }) => (
  <Column className='gap-8'>
    {(title || description) && (
      <Column className='max-w-2xl gap-4'>
        <Column className='gap-2'>
          {title && (
            <Heading size='h1' className='tracking-tight sm:text-4xl md:text-5xl'>
              {title}
            </Heading>
          )}

          {description && <Text className='text-lg text-content-tertiary'>{description}</Text>}
        </Column>
      </Column>
    )}

    {children}
  </Column>
)

const PermissionRow: React.FC<{
  label: string
  description: string
  status: string
}> = ({ label, description, status }) => (
  <Row className='items-center justify-between gap-4 border-outline py-2 px-4 even:bg-surface-tertiary'>
    <Column>
      <Heading size='h5' className='text-content-secondary'>
        {label}
      </Heading>
      <Text className='text-sm text-content-tertiary'>{description}</Text>
    </Column>

    <Text className='shrink-0 text-sm text-content-tertiary'>{status}</Text>
  </Row>
)

const PermissionPreview: React.FC<{ t: Translate }> = ({ t }) => (
  <Box color='secondary'>
    <BoxContent padding='md'>
      <Row className='items-center justify-between gap-4'>
        <Column>
          <Text className='text-content-tertiary'>{t('home.preview.badge')}</Text>
          <Heading size='h3'>{t('home.preview.title')}</Heading>
        </Column>

        <CheckCircle2 className='size-6 shrink-0 text-accent' />
      </Row>
    </BoxContent>

    <Divider />

    <PermissionRow
      label={t('permissions.user:read')}
      description={t('home.preview.permissions.account')}
      status={t('home.preview.allowed')}
    />

    <PermissionRow
      label={t('permissions.profile:update')}
      description={t('home.preview.permissions.profile')}
      status={t('home.preview.review')}
    />

    <PermissionRow
      label={t('permissions.session:read')}
      description={t('home.preview.permissions.sessions')}
      status={t('home.preview.allowed')}
    />

    <Divider />

    <BoxContent className='py-4'>
      <Row className='gap-3'>
        <IconBox className='bg-surface-tertiary text-content-tertiary' color='secondary' size='lg'>
          <ShieldCheck />
        </IconBox>

        <Text>{t('home.preview.connection')}</Text>
      </Row>
    </BoxContent>
  </Box>
)

const Page: React.FC = async () => {
  await requireAnonymous()

  const t = await getTranslations()

  const features = [
    [UserRound, t('home.features.profile.title'), t('home.features.profile.description')],
    [ShieldCheck, t('home.features.permissions.title'), t('home.features.permissions.description')],
    [KeyRound, t('home.features.sessions.title'), t('home.features.sessions.description')]
  ] as const

  const groups = [
    [
      Database,
      t('home.data.profile.title'),
      [t('home.data.profile.name'), t('home.data.profile.gender'), t('home.data.profile.picture')]
    ],
    [
      ShieldCheck,
      t('home.data.security.title'),
      [
        t('home.data.security.sessions'),
        t('home.data.security.connections'),
        t('home.data.security.permissions')
      ]
    ]
  ] as const

  return (
    <>
      <div className='pointer-events-none absolute inset-0 z-0 overflow-hidden'>
        <Container className='absolute inset-0'>
          <div className='absolute top-[10%] left-[5%] size-128 opacity-25 bg-accent-500 rounded-full blur-[128px]' />
          <div className='absolute top-[30%] right-[5%] size-96 opacity-25 bg-accent-600 rounded-full blur-[128px]' />
          <div className='absolute top-[45%] left-[15%] size-96 opacity-25 bg-accent-800 rounded-full blur-[128px]' />
          <div className='absolute top-[60%] right-[10%] size-96 opacity-25 bg-accent-700 rounded-full blur-[128px]' />
          <div className='absolute top-[85%] left-[10%] size-96 opacity-25 bg-accent-700 rounded-full blur-[128px]' />
        </Container>
      </div>

      <Column className='relative z-10'>
        <Section className='min-h-screen_'>
          <Container>
            <div className='grid min-h-[72vh] items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_0.9fr]'>
              <Column className='gap-8'>
                <Column className='gap-6'>
                  <Heading
                    size='h1'
                    className='text-4xl tracking-tight sm:text-5xl md:text-6xl lg:text-7xl'
                  >
                    {t('home.title')}
                  </Heading>

                  <Heading
                    size='h4'
                    className='text-lg text-content-tertiary sm:text-xl md:text-2xl'
                  >
                    {t('home.description')}
                  </Heading>
                </Column>

                <Row className='flex-col items-start md:items-center gap-3 sm:flex-row'>
                  <Link href={LINKS.auth.signUp}>
                    <Button className='gap-2'>
                      {t('home.primary_cta')}
                      <ArrowRight className='size-4' />
                    </Button>
                  </Link>

                  <Link href={LINKS.auth.signIn}>
                    <Button>{t('home.secondary_cta')}</Button>
                  </Link>
                </Row>
              </Column>

              <PermissionPreview t={t} />
            </div>
          </Container>
        </Section>

        <Divider />

        <Section className='py-8'>
          <Container>
            <Part title={t('home.features_title')} description={t('home.features_description')}>
              <Grid className='gap-4 md:grid-cols-3'>
                {features.map(([Icon, title, description]) => (
                  <Box key={title} color='secondary'>
                    <BoxContent padding='lg'>
                      <Column className='gap-4'>
                        <IconBox
                          className='bg-surface-tertiary text-content-tertiary'
                          color='secondary'
                          size='lg'
                        >
                          <Icon />
                        </IconBox>

                        <Column>
                          <Heading size='h3'>{title}</Heading>
                          <Text className='text-content-tertiary'>{description}</Text>
                        </Column>
                      </Column>
                    </BoxContent>
                  </Box>
                ))}
              </Grid>
            </Part>
          </Container>
        </Section>

        <Divider />

        <Section className='py-8'>
          <Container>
            <Part title={t('home.data_title')} description={t('home.data_description')}>
              <Row className='flex-col md:flex-row gap-8 justify-between'>
                {groups.map(([Icon, title, items]) => (
                  <Column key={title} className='gap-4'>
                    <Row className='items-start gap-3'>
                      <IconBox color='secondary' size='lg'>
                        <Icon />
                      </IconBox>

                      <Column className='gap-2'>
                        <Heading size='h3'>{title}</Heading>

                        <Column className='gap-2'>
                          {items.map((item) => (
                            <Row key={item} className='items-center gap-2 text-content-tertiary'>
                              <span>-</span>
                              <Text>{item}</Text>
                            </Row>
                          ))}
                        </Column>
                      </Column>
                    </Row>
                  </Column>
                ))}
              </Row>
            </Part>
          </Container>
        </Section>

        <Divider />

        <Section className='py-8'>
          <Container>
            <Part>
              <Box color='secondary' className='rounded-4xl'>
                <BoxContent className='px-8 py-8'>
                  <Column className='gap-4'>
                    <Column>
                      <Heading size='h1' className='tracking-tight'>
                        {t('home.cta.title')}
                      </Heading>

                      <Heading size='h4' className='text-lg text-content-tertiary'>
                        {t('home.cta.description')}
                      </Heading>
                    </Column>

                    <Link href={LINKS.auth.signUp}>
                      <Button>
                        <Row className='gap-2'>
                          {t('home.primary_cta')}
                          <ArrowRight className='size-4' />
                        </Row>
                      </Button>
                    </Link>
                  </Column>
                </BoxContent>
              </Box>
            </Part>
          </Container>
        </Section>
      </Column>
    </>
  )
}

export default Page

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations('home')

  return createMetadata(t('eyebrow'), t('description'))
}
