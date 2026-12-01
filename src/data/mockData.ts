import type {
  ActivityEvent,
  CustomDateRange,
  DateRangePreset,
  GatewayPerformance,
  MetricCard,
  OverviewDataset,
  StatusDistributionItem,
  TransactionRecord,
  VolumeDataPoint,
} from '../types'
import { formatInrFromPaise } from '../utils/currency'

/**
 * Illustrative mock data for PayRoute Phase 2 Overview Dashboard.
 * All monetary amounts are stored in integer paise and formatted as INR.
 * Exactly three simulated gateways exist: Gateway A, Gateway B, and Gateway C.
 * These values do NOT represent real transaction statistics.
 */

const baseTransactions: TransactionRecord[] = [
  {
    paymentId: 'PAY-94821',
    merchantName: 'KalaKart Retail',
    orderId: 'ORD-2026-8812',
    amountPaise: 249900,
    gateway: 'Gateway A',
    status: 'success',
    createdAt: '2 mins ago',
    createdAtIso: '2026-12-01T10:03:00+05:30',
    paymentMethod: 'UPI ••••@okaxis',
  },
  {
    paymentId: 'PAY-94820',
    merchantName: 'VayuCloud SaaS',
    orderId: 'ORD-2026-8811',
    amountPaise: 1499900,
    gateway: 'Gateway B',
    status: 'success',
    createdAt: '6 mins ago',
    createdAtIso: '2026-12-01T09:59:00+05:30',
    paymentMethod: 'Corporate Card •••• 4821',
  },
  {
    paymentId: 'PAY-94819',
    merchantName: 'SwadFresh Mart',
    orderId: 'ORD-2026-8810',
    amountPaise: 84500,
    gateway: 'Gateway C',
    status: 'failed',
    createdAt: '11 mins ago',
    createdAtIso: '2026-12-01T09:54:00+05:30',
    paymentMethod: 'NetBanking - HDFC',
    failureReason: 'Simulated gateway timeout (ERR_GW_TIMEOUT)',
  },
  {
    paymentId: 'PAY-94818',
    merchantName: 'NavaHealth Diagnostics',
    orderId: 'ORD-2026-8809',
    amountPaise: 325000,
    gateway: 'Gateway A',
    status: 'pending',
    createdAt: '16 mins ago',
    createdAtIso: '2026-12-01T09:49:00+05:30',
    paymentMethod: 'UPI ••••@ybl',
  },
  {
    paymentId: 'PAY-94817',
    merchantName: 'ZestLearn Academy',
    orderId: 'ORD-2026-8808',
    amountPaise: 599900,
    gateway: 'Gateway B',
    status: 'success',
    createdAt: '24 mins ago',
    createdAtIso: '2026-12-01T09:41:00+05:30',
    paymentMethod: 'Debit Card •••• 9012',
  },
  {
    paymentId: 'PAY-94816',
    merchantName: 'MetroRide Mobility',
    orderId: 'ORD-2026-8807',
    amountPaise: 42000,
    gateway: 'Gateway C',
    status: 'unknown',
    createdAt: '31 mins ago',
    createdAtIso: '2026-12-01T09:34:00+05:30',
    paymentMethod: 'Wallet - PaySim',
    failureReason: 'Awaiting webhook reconciliation from Gateway C',
  },
  {
    paymentId: 'PAY-94815',
    merchantName: 'KalaKart Retail',
    orderId: 'ORD-2026-8806',
    amountPaise: 785000,
    gateway: 'Gateway A',
    status: 'success',
    createdAt: '45 mins ago',
    createdAtIso: '2026-12-01T09:20:00+05:30',
    paymentMethod: 'Credit Card •••• 3319',
  },
  {
    paymentId: 'PAY-94814',
    merchantName: 'VayuCloud SaaS',
    orderId: 'ORD-2026-8805',
    amountPaise: 189900,
    gateway: 'Gateway C',
    status: 'failed',
    createdAt: '1 hr ago',
    createdAtIso: '2026-12-01T09:05:00+05:30',
    paymentMethod: 'UPI ••••@icici',
    failureReason: 'Simulated issuer decline (ERR_INSUFFICIENT_FUNDS)',
  },
]

