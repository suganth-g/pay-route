import { Activity, Clock, AlertTriangle, Layers } from 'lucide-react'
import type { GatewayPerformance } from '../../types'
import { getStatusDot } from '../../utils/statusHelpers'
import { cn } from '../../utils/cn'
import Card from '../ui/Card'
import SectionHeader from '../ui/SectionHeader'
import StatusBadge from '../ui/StatusBadge'

interface GatewayPerformanceSectionProps {
  gateways: GatewayPerformance[]
  isLoading?: boolean
}

export default function GatewayPerformanceSection({
  gateways,
  isLoading = false,
}: GatewayPerformanceSectionProps) {
  return (
    <section>
      <SectionHeader
        title="Gateway Performance"
        description="Illustrative mock telemetry across the three simulated payment gateways"
        action={
          <span className="inline-flex items-center rounded-full border border-surface-300 bg-surface-50 px-2.5 py-1 text-xs font-medium text-navy-500">
            Simulated Gateways (A, B, C)
          </span>
        }
      />

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[1, 2, 3].map((idx) => (
            <div key={idx} className="h-44 animate-pulse rounded-xl bg-surface-200" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {gateways.map((gw) => (
            <Card key={gw.id} className="hover:border-primary-200 hover:shadow-dropdown">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      'inline-block h-2.5 w-2.5 shrink-0 rounded-full',
                      getStatusDot(gw.health)
                    )}
                  />
                  <div>
                    <h3 className="text-base font-semibold text-navy-900">{gw.name}</h3>
                    <p className="text-xs text-navy-400">{gw.label}</p>
                  </div>
                </div>
                <StatusBadge status={gw.health} />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-surface-200 pt-4">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1 text-xs text-navy-400">
                    <Activity className="h-3.5 w-3.5 text-success-600" />
                    <span>Success Rate</span>
                  </div>
                  <p className="text-sm font-bold text-navy-900">
                    {gw.successRate.toFixed(1)}%
                  </p>
                </div>

                <div className="space-y-0.5">
                  <div className="flex items-center gap-1 text-xs text-navy-400">
                    <AlertTriangle className="h-3.5 w-3.5 text-danger-600" />
                    <span>Failure Rate</span>
                  </div>
                  <p className="text-sm font-bold text-navy-900">
                    {gw.failureRate.toFixed(1)}%
                  </p>
                </div>

                <div className="space-y-0.5">
                  <div className="flex items-center gap-1 text-xs text-navy-400">
                    <Clock className="h-3.5 w-3.5 text-primary-600" />
                    <span>Avg Response</span>
                  </div>
                  <p className="text-sm font-semibold text-navy-800">
                    {gw.avgResponseTimeMs} ms
                  </p>
                </div>

                <div className="space-y-0.5">
                  <div className="flex items-center gap-1 text-xs text-navy-400">
                    <Layers className="h-3.5 w-3.5 text-navy-400" />
                    <span>Total Attempts</span>
                  </div>
                  <p className="text-sm font-semibold text-navy-800">
                    {gw.totalAttempts.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </section>
  )
}
