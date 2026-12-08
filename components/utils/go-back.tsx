'use client'

import type React from 'react'

import { usePathname, useRouter } from 'next/navigation'

import { Button } from '@trash-kit/ui'

type GoBackProps = {
  removeSearchParams?: boolean
}

export const GoBack: React.FC<GoBackProps> = ({
  removeSearchParams
}: GoBackProps): React.ReactNode => {
  const router = useRouter()
  const pathname = usePathname()

  return (
    <Button
      onClick={(): void => {
        if (!removeSearchParams) {
          router.push(pathname)
        } else {
          router.back()
        }
      }}
    >
      Go back
    </Button>
  )
}
