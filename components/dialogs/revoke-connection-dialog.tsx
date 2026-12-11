'use client'

import { useTranslations } from 'next-intl'

import { ConfirmationDialog } from './confirmation-dialog'

type RevokeConnectionDialogProps = {
  open: boolean
  onClose: () => void
  onConfirm: () => Promise<boolean | undefined>
}

export const RevokeConnectionDialog = ({
  open,
  onClose,
  onConfirm
}: RevokeConnectionDialogProps) => {
  const t = useTranslations('settings')

  return (
    <ConfirmationDialog
      open={open}
      onClose={onClose}
      onConfirm={onConfirm}
      title={t('security.revoke_connection')}
      description={t('security.revoke_connection_description')}
      confirmLabel={t('security.revoke')}
    />
  )
}
