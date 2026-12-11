'use client'

import { useTranslations } from 'next-intl'

import { Link } from '@/lib/i18n/navigation'
import { LINKS } from '@/lib/link'

import { Button, cn } from '@trash-kit/ui'

type AuthButtonsProps = {
  direction?: 'row' | 'column'
}

export const AuthButtons = ({ direction = 'row' }: AuthButtonsProps) => {
  const t = useTranslations('auth')
  const vertical = direction === 'column'

  return (
    <div className={cn('flex gap-2', vertical ? 'w-full flex-col' : 'flex-row')}>
      <Link href={LINKS.auth.signIn} className={vertical ? 'w-full' : undefined}>
        <Button color='secondary' className='w-full md:w-fit'>
          {t('sign_in.title')}
        </Button>
      </Link>

      <Link href={LINKS.auth.signUp} className={vertical ? 'w-full' : undefined}>
        <Button color='secondary' className='w-full md:w-fit'>
          {t('sign_up.title')}
        </Button>
      </Link>
    </div>
  )
}
