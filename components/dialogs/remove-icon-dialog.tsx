'use client'

import { useTranslations } from 'next-intl'

import { ConfirmationDialog } from './confirmation-dialog'

type RemoveIconDialogProps = {
  open: boolean
  onClose: () => void
  onConfirm: () => Promise<boolean | undefined>
}

export const RemoveIconDialog = ({ open, onClose, onConfirm }: RemoveIconDialogProps) => {
  const t = useTranslations('developers.applications')
  const common = useTranslations('common')

  return (
    <ConfirmationDialog
      open={open}
      onClose={onClose}
      onConfirm={onConfirm}
      title={t('delete_icon')}
      description={t('delete_icon_description')}
      confirmLabel={common('delete')}
    />
  )
}
