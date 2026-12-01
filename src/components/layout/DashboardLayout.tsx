import type { ReactNode } from 'react'
import Sidebar from './Sidebar'
import TopNav from './TopNav'
import { useSidebar } from '../../hooks/useSidebar'
import { cn } from '../../utils/cn'

interface DashboardLayoutProps {
  children: ReactNode
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const { isOpen, isCollapsed, toggle, close, toggleCollapse } = useSidebar()

  return (
    <div className="flex h-screen overflow-hidden bg-surface-100">
      <Sidebar
        isOpen={isOpen}
        isCollapsed={isCollapsed}
        onClose={close}
        onToggleCollapse={toggleCollapse}
      />

      {/* Main content area */}
      <div
        className={cn(
          'flex flex-1 flex-col overflow-hidden transition-all duration-300',
          'md:ml-[72px]',
          isCollapsed ? 'lg:ml-[72px]' : 'lg:ml-64'
        )}
      >
        <TopNav onMenuClick={toggle} />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  )
}
