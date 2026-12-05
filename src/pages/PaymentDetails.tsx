import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Copy,
  HelpCircle,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  X,
  XCircle,
} from 'lucide-react'
import { getPaymentById } from '../data/paymentsMockData'
import type { OrchestrationPaymentStatus } from '../types'
import { formatInrFromPaise } from '../utils/currency'
import { cn } from '../utils/cn'
import Card from '../components/ui/Card'
import SectionHeader from '../components/ui/SectionHeader'
import StatusBadge from '../components/ui/StatusBadge'
import ToastContainer, { type ToastMessage } from '../components/ui/Toast'

const statusDescriptions: Record<OrchestrationPaymentStatus, string> = {
  CREATED: 'Payment request has been created.',
  PROCESSING: 'Payment is currently being processed.',
  SUCCESS: 'Payment has been successfully completed.',
  FAILED: 'Payment has a confirmed failure.',
  UNKNOWN: 'The payment outcome has not been confirmed.',
}

function getLifecycleStages(status: OrchestrationPaymentStatus) {
  const terminalLabel =
    status === 'SUCCESS' || status === 'FAILED' || status === 'UNKNOWN'
      ? status
      : 'OUTCOME'

  const isCreatedDone = status !== 'CREATED'
  const isProcessingActive = status === 'PROCESSING'
  const isProcessingDone =
    status === 'SUCCESS' || status === 'FAILED' || status === 'UNKNOWN'

  return [
    {
      key: 'CREATED',
      label: 'CREATED',
      state: status === 'CREATED' ? 'active' : isCreatedDone ? 'done' : 'pending',
    },
    {
      key: 'PROCESSING',
      label: 'PROCESSING',
      state: isProcessingActive
        ? 'active'
        : isProcessingDone
          ? 'done'
          : 'pending',
    },
    {
      key: 'OUTCOME',
      label: terminalLabel,
      state: isProcessingDone ? status.toLowerCase() : 'pending',
    },
  ] as const
}