const baseActivities: ActivityEvent[] = [
  {
    id: 'ACT-101',
    type: 'payment_succeeded',
    title: 'Payment succeeded',
    description: 'PAY-94821 for ₹2,499.00 settled via Gateway A in 142ms.',
    timestamp: '2 mins ago',
    gateway: 'Gateway A',
    paymentId: 'PAY-94821',
  },
  {
    id: 'ACT-102',
    type: 'gateway_selected',
    title: 'Gateway selected by router',
    description: 'Rule #R-04 routed ORD-2026-8811 (₹14,999.00) to Gateway B for optimal success rate.',
    timestamp: '6 mins ago',
    gateway: 'Gateway B',
    paymentId: 'PAY-94820',
  },
  {
    id: 'ACT-103',
    type: 'gateway_failure',
    title: 'Gateway failure detected',
    description: 'Gateway C returned simulated timeout on PAY-94819 (₹845.00). Circuit breaker monitoring active.',
    timestamp: '11 mins ago',
    gateway: 'Gateway C',
    paymentId: 'PAY-94819',
  },
  {
    id: 'ACT-104',
    type: 'payment_created',
    title: 'Payment created',
    description: 'New payment intent PAY-94818 (₹3,250.00) initiated by NavaHealth Diagnostics.',
    timestamp: '16 mins ago',
    gateway: 'Gateway A',
    paymentId: 'PAY-94818',
  },
  {
    id: 'ACT-105',
    type: 'status_updated',
    title: 'Payment status updated',
    description: 'PAY-94816 transitioned to Unknown; scheduled for automated status polling on Gateway C.',
    timestamp: '31 mins ago',
    gateway: 'Gateway C',
    paymentId: 'PAY-94816',
  },
]

const todayVolume: VolumeDataPoint[] = [
  { date: '00:00', volumePaise: 14500000, transactions: 62 },
  { date: '04:00', volumePaise: 9800000, transactions: 41 },
  { date: '08:00', volumePaise: 31200000, transactions: 138 },
  { date: '12:00', volumePaise: 54600000, transactions: 245 },
  { date: '16:00', volumePaise: 62400000, transactions: 284 },
  { date: '20:00', volumePaise: 41800000, transactions: 192 },
]

const sevenDayVolume: VolumeDataPoint[] = [
  { date: 'Nov 25', volumePaise: 185400000, transactions: 840 },
  { date: 'Nov 26', volumePaise: 212600000, transactions: 965 },
  { date: 'Nov 27', volumePaise: 198300000, transactions: 902 },
  { date: 'Nov 28', volumePaise: 245900000, transactions: 1120 },
  { date: 'Nov 29', volumePaise: 268400000, transactions: 1215 },
  { date: 'Nov 30', volumePaise: 234100000, transactions: 1068 },
  { date: 'Dec 01', volumePaise: 289500000, transactions: 1310 },
]

const thirtyDayVolume: VolumeDataPoint[] = [
  { date: 'Nov 02', volumePaise: 142000000, transactions: 640 },
  { date: 'Nov 06', volumePaise: 168500000, transactions: 760 },
  { date: 'Nov 10', volumePaise: 194200000, transactions: 880 },
  { date: 'Nov 14', volumePaise: 181900000, transactions: 825 },
  { date: 'Nov 18', volumePaise: 224600000, transactions: 1010 },
  { date: 'Nov 22', volumePaise: 249800000, transactions: 1135 },
  { date: 'Nov 26', volumePaise: 232400000, transactions: 1055 },
  { date: 'Nov 30', volumePaise: 279100000, transactions: 1265 },
]

function buildMetrics(
  totalTx: number,
  successTx: number,
  failedTx: number,
  volumePaise: number,
  successRate: number,
  changes: [string, string, string, string, string],
  comparisonLabel: string
): MetricCard[] {
  return [
    {
      id: 'total-transactions',
      title: 'Total Transactions',
      value: totalTx.toLocaleString('en-IN'),
      change: changes[0],
      changeType: 'positive',
      comparisonLabel,
      icon: 'CreditCard',
    },
    {
      id: 'successful-payments',
      title: 'Successful Payments',
      value: successTx.toLocaleString('en-IN'),
      change: changes[1],
      changeType: 'positive',
      comparisonLabel,
      icon: 'CheckCircle2',
    },
    {
      id: 'failed-payments',
      title: 'Failed Payments',
      value: failedTx.toLocaleString('en-IN'),
      change: changes[2],
      changeType: changes[2].startsWith('-') ? 'positive' : 'negative',
      comparisonLabel,
      icon: 'XCircle',
    },
    {
      id: 'total-volume',
      title: 'Total Payment Volume',
      value: formatInrFromPaise(volumePaise, true),
      change: changes[3],
      changeType: 'positive',
      comparisonLabel,
      icon: 'IndianRupee',
    },
    {
      id: 'success-rate',
      title: 'Payment Success Rate',
      value: `${successRate.toFixed(1)}%`,
      change: changes[4],
      changeType: 'positive',
      comparisonLabel,
      icon: 'TrendingUp',
    },
  ]
}

