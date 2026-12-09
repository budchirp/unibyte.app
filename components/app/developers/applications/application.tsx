import type { ReactNode } from 'react'
import { Boxes } from 'lucide-react'
import { Column, Heading, Row, Text, cn } from '@trash-kit/ui'
import type { Application } from '@/types/api/application'

type ApplicationPreview = Pick<Application, 'icon' | 'name' | 'description'>

export const ApplicationImage = ({
  application,
  large = false
}: {
  application: Pick<Application, 'icon' | 'name'>
  large?: boolean
}) => (
  <div
    className={cn(
      'flex shrink-0 items-center justify-center overflow-hidden border border-outline bg-surface-secondary',
      large ? 'size-16 rounded-2xl' : 'size-12 rounded-full'
    )}
  >
    {application.icon ? (
      <img src={application.icon.url} alt={application.name} className='size-full object-cover' />
    ) : (
      <Boxes className={cn('text-content-tertiary', large ? 'size-7' : 'size-6')} />
    )}
  </div>
)

export const ApplicationSummary = ({
  application,
  children
}: {
  application: ApplicationPreview
  children?: ReactNode
}) => (
  <Row className='w-full min-w-0 flex-wrap items-center gap-3'>
    <ApplicationImage application={application} />
    <Column className='min-w-0 flex-1 gap-0'>
      <Heading size='h3' className='break-words'>
        {application.name}
      </Heading>
      <Text className='break-words text-content-tertiary'>{application.description}</Text>
    </Column>
    {children && <div className='w-full shrink-0 sm:w-auto'>{children}</div>}
  </Row>
)
