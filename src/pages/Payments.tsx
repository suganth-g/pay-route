import { useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Inbox,
  RotateCcw,
  Search,
} from 'lucide-react'
import { managedPayments } from '../data/paymentsMockData'
import type {
  GatewayId,
  MetricCard,
  OrchestrationPaymentStatus,
} from '../types'
import { formatInrFromPaise } from '../utils/currency'
import PageHeader from '../components/common/PageHeader'
import Card from '../components/ui/Card'
import MetricCardComponent from '../components/ui/MetricCardComponent'
import StatusBadge from '../components/ui/StatusBadge'
import { cn } from '../utils/cn'

const PAGE_SIZE = 6

const statusFilterOptions: {
  value: 'ALL' | OrchestrationPaymentStatus
  label: string
}[] = [
  { value: 'ALL', label: 'All Statuses' },
  { value: 'CREATED', label: 'CREATED' },
  { value: 'PROCESSING', label: 'PROCESSING' },
  { value: 'SUCCESS', label: 'SUCCESS' },
  { value: 'FAILED', label: 'FAILED' },
  { value: 'UNKNOWN', label: 'UNKNOWN' },
]

const gatewayFilterOptions: { value: 'ALL' | GatewayId; label: string }[] = [
  { value: 'ALL', label: 'All Gateways' },
  { value: 'Gateway A', label: 'Gateway A' },
  { value: 'Gateway B', label: 'Gateway B' },
  { value: 'Gateway C', label: 'Gateway C' },
]

