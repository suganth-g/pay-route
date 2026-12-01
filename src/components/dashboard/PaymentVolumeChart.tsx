import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { VolumeDataPoint } from '../../types'
import { formatInrAxisFromPaise, formatInrFromPaise } from '../../utils/currency'
import Card from '../ui/Card'
import SectionHeader from '../ui/SectionHeader'

interface PaymentVolumeChartProps {
  data: VolumeDataPoint[]
  isLoading?: boolean
}

export default function PaymentVolumeChart({ data, isLoading = false }: PaymentVolumeChartProps) {
  return (
    <Card className="flex h-full flex-col">
      <SectionHeader
        title="Payment Volume"
        description="Illustrative daily payment volume (INR)"
      />

      {isLoading ? (
        <div className="h-72 animate-pulse rounded-lg bg-surface-200" />
      ) : data.length === 0 ? (
        <div className="flex h-72 items-center justify-center rounded-lg border border-dashed border-surface-300 text-sm text-navy-400">
          No volume data available for the selected range.
        </div>
      ) : (
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="payrouteVolumeGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.01} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis
                dataKey="date"
                tick={{ fill: '#627d98', fontSize: 12 }}
                axisLine={{ stroke: '#e2e8f0' }}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(val: number) => formatInrAxisFromPaise(val)}
                tick={{ fill: '#627d98', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                width={64}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#ffffff',
                  borderColor: '#e2e8f0',
                  borderRadius: '0.5rem',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.07)',
                  fontSize: '12px',
                }}
                formatter={(value) => [
                  formatInrFromPaise(Number(value ?? 0)),
                  'Volume',
                ]}
                labelStyle={{ color: '#102a43', fontWeight: 600, marginBottom: 4 }}
              />
              <Area
                type="monotone"
                dataKey="volumePaise"
                stroke="#4f46e5"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#payrouteVolumeGradient)"
                activeDot={{ r: 5, fill: '#4f46e5', stroke: '#ffffff', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  )
}
