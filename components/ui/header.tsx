'use client'

import type React from 'react'
import { useEffect, useState } from 'react'

import { Menu as MenuIcon, X } from 'lucide-react'
import { Menu, MenuButton, MenuItems, Transition } from '@headlessui/react'
import { useTranslations } from 'next-intl'

import { SelectableLinks } from '@/components/link'
import { useUser } from '@/context/user'
import { getDesktopNavLinks, getDrawerNavLinks, getUserMenuLinks, type NavLink } from '@/lib/link'
import { usePathname } from '@/lib/i18n/navigation'

import { Logo } from '@/components/logo'
import { ProfileAvatar } from '@/components/app/user/profile-avatar'
import { LogoutDialog } from '@/components/dialogs/logout-dialog'
import { AuthButtons } from '@/components/ui/account'

import { Box, BoxContent, Button, cn, Column, Container, Divider, Row } from '@trash-kit/ui'

import type { User } from '@/types/api/user'
import { AccountCardContent } from '../app/settings/account/account-card'

type UserMenuProps = {
  user: User
  onLogout: () => void
}

const UserMenu: React.FC<UserMenuProps> = ({ user, onLogout }) => {
  const t = useTranslations()
  const pathname = usePathname()
  const name = user.profile?.name?.trim() || user.username

  return (
    <Menu key={pathname} as='div' className='relative'>
      <MenuButton
        as={Button}
        shape='circle'
        color='secondary'
        className='border-0 bg-transparent p-0'
      >
        <ProfileAvatar name={name} src={user.profile?.picture?.url} />
      </MenuButton>

      <MenuItems
        as={Box}
        color='primary'
        transition
        anchor='bottom end'
        className={cn(
          'z-50 mt-3 w-64 origin-top-right',
          'transition duration-150 ease-out',
          'data-closed:translate-y-1 data-closed:scale-95 data-closed:opacity-0'
        )}
      >
        <BoxContent className='py-3'>
          <AccountCardContent user={user} />
        </BoxContent>

        <Divider />

        <BoxContent className='py-3'>
          <SelectableLinks box color='secondary' links={getUserMenuLinks(t, user)} />
        </BoxContent>

        <Divider />

        <BoxContent className='py-3'>
          <Button color='secondary' className='w-full justify-center' onClick={onLogout}>
            {t('auth.logout')}
          </Button>
        </BoxContent>
      </MenuItems>
    </Menu>
  )
}

type MobileDrawerProps = {
  user: User | null
  links: NavLink[]
  open: boolean
  onLogout: () => void
}

const MobileDrawer: React.FC<MobileDrawerProps> = ({ user, links, open, onLogout }) => {
  const t = useTranslations('auth')

  return (
    <Transition
      show={open}
      enter='transition duration-200 ease-out'
      enterFrom='-translate-y-2 opacity-0'
      enterTo='translate-y-0 opacity-100'
      leave='transition duration-150 ease-in'
      leaveFrom='translate-y-0 opacity-100'
      leaveTo='-translate-y-2 opacity-0'
    >
      <div className='fixed inset-x-0 top-16 bottom-0 z-20 overflow-y-auto border-b border-outline bg-surface-primary/75 backdrop-blur-xl'>
        <Column className='gap-4 py-4'>
          {links.length > 0 && (
            <>
              <Container>
                <SelectableLinks links={links} box color='secondary' />
              </Container>

              <Divider />
            </>
          )}

          {user ? (
            <>
              <Container>
                <AccountCardContent user={user} />
              </Container>

              <Divider />

              <Container>
                <Button color='secondary' className='w-full justify-center' onClick={onLogout}>
                  {t('logout')}
                </Button>
              </Container>
            </>
          ) : (
            <Container>
              <AuthButtons direction='column' />
            </Container>
          )}
        </Column>
      </div>
    </Transition>
  )
}

type DesktopNavigationProps = {
  user: User | null
  links: NavLink[]
  onLogout: () => void
}

const DesktopNavigation: React.FC<DesktopNavigationProps> = ({ user, links, onLogout }) => (
  <Row className='hidden items-center gap-4 md:flex'>
    {links.length > 0 && (
      <>
        <SelectableLinks links={links} />
        <Divider className='h-8' thickness='thick' orientation='vertical' />
      </>
    )}

    {user ? <UserMenu user={user} onLogout={onLogout} /> : <AuthButtons />}
  </Row>
)

export const Header: React.FC = () => {
  const t = useTranslations()
  const { user } = useUser()
  const pathname = usePathname()

  const [open, setOpen] = useState(false)
  const [confirmLogout, setConfirmLogout] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const handleLogout = (): void => {
    setOpen(false)
    setConfirmLogout(true)
  }

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-30 h-16',
          'border-b border-outline',
          'bg-surface-primary/75 backdrop-blur-xl'
        )}
      >
        <Container className='h-full'>
          <Row className='h-full items-center justify-between gap-3'>
            <Logo />

            <Row className='items-center gap-3'>
              <DesktopNavigation
                user={user}
                links={getDesktopNavLinks(t, user)}
                onLogout={handleLogout}
              />

              <Button
                shape='circle'
                color='primary'
                className='md:hidden'
                onClick={() => setOpen((value) => !value)}
              >
                {open ? <X /> : <MenuIcon />}
              </Button>
            </Row>
          </Row>
        </Container>
      </header>

      <MobileDrawer
        open={open}
        user={user}
        links={getDrawerNavLinks(t, user)}
        onLogout={handleLogout}
      />

      <div className='h-16' />

      <LogoutDialog open={confirmLogout} onClose={() => setConfirmLogout(false)} />
    </>
  )
}
