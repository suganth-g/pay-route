import { useMemo, useState } from 'react'
import { Eye, Search, Inbox } from 'lucide-react'
import type { GatewayId, PaymentStatus, TransactionRecord } from '../../types'
import { formatInrFromPaise } from '../../utils/currency'
import Card from '../ui/Card'
import SectionHeader from '../ui/SectionHeader'
import StatusBadge from '../ui/StatusBadge'

interface RecentTransactionsTableProps {
  transactions: TransactionRecord[]
  isLoading?: boolean
  onSelectTransaction: (txn: TransactionRecord) => void
}

const statusOptions: { value: 'all' | PaymentStatus; label: string }[] = [
  { value: 'all', label: 'All Statuses' },
  { value: 'success', label: 'Success' },
  { value: 'failed', label: 'Failed' },
  { value: 'pending', label: 'Pending' },
  { value: 'unknown', label: 'Unknown' },
]

const gatewayOptions: { value: 'all' | GatewayId; label: string }[] = [
  { value: 'all', label: 'All Gateways' },
  { value: 'Gateway A', label: 'Gateway A' },
  { value: 'Gateway B', label: 'Gateway B' },
  { value: 'Gateway C', label: 'Gateway C' },
]

export default function RecentTransactionsTable({
  transactions,
  isLoading = false,
  onSelectTransaction,
}: RecentTransactionsTableProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | PaymentStatus>('all')
  const [gatewayFilter, setGatewayFilter] = useState<'all' | GatewayId>('all')

  const filteredTransactions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return transactions.filter((txn) => {
      const matchesQuery =
        !query ||
        txn.paymentId.toLowerCase().includes(query) ||
        txn.merchantName.toLowerCase().includes(query) ||
        txn.orderId.toLowerCase().includes(query)
      const matchesStatus = statusFilter === 'all' || txn.status === statusFilter
      const matchesGateway = gatewayFilter === 'all' || txn.gateway === gatewayFilter
      return matchesQuery && matchesStatus && matchesGateway
    })
  }, [transactions, searchQuery, statusFilter, gatewayFilter])

  const resetFilters = () => {
    setSearchQuery('')
    setStatusFilter('all')
    setGatewayFilter('all')
  }

  return (
    <Card padding="sm" className="flex h-full flex-col">
      <div className="px-2 pt-1">
        <SectionHeader
          title="Recent Transactions"
          description="Illustrative transaction feed with search and gateway filters"
        />

        {/* Table filters */}
        <div className="mb-4 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-300" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Payment ID, merchant, order..."
              aria-label="Search transactions"
              className="h-9 w-full rounded-lg border border-surface-300 bg-surface-100 pl-9 pr-3 text-sm text-navy-800 placeholder-navy-300 outline-none focus:border-primary-400 focus:bg-surface-50 focus:ring-2 focus:ring-primary-100"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | PaymentStatus)}
              aria-label="Filter by payment status"
              className="h-9 rounded-lg border border-surface-300 bg-surface-100 px-3 text-xs font-medium text-navy-700 outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
            >
              {statusOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <select
              value={gatewayFilter}
              onChange={(e) => setGatewayFilter(e.target.value as 'all' | GatewayId)}
              aria-label="Filter by gateway"
              className="h-9 rounded-lg border border-surface-300 bg-surface-100 px-3 text-xs font-medium text-navy-700 outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
            >
              {gatewayOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-2 px-2 pb-2">
          {[1, 2, 3, 4, 5].map((row) => (
            <div key={row} className="h-11 animate-pulse rounded-lg bg-surface-200" />
          ))}
        </div>
      ) : filteredTransactions.length === 0 ? (
        <div className="mx-2 mb-2 flex flex-col items-center justify-center rounded-lg border border-dashed border-surface-300 py-12 text-center">
          <Inbox className="mb-2 h-8 w-8 text-navy-300" />
          <p className="text-sm font-medium text-navy-700">No matching transactions</p>
          <p className="mt-0.5 text-xs text-navy-400">
            Try adjusting your search query or filter selections.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-3 rounded-lg bg-primary-50 px-3 py-1.5 text-xs font-semibold text-primary-700 transition-colors hover:bg-primary-100"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-surface-300 text-xs font-semibold uppercase tracking-wider text-navy-400">
                <th className="px-4 py-3">Payment ID</th>
                <th className="px-4 py-3">Merchant</th>
                <th className="px-4 py-3">Order ID</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Gateway</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Created</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((txn) => (
                <tr
                  key={txn.paymentId}
                  className="border-b border-surface-200 transition-colors last:border-0 hover:bg-surface-100"
                >
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-navy-900">
                    {txn.paymentId}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-navy-700">
                    {txn.merchantName}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-navy-500">
                    {txn.orderId}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-navy-900">
                    {formatInrFromPaise(txn.amountPaise)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-navy-600">
                    {txn.gateway}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <StatusBadge status={txn.status} />
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-xs text-navy-400">
                    {txn.createdAt}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => onSelectTransaction(txn)}
                      className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium text-primary-600 transition-colors hover:bg-primary-50 hover:text-primary-700"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>View details</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  )
}