function buildGateways(multiplier: number, degradedC: boolean): GatewayPerformance[] {
  const attemptsA = Math.round(420 * multiplier)
  const attemptsB = Math.round(350 * multiplier)
  const attemptsC = Math.round(192 * multiplier)

  return [
    {
      id: 'Gateway A',
      name: 'Gateway A',
      label: 'Primary UPI & Cards (Simulated)',
      health: 'healthy',
      successRate: 98.4,
      failureRate: 1.6,
      avgResponseTimeMs: 138,
      totalAttempts: attemptsA,
      uptime: '99.96%',
    },
    {
      id: 'Gateway B',
      name: 'Gateway B',
      label: 'Enterprise Cards & NetBanking (Simulated)',
      health: 'healthy',
      successRate: 97.6,
      failureRate: 2.4,
      avgResponseTimeMs: 174,
      totalAttempts: attemptsB,
      uptime: '99.91%',
    },
    {
      id: 'Gateway C',
      name: 'Gateway C',
      label: 'Fallback Wallet & NetBanking (Simulated)',
      health: degradedC ? 'degraded' : 'healthy',
      successRate: degradedC ? 89.5 : 94.2,
      failureRate: degradedC ? 10.5 : 5.8,
      avgResponseTimeMs: degradedC ? 365 : 228,
      totalAttempts: attemptsC,
      uptime: degradedC ? '97.80%' : '99.40%',
    },
  ]
}

function buildStatusDistribution(
  success: number,
  failed: number,
  pending: number,
  unknown: number
): StatusDistributionItem[] {
  return [
    { status: 'success', label: 'Successful', count: success, color: '#10b981' },
    { status: 'failed', label: 'Failed', count: failed, color: '#ef4444' },
    { status: 'pending', label: 'Pending', count: pending, color: '#f59e0b' },
    { status: 'unknown', label: 'Unknown', count: unknown, color: '#ea580c' },
  ]
}

export function getOverviewDataset(
  preset: DateRangePreset,
  customRange?: CustomDateRange
): OverviewDataset {
  if (preset === 'today') {
    return {
      metrics: buildMetrics(
        962,
        918,
        28,
        214300000,
        95.4,
        ['+6.4%', '+7.1%', '-4.2%', '+9.8%', '+0.6%'],
        'vs yesterday'
      ),
      volumeSeries: todayVolume,
      statusDistribution: buildStatusDistribution(918, 28, 11, 5),
      gateways: buildGateways(1, true),
      transactions: baseTransactions,
      activities: baseActivities,
    }
  }

  if (preset === '30d') {
    return {
      metrics: buildMetrics(
        29480,
        28360,
        742,
        6524500000,
        96.2,
        ['+18.4%', '+19.2%', '-6.1%', '+21.5%', '+0.9%'],
        'vs prior 30 days'
      ),
      volumeSeries: thirtyDayVolume,
      statusDistribution: buildStatusDistribution(28360, 742, 265, 113),
      gateways: buildGateways(30.6, false),
      transactions: baseTransactions,
      activities: baseActivities,
    }
  }

  if (preset === 'custom' && customRange?.startDate && customRange?.endDate) {
    const start = new Date(customRange.startDate)
    const end = new Date(customRange.endDate)
    const diffDays = Math.max(
      1,
      Math.min(60, Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1)
    )
    const totalTx = Math.round(960 * diffDays)
    const successTx = Math.round(totalTx * 0.958)
    const failedTx = Math.round(totalTx * 0.027)
    const pendingTx = Math.round(totalTx * 0.01)
    const unknownTx = Math.max(1, totalTx - successTx - failedTx - pendingTx)
    const volumePaise = totalTx * 221000

    const pointsCount = Math.min(8, Math.max(2, diffDays))
    const customSeries: VolumeDataPoint[] = Array.from({ length: pointsCount }, (_, idx) => {
      const pointDate = new Date(start)
      pointDate.setDate(start.getDate() + Math.round((idx * (diffDays - 1)) / (pointsCount - 1)))
      const label = pointDate.toLocaleDateString('en-IN', { month: 'short', day: '2-digit' })
      const factor = 0.85 + ((idx % 3) * 0.15)
      return {
        date: label,
        volumePaise: Math.round((volumePaise / pointsCount) * factor),
        transactions: Math.round((totalTx / pointsCount) * factor),
      }
    })

    return {
      metrics: buildMetrics(
        totalTx,
        successTx,
        failedTx,
        volumePaise,
        95.8,
        ['+10.2%', '+11.0%', '-3.5%', '+12.4%', '+0.4%'],
        `for ${diffDays} day${diffDays > 1 ? 's' : ''}`
      ),
      volumeSeries: customSeries,
      statusDistribution: buildStatusDistribution(successTx, failedTx, pendingTx, unknownTx),
      gateways: buildGateways(diffDays, diffDays <= 5),
      transactions: baseTransactions,
      activities: baseActivities,
    }
  }

  // Default: '7d'
  return {
    metrics: buildMetrics(
      7420,
      7108,
      204,
      1634200000,
      95.8,
      ['+12.3%', '+13.1%', '-5.4%', '+14.8%', '+0.5%'],
      'vs previous 7 days'
    ),
    volumeSeries: sevenDayVolume,
    statusDistribution: buildStatusDistribution(7108, 204, 76, 32),
    gateways: buildGateways(7.7, true),
    transactions: baseTransactions,
    activities: baseActivities,
  }
}
