import {
  PlusCircle,
  GitBranch,
  CheckCircle2,
  AlertOctagon,
  RefreshCw,
} from 'lucide-react'
import type { ActivityEvent, ActivityEventType } from '../../types'
import { cn } from '../../utils/cn'
import Card from '../ui/Card'
import SectionHeader from '../ui/SectionHeader'

interface RecentActivityTimelineProps {
  activities: ActivityEvent[]
  isLoading?: boolean
}

const eventStyles: Record<
  ActivityEventType,
  { icon: React.ComponentType<{ className?: string }>; bg: string; color: string }
> = {
  payment_created: {
    icon: PlusCircle,
    bg: 'bg-primary-50',
    color: 'text-primary-600',
  },
  gateway_selected: {
    icon: GitBranch,
    bg: 'bg-navy-50',
    color: 'text-navy-700',
  },
  payment_succeeded: {
    icon: CheckCircle2,
    bg: 'bg-success-50',
    color: 'text-success-600',
  },
  gateway_failure: {
    icon: AlertOctagon,
    bg: 'bg-danger-50',
    color: 'text-danger-600',
  },
  status_updated: {
    icon: RefreshCw,
    bg: 'bg-warning-50',
    color: 'text-warning-600',
  },
}

export default function RecentActivityTimeline({
  activities,
  isLoading = false,
}: RecentActivityTimelineProps) {
  return (
    <Card className="flex h-full flex-col">
      <SectionHeader
        title="Recent Activity"
        description="Sample orchestration & gateway events"
      />

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((idx) => (
            <div key={idx} className="h-14 animate-pulse rounded-lg bg-surface-200" />
          ))}
        </div>
      ) : activities.length === 0 ? (
        <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-surface-300 py-10 text-sm text-navy-400">
          No recent activity recorded.
        </div>
      ) : (
        <ol className="relative space-y-4">
          {activities.map((event, index) => {
            const style = eventStyles[event.type]
            const Icon = style.icon
            const isLast = index === activities.length - 1

            return (
              <li key={event.id} className="relative flex gap-3">
                {!isLast && (
                  <span
                    className="absolute top-8 left-4 h-[calc(100%-0.5rem)] w-px bg-surface-300"
                    aria-hidden="true"
                  />
                )}

                <div
                  className={cn(
                    'relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full',
                    style.bg
                  )}
                >
                  <Icon className={cn('h-4 w-4', style.color)} />
                </div>

                <div className="min-w-0 flex-1 pb-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-semibold text-navy-900">
                      {event.title}
                    </p>
                    <span className="shrink-0 text-xs text-navy-400">
                      {event.timestamp}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-navy-500">
                    {event.description}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      )}
    </Card>
  )
}
