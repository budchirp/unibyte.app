'use client'

import type React from 'react'

import { SelectableLink } from '@/components/link'
import { useTranslations } from 'next-intl'
import { Logo } from '@/components/logo'

import { BoxContent, Container, Row } from '@trash-kit/ui'

export const Footer: React.FC = (): React.ReactNode => {
  const t = useTranslations()

  return (
    <footer className='bg-surface-primary/50 backdrop-blur-xs border-t border-outline w-full'>
      <Container className='min-h-16 flex items-center justify-center py-4'>
        <Row className='gap-2 flex-col md:flex-row w-full items-start md:items-center justify-between'>
          <Logo />

          <Row className='gap-4'>
            <SelectableLink url='/help/legal/terms-of-service' label={t('legal.terms.title')} />

            <SelectableLink url='/help/legal/privacy-policy' label={t('legal.privacy.title')} />
          </Row>
        </Row>
      </Container>
    </footer>
  )
}

Footer.displayName = 'Footer'
