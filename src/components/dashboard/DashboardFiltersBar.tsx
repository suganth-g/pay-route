import { Calendar } from 'lucide-react'
import type { CustomDateRange, DateRangePreset } from '../../types'
import { cn } from '../../utils/cn'

interface DashboardFiltersBarProps {
  preset: DateRangePreset
  customRange: CustomDateRange
  onPresetChange: (preset: DateRangePreset) => void
  onCustomRangeChange: (range: CustomDateRange) => void
}

const presets: { value: DateRangePreset; label: string }[] = [
  { value: 'today', label: 'Today' },
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
  { value: 'custom', label: 'Custom range' },
]

export default function DashboardFiltersBar({
  preset,
  customRange,
  onPresetChange,
  onCustomRangeChange,
}: DashboardFiltersBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-surface-300 bg-surface-50 p-3 shadow-xs">
      <div className="flex flex-wrap items-center gap-1.5">
        <div className="mr-1.5 flex items-center gap-1.5 text-xs font-medium text-navy-500">
          <Calendar className="h-4 w-4 text-primary-600" />
          <span>Timeframe:</span>
        </div>

        {presets.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => onPresetChange(item.value)}
            className={cn(
              'rounded-lg px-3 py-1.5 text-xs font-medium transition-colors',
              preset === item.value
                ? 'bg-primary-600 text-white shadow-xs'
                : 'bg-surface-100 text-navy-600 hover:bg-surface-200 hover:text-navy-900'
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {preset === 'custom' && (
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <label className="flex items-center gap-1.5 text-navy-500">
            <span>From</span>
            <input
              type="date"
              value={customRange.startDate}
              max={customRange.endDate}
              onChange={(e) =>
                onCustomRangeChange({ ...customRange, startDate: e.target.value })
              }
              className="rounded-lg border border-surface-300 bg-surface-100 px-2.5 py-1.5 text-xs text-navy-800 outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
            />
          </label>
          <label className="flex items-center gap-1.5 text-navy-500">
            <span>To</span>
            <input
              type="date"
              value={customRange.endDate}
              min={customRange.startDate}
              onChange={(e) =>
                onCustomRangeChange({ ...customRange, endDate: e.target.value })
              }
              className="rounded-lg border border-surface-300 bg-surface-100 px-2.5 py-1.5 text-xs text-navy-800 outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
            />
          </label>
        </div>
      )}
    </div>
  )
}
