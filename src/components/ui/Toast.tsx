import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react'
import { cn } from '../../utils/cn'

export interface ToastMessage {
  id: number
  message: string
  variant?: 'success' | 'info' | 'warning'
}

interface ToastContainerProps {
  toasts: ToastMessage[]
  onDismiss: (id: number) => void
}

export default function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null

  return (
    <div
      className="fixed right-4 bottom-4 z-50 flex max-w-sm flex-col gap-2"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const variant = toast.variant || 'info'
        const Icon =
          variant === 'success'
            ? CheckCircle2
            : variant === 'warning'
              ? AlertTriangle
              : Info

        return (
          <div
            key={toast.id}
            className={cn(
              'flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs font-medium shadow-dropdown',
              variant === 'success' &&
                'border-success-100 bg-success-50 text-success-700',
              variant === 'warning' &&
                'border-warning-100 bg-warning-50 text-warning-700',
              variant === 'info' && 'border-primary-200 bg-surface-50 text-navy-800'
            )}
          >
            <Icon className="mt-0.5 h-4 w-4 shrink-0" />
            <span className="flex-1 leading-relaxed">{toast.message}</span>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="rounded p-0.5 opacity-70 hover:opacity-100"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )
      })}
    </div>
  )
}
