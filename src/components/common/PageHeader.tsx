interface PageHeaderProps {
  title: string
  description: string
}

export default function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold tracking-tight text-navy-900">{title}</h1>
      <p className="mt-1 text-sm text-navy-500">{description}</p>
    </div>
  )
}
