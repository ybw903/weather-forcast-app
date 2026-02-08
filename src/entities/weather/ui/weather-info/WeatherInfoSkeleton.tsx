import clsx from 'clsx'
import { Skeleton } from '@/shared/ui'

import { WEATHER_INFO_SIZE } from './config'

export const WeatherInfoSkeleton = ({ size = 'md' }: { size?: 'sm' | 'md' }) => {
  const config = WEATHER_INFO_SIZE[size]

  return (
    <div className="flex flex-col">
      <div className={clsx('flex items-center justify-between', config.container)}>
        <Skeleton className={config.skeleton.temp} />
        <Skeleton className={clsx(config.skeleton.icon)} />
      </div>
      <div className={clsx('flex', config.rangeGap)}>
        <Skeleton className={config.skeleton.range} />
      </div>
    </div>
  )
}
