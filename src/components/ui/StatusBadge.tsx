import type {
  PaymentStatus,
  GatewayHealthStatus,
  OrchestrationPaymentStatus,
} from '../../types'
import { cn } from '../../utils/cn'

interface StatusBadgeProps {
  status: PaymentStatus | GatewayHealthStatus | OrchestrationPaymentStatus
}

const statusStyles: Record<string, string> = {
  success: 'bg-success-50 text-success-700 border-success-100',
  SUCCESS: 'bg-success-50 text-success-700 border-success-100',
  healthy: 'bg-success-50 text-success-700 border-success-100',
  failed: 'bg-danger-50 text-danger-700 border-danger-100',
  FAILED: 'bg-danger-50 text-danger-700 border-danger-100',
  down: 'bg-danger-50 text-danger-700 border-danger-100',
  pending: 'bg-warning-50 text-warning-700 border-warning-100',
  PROCESSING: 'bg-warning-50 text-warning-700 border-warning-100',
  degraded: 'bg-warning-50 text-warning-700 border-warning-100',
  unknown: 'bg-warning-50 text-warning-700 border-warning-100',
  UNKNOWN: 'bg-warning-50 text-warning-700 border-warning-100',
  CREATED: 'bg-primary-50 text-primary-700 border-primary-100',
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const isUppercase = status === status.toUpperCase()

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold',
        !isUppercase && 'capitalize',
        statusStyles[status] || 'bg-surface-200 text-navy-500 border-surface-300'
      )}
    >
      {status}
    </span>
  )
}
