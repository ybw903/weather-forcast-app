import { Card, Skeleton } from '@/shared/ui'

interface WeatherHourlyForecastSkeletonProps {
  cols?: number
}

export const WeatherHourlyForecastSkeleton = ({ cols = 7 }: WeatherHourlyForecastSkeletonProps) => {
  return (
    <Card className="flex flex-col">
      <div className="mb-6">
        <h3 className="text-base font-bold text-slate-800">24시간 일기예보</h3>
      </div>

      <div className="scrollbar-hide relative w-full overflow-x-auto">
        <div className="flex gap-8 pb-2">
          {Array.from({ length: cols }, (_, i) => i).map((_item, idx) => (
            <div key={idx} className="flex min-w-14 flex-col items-center">
              <Skeleton className="mb-2 h-4 w-12" />
              <Skeleton className="mb-2 h-8 w-6 rounded-full" />
              <Skeleton className="h-6 w-8" />

              {/* 차트가 그려질 전역 공간 확보 (여백) */}
              <div className="h-10 w-full" />

              <Skeleton className="mt-4 h-2 w-8"></Skeleton>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
