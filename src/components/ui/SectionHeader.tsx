import type { ReactNode } from 'react'

interface SectionHeaderProps {
  title: string
  description?: string
  action?: ReactNode
}

export default function SectionHeader({ title, description, action }: SectionHeaderProps) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <div>
        <h2 className="text-lg font-semibold text-navy-900">{title}</h2>
        {description && <p className="mt-0.5 text-sm text-navy-400">{description}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}
