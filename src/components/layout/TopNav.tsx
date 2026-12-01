import { useLocation } from 'react-router-dom'
import { Menu, Search, Bell, ChevronRight } from 'lucide-react'

interface TopNavProps {
  onMenuClick: () => void
}

const pageTitles: Record<string, string> = {
  '/': 'Overview',
  '/payments': 'Payments',
  '/transactions': 'Transactions',
  '/gateways': 'Gateway Management',
  '/routing-rules': 'Routing Rules',
  '/analytics': 'Analytics',
  '/merchants': 'Merchants',
  '/settings': 'Settings',
}

export default function TopNav({ onMenuClick }: TopNavProps) {
  const location = useLocation()
  const currentPage = location.pathname.startsWith('/payments/')
    ? 'Payment Details'
    : pageTitles[location.pathname] || 'Overview'

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-surface-300 bg-surface-50/90 px-4 backdrop-blur-md sm:px-6">
      {/* Left: mobile menu toggle + page title & breadcrumb */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-navy-400 transition-colors hover:bg-surface-200 hover:text-navy-700 md:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex flex-col">
          <div className="flex items-center gap-1.5 text-xs text-navy-400">
            <span>PayRoute</span>
            <ChevronRight className="h-3 w-3 text-navy-300" />
            <span className="font-medium text-navy-600">{currentPage}</span>
          </div>
          <h2 className="text-base font-semibold leading-tight text-navy-900">
            {currentPage}
          </h2>
        </div>
      </div>

      {/* Right: search field, notification icon, user profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-300" />
          <input
            type="text"
            placeholder="Search transactions, merchants..."
            aria-label="Search"
            className="h-9 w-60 rounded-lg border border-surface-300 bg-surface-100 pl-9 pr-4 text-sm text-navy-700 placeholder-navy-300 outline-none transition-colors focus:border-primary-400 focus:bg-surface-50 focus:ring-2 focus:ring-primary-100 lg:w-72"
          />
        </div>

        {/* Mobile search button */}
        <button
          className="rounded-lg p-2 text-navy-400 transition-colors hover:bg-surface-200 hover:text-navy-700 md:hidden"
          aria-label="Search"
        >
          <Search className="h-5 w-5" />
        </button>

        {/* Notifications */}
        <button
          className="relative rounded-lg p-2 text-navy-400 transition-colors hover:bg-surface-200 hover:text-navy-700"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-danger-500 ring-2 ring-surface-50" />
        </button>

        {/* User profile */}
        <button className="ml-1 flex items-center gap-2.5 rounded-lg p-1.5 transition-colors hover:bg-surface-200">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-xs font-semibold text-primary-700">
            PR
          </div>
          <div className="hidden text-left sm:block">
            <p className="text-sm font-medium leading-none text-navy-800">Admin</p>
            <p className="mt-0.5 text-xs text-navy-400">admin@payroute.io</p>
          </div>
        </button>
      </div>
    </header>
  )
}
