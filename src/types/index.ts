export interface NavItem {
  label: string
  path: string
}

export type MetricIconName =
  | 'CreditCard'
  | 'CheckCircle2'
  | 'XCircle'
  | 'IndianRupee'
  | 'TrendingUp'
  | 'Clock'

export interface MetricCard {
  id: string
  title: string
  value: string
  change: string
  changeType: 'positive' | 'negative' | 'neutral'
  comparisonLabel: string
  icon: MetricIconName
}

export type PaymentStatus = 'success' | 'failed' | 'pending' | 'unknown'

export type GatewayId = 'Gateway A' | 'Gateway B' | 'Gateway C'

export type GatewayHealthStatus = 'healthy' | 'degraded' | 'down'

export type DateRangePreset = 'today' | '7d' | '30d' | 'custom'

export interface CustomDateRange {
  startDate: string
  endDate: string
}

export interface VolumeDataPoint {
  date: string
  /** Monetary volume in integer paise */
  volumePaise: number
  transactions: number
}

export interface StatusDistributionItem {
  status: PaymentStatus
  label: string
  count: number
  color: string
}

export interface GatewayPerformance {
  id: GatewayId
  name: GatewayId
  label: string
  health: GatewayHealthStatus
  successRate: number
  failureRate: number
  avgResponseTimeMs: number
  totalAttempts: number
  uptime: string
}

export interface TransactionRecord {
  paymentId: string
  merchantName: string
  orderId: string
  /** Amount in integer paise */
  amountPaise: number
  gateway: GatewayId
  status: PaymentStatus
  createdAt: string
  createdAtIso: string
  paymentMethod: string
  failureReason?: string
}

export type ActivityEventType =
  | 'payment_created'
  | 'gateway_selected'
  | 'payment_succeeded'
  | 'gateway_failure'
  | 'status_updated'

export interface ActivityEvent {
  id: string
  type: ActivityEventType
  title: string
  description: string
  timestamp: string
  gateway?: GatewayId
  paymentId?: string
}

export interface OverviewDataset {
  metrics: MetricCard[]
  volumeSeries: VolumeDataPoint[]
  statusDistribution: StatusDistributionItem[]
  gateways: GatewayPerformance[]
  transactions: TransactionRecord[]
  activities: ActivityEvent[]
}

export type OrchestrationPaymentStatus =
  | 'CREATED'
  | 'PROCESSING'
  | 'SUCCESS'
  | 'FAILED'
  | 'UNKNOWN'

export interface GatewayAttempt {
  attemptNumber: number
  gateway: GatewayId
  status: 'SUCCESS' | 'FAILED' | 'PROCESSING' | 'UNKNOWN'
  responseTimeMs: number | null
  timestamp: string
  steps: string[]
  errorMessage?: string
}

export interface ManagedPayment {
  paymentId: string
  merchantId: string
  merchantName: string
  orderId: string
  /** Monetary amount in integer paise */
  amountPaise: number
  currency: 'INR'
  status: OrchestrationPaymentStatus
  gateway: GatewayId
  /** ISO date YYYY-MM-DD for date filtering */
  createdDate: string
  createdAtDisplay: string
  updatedAtDisplay: string
  paymentMethod: string
  attempts: GatewayAttempt[]
}
