import type { GatewayHealthStatus } from '../types'

/**
 * Returns the indicator dot color class for a gateway health status.
 */
export function getStatusDot(status: GatewayHealthStatus): string {
  switch (status) {
    case 'healthy':
      return 'bg-success-500'
    case 'degraded':
      return 'bg-warning-500'
    case 'down':
      return 'bg-danger-500'
    default:
      return 'bg-navy-300'
  }
}
