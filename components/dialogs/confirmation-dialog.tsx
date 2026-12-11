'use client'

import { useRef, useState } from 'react'
import { useTranslations } from 'next-intl'
import {
  Button,
  Column,
  Dialog,
  DialogActions,
  DialogContent,
  Heading,
  Text,
  toast
} from '@trash-kit/ui'

type ConfirmationDialogProps = {
  open: boolean
  title: string
  description: string
  confirmLabel?: string
  onClose: () => void
  onConfirm: () => Promise<boolean | undefined>
}

export const ConfirmationDialog = ({
  open,
  title,
  description,
  confirmLabel,
  onClose,
  onConfirm
}: ConfirmationDialogProps) => {
  const t = useTranslations('common')
  const busy = useRef(false)
  const [pending, setPending] = useState(false)

  const confirm = async () => {
    if (busy.current) return
    busy.current = true
    setPending(true)
    try {
      if ((await onConfirm()) !== false) onClose()
    } catch {
      toast(t('error'))
    } finally {
      busy.current = false
      setPending(false)
    }
  }

  return (
    <Dialog
      color='primary'
      open={open}
      onClose={() => {
        if (!busy.current) onClose()
      }}
      role='alertdialog'
    >
      <DialogContent>
        <Column>
          <Heading size='h3'>{title}</Heading>
          <Text className='text-content-tertiary'>{description}</Text>
        </Column>
      </DialogContent>

      <DialogActions>
        <Button type='button' color='secondary' disabled={pending} onClick={onClose} autoFocus>
          {t('cancel')}
        </Button>
        <Button
          type='button'
          color='danger'
          disabled={pending}
          loading={pending}
          onClick={() => void confirm()}
        >
          {confirmLabel ?? t('confirm')}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
