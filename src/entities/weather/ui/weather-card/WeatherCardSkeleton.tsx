import { Card, Skeleton } from '@/shared/ui'
import { WeatherInfoSkeleton } from '../weather-info/WeatherInfoSkeleton'

export const WeatherCardSkeleton = () => {
  return (
    <Card className="relative flex h-full flex-col justify-between">
      <div>
        <Skeleton className="h-6.25 w-62" />
        <Skeleton className="mt-1 h-4 w-20" />
      </div>

      <WeatherInfoSkeleton />
    </Card>
  )
}
