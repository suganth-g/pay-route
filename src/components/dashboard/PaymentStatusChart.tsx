import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import type { StatusDistributionItem } from '../../types'
import Card from '../ui/Card'
import SectionHeader from '../ui/SectionHeader'

interface PaymentStatusChartProps {
  data: StatusDistributionItem[]
  isLoading?: boolean
}

export default function PaymentStatusChart({ data, isLoading = false }: PaymentStatusChartProps) {
  const total = data.reduce((sum, item) => sum + item.count, 0)

  return (
    <Card className="flex h-full flex-col">
      <SectionHeader
        title="Payment Status Breakdown"
        description="Distribution across payment outcomes"
      />

      {isLoading ? (
        <div className="h-72 animate-pulse rounded-lg bg-surface-200" />
      ) : total === 0 ? (
        <div className="flex h-72 items-center justify-center rounded-lg border border-dashed border-surface-300 text-sm text-navy-400">
          No status records for this period.
        </div>
      ) : (
        <div className="flex flex-1 flex-col justify-between gap-4">
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="count"
                  nameKey="label"
                  cx="50%"
                  cy="50%"
                  innerRadius={56}
                  outerRadius={82}
                  paddingAngle={2}
                >
                  {data.map((entry) => (
                    <Cell key={entry.status} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderColor: '#e2e8f0',
                    borderRadius: '0.5rem',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.07)',
                    fontSize: '12px',
                  }}
                  formatter={(value, name) => [
                    `${Number(value ?? 0).toLocaleString('en-IN')} txns`,
                    String(name),
                  ]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2.5 border-t border-surface-200 pt-3">
            {data.map((item) => {
              const pct = total > 0 ? ((item.count / total) * 100).toFixed(1) : '0.0'
              return (
                <div
                  key={item.status}
                  className="flex items-center justify-between rounded-lg bg-surface-100 px-3 py-2"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-xs font-medium text-navy-700">{item.label}</span>
                  </div>
                  <span className="text-xs font-semibold text-navy-900">
                    {pct}%
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </Card>
  )
}
