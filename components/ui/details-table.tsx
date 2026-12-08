import type { ReactNode } from 'react'

import { Box, cn } from '@trash-kit/ui'

export type DetailRow = {
  label: string
  value: ReactNode
}

type DetailsTableProps = {
  rows: DetailRow[]
  variant?: 'background' | 'plain'
}

export const DetailsTable = ({ rows, variant = 'background' }: DetailsTableProps) => (
  <Box
    color='secondary'
    className={variant === 'plain' ? 'bg-transparent border-none rounded-none' : ''}
  >
    <dl className={cn('w-full', variant === 'plain' && 'flex flex-col gap-2')}>
      {rows.map(({ label, value }) => (
        <div
          key={label}
          className={cn(
            'grid grid-cols-1 gap-2 sm:grid-cols-[1fr_4fr] sm:gap-4',
            variant === 'background' && 'px-4 py-3 even:bg-surface-tertiary'
          )}
        >
          <dt className='font-semibold text-content-primary'>{label}</dt>

          <dd className='min-w-0 wrap-break-word text-content-primary'>{value}</dd>
        </div>
      ))}
    </dl>
  </Box>
)