export default function PaymentDetails() {
  const { paymentId } = useParams<{ paymentId: string }>()
  const payment = paymentId ? getPaymentById(paymentId) : undefined
  const [isRetryModalOpen, setIsRetryModalOpen] = useState(false)
  const [toasts, setToasts] = useState<ToastMessage[]>([])
  const toastIdRef = useRef(0)

  const pushToast = (message: string, variant: ToastMessage['variant'] = 'info') => {
    toastIdRef.current += 1
    const id = toastIdRef.current
    setToasts((prev) => [...prev, { id, message, variant }])
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3500)
  }

  const handleCopyPaymentId = async () => {
    if (!payment) return
    try {
      await navigator.clipboard.writeText(payment.paymentId)
      pushToast(`Copied ${payment.paymentId} to clipboard`, 'success')
    } catch {
      pushToast(`Payment ID: ${payment.paymentId}`, 'info')
    }
  }

  if (!payment) {
    return (
      <div className="space-y-6">
        <Link
          to="/payments"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Payments</span>
        </Link>

        <Card className="flex flex-col items-center justify-center py-16 text-center">
          <AlertTriangle className="mb-3 h-10 w-10 text-warning-500" />
          <h1 className="text-lg font-bold text-navy-900">Payment Not Found</h1>
          <p className="mt-1 max-w-md text-sm text-navy-500">
            No simulated payment record matched ID{' '}
            <span className="font-mono font-semibold">{paymentId}</span>.
          </p>
        </Card>
      </div>
    )
  }

  const latestAttempt = payment.attempts[payment.attempts.length - 1]
  const lifecycleStages = getLifecycleStages(payment.status)
  const isRetryEligible = payment.status === 'FAILED'
  const isUnknown = payment.status === 'UNKNOWN'

  const paymentInfoRows = [
    { label: 'Payment ID', value: payment.paymentId },
    { label: 'Merchant ID', value: payment.merchantId },
    { label: 'Merchant Name', value: payment.merchantName },
    { label: 'Order ID', value: payment.orderId },
    { label: 'Amount', value: formatInrFromPaise(payment.amountPaise) },
    { label: 'Currency', value: payment.currency },
    { label: 'Created Date', value: payment.createdAtDisplay },
    { label: 'Updated Date', value: payment.updatedAtDisplay },
  ]

  const gatewayInfoRows = [
    { label: 'Selected Gateway', value: payment.gateway },
    { label: 'Gateway Reference ID', value: payment.gatewayReferenceId },
    {
      label: 'Response Time',
      value:
        latestAttempt?.responseTimeMs !== null && latestAttempt?.responseTimeMs !== undefined
          ? `${latestAttempt.responseTimeMs} ms`
          : 'Pending',
    },
    {
      label: 'Attempt Number',
      value: `#${latestAttempt?.attemptNumber ?? 1}`,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <Link
            to="/payments"
            className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-primary-600 hover:text-primary-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Payments</span>
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-bold tracking-tight text-navy-900">
              {payment.paymentId}
            </h1>
            <button
              type="button"
              onClick={handleCopyPaymentId}
              className="inline-flex items-center gap-1 rounded-md border border-surface-300 bg-surface-50 px-2 py-1 text-xs font-medium text-navy-600 transition-colors hover:bg-surface-200 hover:text-navy-900"
              aria-label="Copy Payment ID"
            >
              <Copy className="h-3 w-3" />
              <span>Copy ID</span>
            </button>
            <StatusBadge status={payment.status} />
          </div>
          <p className="mt-1 text-sm text-navy-500">
            {statusDescriptions[payment.status]} · {payment.merchantName} ·{' '}
            {formatInrFromPaise(payment.amountPaise)}
          </p>
        </div>

        <span className="inline-flex w-fit items-center rounded-full border border-primary-200 bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700">
          Illustrative Mock Data · No Live Processing
        </span>
      </div>

      {/* C. Payment Lifecycle */}
      <Card>
        <SectionHeader
          title="Payment Lifecycle"
          description="CREATED → PROCESSING → SUCCESS / FAILED / UNKNOWN"
        />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {lifecycleStages.map((stage, index) => {
            const isLast = index === lifecycleStages.length - 1
            return (
              <div key={stage.key} className="flex flex-1 items-center gap-3">
                <div className="flex items-center gap-2.5">
                  <div
                    className={cn(
                      'flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-xs font-bold',
                      stage.state === 'done' || stage.state === 'success'
                        ? 'border-success-500 bg-success-50 text-success-700'
                        : stage.state === 'failed'
                          ? 'border-danger-500 bg-danger-50 text-danger-700'
                          : stage.state === 'unknown'
                            ? 'border-warning-500 bg-warning-50 text-warning-700'
                            : stage.state === 'active'
                              ? 'border-primary-500 bg-primary-50 text-primary-700'
                              : 'border-surface-300 bg-surface-100 text-navy-400'
                    )}
                  >
                    {stage.state === 'done' || stage.state === 'success' ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : stage.state === 'failed' ? (
                      <XCircle className="h-4 w-4" />
                    ) : stage.state === 'unknown' ? (
                      <HelpCircle className="h-4 w-4" />
                    ) : (
                      <Clock className="h-4 w-4" />
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-navy-900">{stage.label}</p>
                    <p className="text-[11px] text-navy-400">
                      {stage.state === 'pending'
                        ? 'Awaiting'
                        : stage.state === 'active'
                          ? 'In progress'
                          : 'Recorded'}
                    </p>
                  </div>
                </div>

                {!isLast && (
                  <div className="hidden h-px flex-1 bg-surface-300 sm:block" />
                )}
              </div>
            )
          })}
        </div>

        {/* Event Timeline with Timestamps & Descriptions */}
        <ol className="relative mt-6 space-y-3 border-t border-surface-200 pt-5 pl-1">
          {payment.events.map((evt, idx) => {
            const isLastEvt = idx === payment.events.length - 1
            return (
              <li key={evt.id} className="relative flex items-start gap-3">
                {!isLastEvt && (
                  <span
                    className="absolute top-5 left-[7px] h-full w-px bg-surface-300"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full border-2 border-primary-500 bg-surface-50" />
                <div className="flex flex-1 flex-col justify-between gap-1 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs font-semibold text-navy-900">{evt.title}</p>
                    <p className="text-xs text-navy-500">{evt.description}</p>
                  </div>
                  <span className="shrink-0 text-[11px] text-navy-400">
                    {evt.timestamp}
                  </span>
                </div>
              </li>
            )
          })}
        </ol>

        {isUnknown && (
          <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-warning-100 bg-warning-50 p-3 text-xs text-warning-700">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              <strong>Unconfirmed Outcome:</strong> This payment is in{' '}
              <strong>UNKNOWN</strong> status. The outcome has not yet been confirmed by{' '}
              {payment.gateway} and must not be treated as a confirmed failure.
            </p>
          </div>
        )}
      </Card>

      {/* A. Payment Info + B. Gateway Info + Retry Safety */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* A. Payment Information */}
        <Card>
          <SectionHeader
            title="Payment Information"
            description="Core transaction metadata"
          />
          <dl className="divide-y divide-surface-200">
            {paymentInfoRows.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-4 py-2.5 text-sm"
              >
                <dt className="text-navy-400">{row.label}</dt>
                <dd className="text-right font-medium text-navy-900">{row.value}</dd>
              </div>
            ))}
            <div className="flex items-center justify-between gap-4 py-2.5 text-sm">
              <dt className="text-navy-400">Payment Status</dt>
              <dd>
                <StatusBadge status={payment.status} />
              </dd>
            </div>
          </dl>
        </Card>

        {/* B. Gateway Information */}
        <Card>
          <SectionHeader
            title="Gateway Information"
            description="Active connector & routing details"
          />
          <dl className="divide-y divide-surface-200">
            {gatewayInfoRows.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-4 py-2.5 text-sm"
              >
                <dt className="text-navy-400">{row.label}</dt>
                <dd className="text-right font-medium text-navy-900">{row.value}</dd>
              </div>
            ))}
            <div className="flex items-center justify-between gap-4 py-2.5 text-sm">
              <dt className="text-navy-400">Gateway Status</dt>
              <dd>
                <StatusBadge status={payment.gatewayStatus} />
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-2.5 text-sm">
              <dt className="text-navy-400">Payment Method</dt>
              <dd className="text-right font-medium text-navy-900">
                {payment.paymentMethod}
              </dd>
            </div>
          </dl>
        </Card>

        {/* Retry Safety Controls */}
        <Card>
          <SectionHeader
            title="Retry Safety"
            description="Idempotency & duplicate protection"
          />

          {isRetryEligible ? (
            <div className="space-y-4">
              <div className="flex items-start gap-2.5 rounded-lg border border-success-100 bg-success-50 p-3 text-xs text-success-700">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                <p>
                  Confirmed failure from <strong>{payment.gateway}</strong>. Eligible for
                  safe retry on an alternate simulated gateway without creating a duplicate
                  payment.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsRetryModalOpen(true)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
              >
                <RefreshCw className="h-4 w-4" />
                <span>Retry Payment</span>
              </button>
            </div>
          ) : isUnknown ? (
            <div className="space-y-4">
              <div className="flex items-start gap-2.5 rounded-lg border border-warning-100 bg-warning-50 p-3 text-xs text-warning-700">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                <p>
                  <strong>Automatic Retry Blocked:</strong> An <strong>UNKNOWN</strong>{' '}
                  payment outcome must be verified with {payment.gateway} before
                  attempting another gateway.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  pushToast(
                    `Status verification request queued for ${payment.paymentId} on ${payment.gateway} (demo). Retry remains locked until outcome is confirmed.`,
                    'warning'
                  )
                }
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-warning-500 bg-surface-50 px-4 py-2.5 text-sm font-semibold text-warning-700 transition-colors hover:bg-warning-50"
              >
                <HelpCircle className="h-4 w-4" />
                <span>Verify Status with Gateway (Demo)</span>
              </button>
            </div>
          ) : (
            <div className="flex items-start gap-2.5 rounded-lg border border-surface-300 bg-surface-100 p-3 text-xs text-navy-600">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-navy-400" />
              <p>
                {payment.status === 'SUCCESS'
                  ? 'Payment has been successfully completed. No retry action is permitted.'
                  : 'Payment is not in a confirmed failed state. Retry is disabled to prevent duplicate charges.'}
              </p>
            </div>
          )}
        </Card>
      </div>

      {/* D. Gateway Attempt History Table */}
      <Card padding="sm">
        <div className="px-2 pt-2">
          <SectionHeader
            title="Gateway Attempt History"
            description="Illustrative record of gateway routing attempts and responses"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-surface-300 text-xs font-semibold uppercase tracking-wider text-navy-400">
                <th className="px-4 py-3">Attempt Number</th>
                <th className="px-4 py-3">Gateway Name</th>
                <th className="px-4 py-3">Request Time</th>
                <th className="px-4 py-3">Response Time</th>
                <th className="px-4 py-3">Attempt Status</th>
                <th className="px-4 py-3">Response Message</th>
              </tr>
            </thead>
            <tbody>
              {payment.attempts.map((attempt) => (
                <tr
                  key={attempt.attemptNumber}
                  className="border-b border-surface-200 last:border-0 hover:bg-surface-100"
                >
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-primary-700">
                    #{attempt.attemptNumber}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-navy-800">
                    {attempt.gateway}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-xs text-navy-500">
                    {attempt.requestTime}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-xs font-medium text-navy-800">
                    {attempt.responseTimeMs !== null
                      ? `${attempt.responseTimeMs} ms`
                      : 'Pending'}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <StatusBadge status={attempt.status} />
                  </td>
                  <td className="px-4 py-3 text-xs text-navy-600">
                    {attempt.responseMessage}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Retry Confirmation Dialog */}
      {isRetryModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/30 p-4 backdrop-blur-xs"
          onClick={() => setIsRetryModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="retry-dialog-title"
        >
          <div
            className="w-full max-w-md rounded-xl border border-surface-300 bg-surface-50 p-6 shadow-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-surface-200 pb-3">
              <div>
                <h3 id="retry-dialog-title" className="text-base font-bold text-navy-900">
                  Confirm Safe Retry Demonstration
                </h3>
                <p className="mt-0.5 text-xs text-navy-400">
                  Idempotent failover preview · No live payment will be processed
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsRetryModalOpen(false)}
                className="rounded-lg p-1 text-navy-400 hover:bg-surface-200 hover:text-navy-700"
                aria-label="Close confirmation dialog"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs leading-relaxed text-navy-600">
              <p>
                You are demonstrating a safe retry for{' '}
                <strong className="text-navy-900">{payment.paymentId}</strong> (
                {formatInrFromPaise(payment.amountPaise)}) after confirmed failure on{' '}
                <strong className="text-navy-900">{payment.gateway}</strong>.
              </p>
              <div className="rounded-lg border border-primary-100 bg-primary-50 p-3 text-primary-800">
                PayRoute reuses the original payment ID and idempotency key so no
                duplicate payment record is ever created.
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsRetryModalOpen(false)}
                className="rounded-lg border border-surface-300 bg-surface-50 px-3.5 py-2 text-xs font-semibold text-navy-700 hover:bg-surface-200"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsRetryModalOpen(false)
                  pushToast(
                    `Safe retry demonstration triggered for ${payment.paymentId} using existing idempotency key.`,
                    'success'
                  )
                }}
                className="rounded-lg bg-primary-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-primary-700"
              >
                Confirm Retry (Demo)
              </button>
            </div>
          </div>
        </div>
      )}

      <ToastContainer
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />
    </div>
  )
}
