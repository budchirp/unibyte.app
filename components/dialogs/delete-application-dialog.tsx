'use client'

import { useTranslations } from 'next-intl'

import { ConfirmationDialog } from './confirmation-dialog'

type DeleteApplicationDialogProps = {
  open: boolean
  name: string
  onClose: () => void
  onConfirm: () => Promise<boolean | undefined>
}

export const DeleteApplicationDialog = ({
  open,
  name,
  onClose,
  onConfirm
}: DeleteApplicationDialogProps) => {
  const t = useTranslations('developers.applications')
  const common = useTranslations('common')

  return (
    <ConfirmationDialog
      open={open}
      onClose={onClose}
      onConfirm={onConfirm}
      title={t('delete_title')}
      description={t('delete_description', { name })}
      confirmLabel={common('delete')}
    />
  )
}
