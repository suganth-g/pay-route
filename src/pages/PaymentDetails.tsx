import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  HelpCircle,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react'
import { getPaymentById } from '../data/paymentsMockData'
import type { OrchestrationPaymentStatus } from '../types'
import { formatInrFromPaise } from '../utils/currency'
import { cn } from '../utils/cn'
import Card from '../components/ui/Card'
import SectionHeader from '../components/ui/SectionHeader'
import StatusBadge from '../components/ui/StatusBadge'

function getLifecycleStages(status: OrchestrationPaymentStatus) {
  const terminalLabel =
    status === 'SUCCESS' || status === 'FAILED' || status === 'UNKNOWN'
      ? status
      : 'OUTCOME'

  const isCreatedDone = status !== 'CREATED'
  const isProcessingActive = status === 'PROCESSING'
  const isProcessingDone =
    status === 'SUCCESS' || status === 'FAILED' || status === 'UNKNOWN'
  const isTerminalDone = isProcessingDone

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
      state: isTerminalDone ? status.toLowerCase() : 'pending',
    },
  ] as const
}

export default function PaymentDetails() {
  const { paymentId } = useParams<{ paymentId: string }>()
  const payment = paymentId ? getPaymentById(paymentId) : undefined
  const [demoNotice, setDemoNotice] = useState<string | null>(null)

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

  const lifecycleStages = getLifecycleStages(payment.status)
  const isRetryEligible = payment.status === 'FAILED'
  const isUnknown = payment.status === 'UNKNOWN'

  const metadataRows = [
    { label: 'Payment ID', value: payment.paymentId },
    { label: 'Merchant ID', value: payment.merchantId },
    { label: 'Merchant Name', value: payment.merchantName },
    { label: 'Order ID', value: payment.orderId },
    { label: 'Amount', value: formatInrFromPaise(payment.amountPaise) },
    { label: 'Currency', value: payment.currency },
    { label: 'Selected Gateway', value: payment.gateway },
    { label: 'Payment Method', value: payment.paymentMethod },
    { label: 'Created Date', value: payment.createdAtDisplay },
    { label: 'Updated Date', value: payment.updatedAtDisplay },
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
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-navy-900">
              {payment.paymentId}
            </h1>
            <StatusBadge status={payment.status} />
          </div>
          <p className="mt-1 text-sm text-navy-500">
            {payment.merchantName} · {payment.orderId} ·{' '}
            {formatInrFromPaise(payment.amountPaise)} ({payment.currency})
          </p>
        </div>

        <span className="inline-flex w-fit items-center rounded-full border border-primary-200 bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700">
          Illustrative Mock Data · No Live Processing
        </span>
      </div>

      {/* Payment Lifecycle */}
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
                          : stage.state === 'unknown' || stage.state === 'active'
                            ? 'border-warning-500 bg-warning-50 text-warning-700'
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

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Left: Payment Information + Retry Safety */}
        <div className="space-y-6">
          <Card>
            <SectionHeader
              title="Payment Information"
              description="Core payment metadata"
            />
            <dl className="divide-y divide-surface-200">
              {metadataRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-4 py-2.5 text-sm"
                >
                  <dt className="text-navy-400">{row.label}</dt>
                  <dd className="text-right font-medium text-navy-900">{row.value}</dd>
                </div>
              ))}
              <div className="flex items-center justify-between gap-4 py-2.5 text-sm">
                <dt className="text-navy-400">Current Status</dt>
                <dd>
                  <StatusBadge status={payment.status} />
                </dd>
              </div>
            </dl>
          </Card>

          {/* Retry Safety Card */}
          <Card>
            <SectionHeader
              title="Retry Safety Controls"
              description="Idempotency & duplicate-charge protection"
            />

            {isRetryEligible ? (
              <div className="space-y-3">
                <div className="flex items-start gap-2.5 rounded-lg border border-success-100 bg-success-50 p-3 text-xs text-success-700">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                  <p>
                    Confirmed failure from <strong>{payment.gateway}</strong>. Safe to
                    attempt failover to an alternate simulated gateway using the same
                    idempotency key.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setDemoNotice(
                      `Frontend demonstration: Safe retry queued for ${payment.paymentId} using existing idempotency key (no duplicate payment created).`
                    )
                  }
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Retry on Alternate Gateway (Demo)</span>
                </button>
              </div>
            ) : isUnknown ? (
              <div className="space-y-3">
                <div className="flex items-start gap-2.5 rounded-lg border border-warning-100 bg-warning-50 p-3 text-xs text-warning-700">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                  <p>
                    <strong>Retry Blocked:</strong> An <strong>UNKNOWN</strong> payment
                    cannot be automatically retried. Verify the outcome with{' '}
                    {payment.gateway} before attempting another gateway.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setDemoNotice(
                      `Frontend demonstration: Status verification check dispatched to ${payment.gateway} for ${payment.paymentId}. Retry remains locked until outcome is confirmed.`
                    )
                  }
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-warning-500 bg-surface-50 px-4 py-2.5 text-sm font-semibold text-warning-700 transition-colors hover:bg-warning-50"
                >
                  <HelpCircle className="h-4 w-4" />
                  <span>Verify Payment Outcome (Demo)</span>
                </button>
              </div>
            ) : (
              <div className="flex items-start gap-2.5 rounded-lg border border-surface-300 bg-surface-100 p-3 text-xs text-navy-600">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-navy-400" />
                <p>
                  {payment.status === 'SUCCESS'
                    ? 'Payment succeeded. No retry action is required.'
                    : 'Payment is currently in-flight. Retry is disabled until a terminal failure is confirmed.'}
                </p>
              </div>
            )}

            {demoNotice && (
              <div className="mt-3 rounded-lg border border-primary-200 bg-primary-50 p-3 text-xs text-primary-800">
                {demoNotice}
              </div>
            )}
          </Card>
        </div>

        {/* Right: Gateway Attempt History */}
        <div className="xl:col-span-2">
          <Card>
            <SectionHeader
              title="Gateway Attempt History"
              description="Step-by-step simulated routing and gateway execution log"
            />

            <div className="space-y-6">
              {payment.attempts.map((attempt) => (
                <div
                  key={attempt.attemptNumber}
                  className="rounded-xl border border-surface-300 bg-surface-100/60 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-surface-200 pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-6 items-center rounded-md bg-primary-100 px-2 text-xs font-bold text-primary-700">
                        Attempt #{attempt.attemptNumber}
                      </span>
                      <span className="text-sm font-semibold text-navy-900">
                        {attempt.gateway}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-xs text-navy-500">
                        Response time:{' '}
                        <strong className="text-navy-800">
                          {attempt.responseTimeMs !== null
                            ? `${attempt.responseTimeMs} ms`
                            : 'Pending'}
                        </strong>
                      </span>
                      <StatusBadge status={attempt.status} />
                    </div>
                  </div>

                  {attempt.errorMessage && (
                    <div className="mt-3 rounded-lg border border-danger-100 bg-danger-50 px-3 py-2 text-xs text-danger-700">
                      <span className="font-semibold">Error: </span>
                      {attempt.errorMessage}
                    </div>
                  )}

                  <ol className="relative mt-4 space-y-3 pl-1">
                    {attempt.steps.map((step, stepIdx) => {
                      const isLastStep = stepIdx === attempt.steps.length - 1
                      return (
                        <li key={step} className="relative flex items-start gap-3">
                          {!isLastStep && (
                            <span
                              className="absolute top-4 left-[7px] h-full w-px bg-surface-300"
                              aria-hidden="true"
                            />
                          )}
                          <span className="relative z-10 mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full border-2 border-primary-500 bg-surface-50" />
                          <span className="text-xs leading-relaxed text-navy-700">
                            {step}
                          </span>
                        </li>
                      )
                    })}
                  </ol>

                  <p className="mt-3 text-right text-[11px] text-navy-400">
                    Logged at {attempt.timestamp}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
