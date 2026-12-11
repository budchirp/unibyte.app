'use client'

import { useTranslations } from 'next-intl'

import { ConfirmationDialog } from './confirmation-dialog'

type RemovePictureDialogProps = {
  open: boolean
  onClose: () => void
  onConfirm: () => Promise<boolean | undefined>
}

export const RemovePictureDialog = ({ open, onClose, onConfirm }: RemovePictureDialogProps) => {
  const t = useTranslations('profile')

  return (
    <ConfirmationDialog
      open={open}
      onClose={onClose}
      onConfirm={onConfirm}
      title={t('remove_picture')}
      description={t('remove_picture_description')}
    />
  )
}