export default function Payments() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'ALL' | OrchestrationPaymentStatus>('ALL')
  const [gatewayFilter, setGatewayFilter] = useState<'ALL' | GatewayId>('ALL')
  const [dateFilter, setDateFilter] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const timerRef = useRef<number | null>(null)

  const triggerFilterRefresh = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
    }
    setIsLoading(true)
    timerRef.current = window.setTimeout(() => {
      setIsLoading(false)
    }, 140)
  }

  const summaryCards: MetricCard[] = useMemo(() => {
    const total = managedPayments.length
    const successful = managedPayments.filter((p) => p.status === 'SUCCESS').length
    const failed = managedPayments.filter((p) => p.status === 'FAILED').length
    const pending = managedPayments.filter(
      (p) => p.status === 'CREATED' || p.status === 'PROCESSING' || p.status === 'UNKNOWN'
    ).length

    return [
      {
        id: 'payments-total',
        title: 'Total Payments',
        value: total.toLocaleString('en-IN'),
        change: 'Mock feed',
        changeType: 'neutral',
        comparisonLabel: 'across Gateways A, B, C',
        icon: 'CreditCard',
      },
      {
        id: 'payments-success',
        title: 'Successful Payments',
        value: successful.toLocaleString('en-IN'),
        change: `${((successful / total) * 100).toFixed(0)}%`,
        changeType: 'positive',
        comparisonLabel: 'of total payments',
        icon: 'CheckCircle2',
      },
      {
        id: 'payments-failed',
        title: 'Failed Payments',
        value: failed.toLocaleString('en-IN'),
        change: `${((failed / total) * 100).toFixed(0)}%`,
        changeType: 'negative',
        comparisonLabel: 'confirmed failures',
        icon: 'XCircle',
      },
      {
        id: 'payments-pending',
        title: 'Pending Payments',
        value: pending.toLocaleString('en-IN'),
        change: 'In-flight / Unknown',
        changeType: 'neutral',
        comparisonLabel: 'CREATED, PROCESSING, UNKNOWN',
        icon: 'Clock',
      },
    ]
  }, [])

  const filteredPayments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return managedPayments.filter((payment) => {
      const matchesSearch =
        !query ||
        payment.paymentId.toLowerCase().includes(query) ||
        payment.merchantName.toLowerCase().includes(query) ||
        payment.orderId.toLowerCase().includes(query)

      const matchesStatus =
        statusFilter === 'ALL' || payment.status === statusFilter

      const matchesGateway =
        gatewayFilter === 'ALL' || payment.gateway === gatewayFilter

      const matchesDate = !dateFilter || payment.createdDate === dateFilter

      return matchesSearch && matchesStatus && matchesGateway && matchesDate
    })
  }, [searchQuery, statusFilter, gatewayFilter, dateFilter])

  const totalPages = Math.max(1, Math.ceil(filteredPayments.length / PAGE_SIZE))
  const safePage = Math.min(currentPage, totalPages)

  const paginatedPayments = useMemo(() => {
    const startIdx = (safePage - 1) * PAGE_SIZE
    return filteredPayments.slice(startIdx, startIdx + PAGE_SIZE)
  }, [filteredPayments, safePage])

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    statusFilter !== 'ALL' ||
    gatewayFilter !== 'ALL' ||
    dateFilter !== ''

  const handleClearFilters = () => {
    setSearchQuery('')
    setStatusFilter('ALL')
    setGatewayFilter('ALL')
    setDateFilter('')
    setCurrentPage(1)
    triggerFilterRefresh()
  }

  const startRecord =
    filteredPayments.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1
  const endRecord = Math.min(safePage * PAGE_SIZE, filteredPayments.length)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
        <PageHeader
          title="Payments"
          description="Inspect orchestrated INR payments, filter by lifecycle status or simulated gateway, and review attempt histories."
        />
        <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-primary-200 bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700">
          Illustrative Mock Data · INR
        </span>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => (
          <MetricCardComponent key={card.id} metric={card} />
        ))}
      </div>

      {/* Search, Filters & Table */}
      <Card padding="sm">
        {/* Filter Controls */}
        <div className="mb-4 flex flex-col gap-3 px-2 pt-2 lg:flex-row lg:items-center lg:justify-between">
          {/* Search */}
          <div className="relative flex-1 lg:max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-300" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setCurrentPage(1)
              }}
              placeholder="Search Payment ID, Merchant, or Order ID..."
              aria-label="Search payments"
              className="h-9 w-full rounded-lg border border-surface-300 bg-surface-100 pl-9 pr-3 text-sm text-navy-800 placeholder-navy-300 outline-none focus:border-primary-400 focus:bg-surface-50 focus:ring-2 focus:ring-primary-100"
            />
          </div>

          {/* Dropdowns & Date */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as 'ALL' | OrchestrationPaymentStatus)
                setCurrentPage(1)
                triggerFilterRefresh()
              }}
              aria-label="Filter by payment status"
              className="h-9 rounded-lg border border-surface-300 bg-surface-100 px-3 text-xs font-medium text-navy-700 outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
            >
              {statusFilterOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <select
              value={gatewayFilter}
              onChange={(e) => {
                setGatewayFilter(e.target.value as 'ALL' | GatewayId)
                setCurrentPage(1)
                triggerFilterRefresh()
              }}
              aria-label="Filter by gateway"
              className="h-9 rounded-lg border border-surface-300 bg-surface-100 px-3 text-xs font-medium text-navy-700 outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
            >
              {gatewayFilterOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <input
              type="date"
              value={dateFilter}
              onChange={(e) => {
                setDateFilter(e.target.value)
                setCurrentPage(1)
                triggerFilterRefresh()
              }}
              aria-label="Filter by created date"
              className="h-9 rounded-lg border border-surface-300 bg-surface-100 px-3 text-xs font-medium text-navy-700 outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
            />

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-surface-300 bg-surface-50 px-3 text-xs font-medium text-navy-600 transition-colors hover:bg-surface-200 hover:text-navy-900"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Clear filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Table Content */}
        {isLoading ? (
          <div className="space-y-2 px-2 pb-2">
            {[1, 2, 3, 4, 5, 6].map((row) => (
              <div key={row} className="h-12 animate-pulse rounded-lg bg-surface-200" />
            ))}
          </div>
        ) : paginatedPayments.length === 0 ? (
          <div className="mx-2 mb-2 flex flex-col items-center justify-center rounded-lg border border-dashed border-surface-300 py-14 text-center">
            <Inbox className="mb-2 h-9 w-9 text-navy-300" />
            <p className="text-sm font-semibold text-navy-700">No payments found</p>
            <p className="mt-1 max-w-sm text-xs text-navy-400">
              No simulated payments match your current search or filter criteria.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="mt-4 rounded-lg bg-primary-50 px-3.5 py-1.5 text-xs font-semibold text-primary-700 transition-colors hover:bg-primary-100"
              >
                Clear all filters
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-surface-300 text-xs font-semibold uppercase tracking-wider text-navy-400">
                  <th className="px-4 py-3">Payment ID</th>
                  <th className="px-4 py-3">Merchant Name</th>
                  <th className="px-4 py-3">Order ID</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Currency</th>
                  <th className="px-4 py-3">Gateway</th>
                  <th className="px-4 py-3">Payment Status</th>
                  <th className="px-4 py-3">Created At</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {paginatedPayments.map((payment) => (
                  <tr
                    key={payment.paymentId}
                    onClick={() => navigate(`/payments/${payment.paymentId}`)}
                    className="cursor-pointer border-b border-surface-200 transition-colors last:border-0 hover:bg-surface-100"
                  >
                    <td className="whitespace-nowrap px-4 py-3.5 font-semibold text-primary-700">
                      {payment.paymentId}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 font-medium text-navy-800">
                      {payment.merchantName}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-navy-500">
                      {payment.orderId}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 font-semibold text-navy-900">
                      {formatInrFromPaise(payment.amountPaise)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold text-navy-500">
                      {payment.currency}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-navy-700">
                      {payment.gateway}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <StatusBadge status={payment.status} />
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-xs text-navy-400">
                      {payment.createdAtDisplay}
                    </td>
                    <td
                      className="whitespace-nowrap px-4 py-3.5 text-right"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => navigate(`/payments/${payment.paymentId}`)}
                        className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium text-primary-600 transition-colors hover:bg-primary-50 hover:text-primary-700"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        <div className="mt-3 flex flex-col items-center justify-between gap-3 border-t border-surface-200 px-3 pt-3 sm:flex-row">
          <p className="text-xs text-navy-400">
            Showing <span className="font-semibold text-navy-700">{startRecord}</span> to{' '}
            <span className="font-semibold text-navy-700">{endRecord}</span> of{' '}
            <span className="font-semibold text-navy-700">{filteredPayments.length}</span>{' '}
            payments
          </p>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-surface-300 bg-surface-50 px-2.5 text-xs font-medium text-navy-600 transition-colors hover:bg-surface-200 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Prev</span>
            </button>

            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                className={cn(
                  'h-8 min-w-8 rounded-lg px-2.5 text-xs font-semibold transition-colors',
                  page === safePage
                    ? 'bg-primary-600 text-white'
                    : 'border border-surface-300 bg-surface-50 text-navy-600 hover:bg-surface-200'
                )}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-surface-300 bg-surface-50 px-2.5 text-xs font-medium text-navy-600 transition-colors hover:bg-surface-200 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>Next</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </Card>
    </div>
  )
}
