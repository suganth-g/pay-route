import {
  CreditCard,
  CheckCircle2,
  XCircle,
  IndianRupee,
  TrendingUp,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
} from 'lucide-react'
import type { MetricCard, MetricIconName } from '../../types'
import Card from './Card'
import { cn } from '../../utils/cn'

const iconMap: Record<MetricIconName, React.ComponentType<{ className?: string }>> = {
  CreditCard,
  CheckCircle2,
  XCircle,
  IndianRupee,
  TrendingUp,
  Clock,
}

interface MetricCardComponentProps {
  metric: MetricCard
}

export default function MetricCardComponent({ metric }: MetricCardComponentProps) {
  const Icon = iconMap[metric.icon]

  const TrendIcon =
    metric.changeType === 'positive'
      ? ArrowUpRight
      : metric.changeType === 'negative'
        ? ArrowDownRight
        : Minus

  return (
    <Card className="hover:border-primary-200 hover:shadow-dropdown">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1.5">
          <p className="truncate text-xs font-medium uppercase tracking-wide text-navy-400">
            {metric.title}
          </p>
          <p className="text-2xl font-bold tracking-tight text-navy-900">{metric.value}</p>
        </div>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50">
          <Icon className="h-5 w-5 text-primary-600" />
        </div>
      </div>

      <div className="mt-3 flex items-center gap-1.5">
        <div
          className={cn(
            'inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-xs font-semibold',
            metric.changeType === 'positive' && 'bg-success-50 text-success-700',
            metric.changeType === 'negative' && 'bg-danger-50 text-danger-700',
            metric.changeType === 'neutral' && 'bg-surface-200 text-navy-500'
          )}
        >
          <TrendIcon className="h-3.5 w-3.5" />
          <span>{metric.change}</span>
        </div>
        <span className="truncate text-xs text-navy-400">{metric.comparisonLabel}</span>
      </div>
    </Card>
  )
}
