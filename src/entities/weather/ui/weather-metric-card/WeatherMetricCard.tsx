import type { ReactNode } from 'react'

import { Card } from '@/shared/ui'

interface WeatherMetricCardProps {
  label: string
  value: string | number
  icon: string | ReactNode
  description?: string
}

export const WeatherMetricCard = ({ label, value, icon, description }: WeatherMetricCardProps) => {
  return (
    <Card size="sm" className="flex h-full flex-col justify-between p-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-bold text-slate-400">{label}</span>
        <span className="text-xl" role="img" aria-label={label}>
          {icon}
        </span>
      </div>

      <div className="flex items-baseline gap-1">
        <span className="text-xl font-extrabold text-slate-800">{value}</span>
      </div>

      {description && (
        <p className="mt-2 text-[10px] leading-tight text-slate-500">{description}</p>
      )}
    </Card>
  )
}
