import { Card, Skeleton } from '@/shared/ui'
import type { ReactNode } from 'react'

interface WeatherMetricCardSkeletonProps {
  label: string
  icon: string | ReactNode
  hasDescription?: boolean
}

export const WeatherMetricCardSkeleton = ({
  label,
  icon,
  hasDescription = false
}: WeatherMetricCardSkeletonProps) => {
  return (
    <Card size="sm" className="flex h-full flex-col justify-between p-4">
      <div className="mb-2 flex items-center justify-between opacity-60">
        <span className="text-xs font-bold text-slate-400">{label}</span>
        <span className="text-xl">{icon}</span>
      </div>

      <div className="flex items-baseline">
        <Skeleton className="h-7 w-16" />
      </div>

      {hasDescription && (
        <div className="mt-2">
          <Skeleton className="h-3 w-24" />
        </div>
      )}
    </Card>
  )
}
