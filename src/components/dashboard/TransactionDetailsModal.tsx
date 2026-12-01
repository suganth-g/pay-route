import { X } from 'lucide-react'
import type { TransactionRecord } from '../../types'
import { formatInrFromPaise } from '../../utils/currency'
import StatusBadge from '../ui/StatusBadge'

interface TransactionDetailsModalProps {
  transaction: TransactionRecord | null
  onClose: () => void
}

export default function TransactionDetailsModal({
  transaction,
  onClose,
}: TransactionDetailsModalProps) {
  if (!transaction) return null

  const details = [
    { label: 'Payment ID', value: transaction.paymentId },
    { label: 'Order ID', value: transaction.orderId },
    { label: 'Merchant', value: transaction.merchantName },
    { label: 'Amount', value: formatInrFromPaise(transaction.amountPaise) },
    { label: 'Simulated Gateway', value: transaction.gateway },
    { label: 'Payment Method', value: transaction.paymentMethod },
    { label: 'Created Time', value: transaction.createdAt },
  ]

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/30 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="txn-modal-title"
    >
      <div
        className="w-full max-w-md rounded-xl border border-surface-300 bg-surface-50 p-6 shadow-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-surface-200 pb-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-navy-400">
              Simulated Transaction Details
            </p>
            <h3 id="txn-modal-title" className="mt-0.5 text-lg font-bold text-navy-900">
              {transaction.paymentId}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-navy-400 transition-colors hover:bg-surface-200 hover:text-navy-700"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between rounded-lg bg-surface-100 px-3.5 py-2.5">
            <span className="text-xs font-medium text-navy-500">Current Status</span>
            <StatusBadge status={transaction.status} />
          </div>

          <dl className="divide-y divide-surface-200">
            {details.map((item) => (
              <div key={item.label} className="flex items-center justify-between py-2.5 text-sm">
                <dt className="text-navy-400">{item.label}</dt>
                <dd className="font-medium text-navy-900">{item.value}</dd>
              </div>
            ))}
          </dl>

          {transaction.failureReason && (
            <div className="rounded-lg border border-danger-100 bg-danger-50 p-3 text-xs text-danger-700">
              <span className="font-semibold">Diagnostic Note: </span>
              {transaction.failureReason}
            </div>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
