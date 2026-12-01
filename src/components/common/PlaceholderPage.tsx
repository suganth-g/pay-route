import { Construction } from 'lucide-react'
import Card from '../ui/Card'
import PageHeader from './PageHeader'

interface PlaceholderPageProps {
  title: string
  description: string
}

export default function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <div>
      <PageHeader title={title} description={description} />

      <Card className="flex flex-col items-center justify-center py-20">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50">
          <Construction className="h-7 w-7 text-primary-600" />
        </div>
        <h2 className="text-lg font-semibold text-navy-800">{title} Module</h2>
        <p className="mt-1 max-w-md text-center text-sm text-navy-400">
          This placeholder view for {title} is part of the Phase 1 UI foundation and will be
          connected to live orchestration workflows in upcoming phases.
        </p>
      </Card>
    </div>
  )
}
