'use client'

import { useTranslations } from 'next-intl'

import { ConfirmationDialog } from './confirmation-dialog'

type RevokeSessionDialogProps = {
  open: boolean
  onClose: () => void
  onConfirm: () => Promise<boolean | undefined>
}

export const RevokeSessionDialog = ({ open, onClose, onConfirm }: RevokeSessionDialogProps) => {
  const t = useTranslations('settings')

  return (
    <ConfirmationDialog
      open={open}
      onClose={onClose}
      onConfirm={onConfirm}
      title={t('security.revoke_session')}
      description={t('security.revoke_session_description')}
      confirmLabel={t('security.revoke')}
    />
  )
}
