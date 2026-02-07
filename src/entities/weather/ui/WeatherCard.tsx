import { Card } from '@/shared/ui/Card'
import type { WeatherEntity } from '../model/types'

interface WeatherCardProps {
  weather: WeatherEntity
  title: React.ReactNode
  action?: React.ReactNode
}

export const WeatherCard = ({ weather, title, action }: WeatherCardProps) => {
  return (
    <Card className="relative flex h-full flex-col justify-between">
      {action && <div className="absolute top-6 right-6">{action}</div>}

      <div>{title}</div>

      <div className="my-10 flex items-center justify-between">
        <span className="text-7xl font-black tracking-tighter text-slate-900">
          {weather?.currentTemp ?? 0}°
        </span>
        <span className="text-6xl drop-shadow-lg filter">{weather.weatherIcon}</span>
      </div>

      <div className="flex gap-4 text-sm font-bold">
        <span className="text-rose-400">최고 {weather.maxTemp}°</span>
        <span className="text-sky-400">최저 {weather.minTemp}°</span>
      </div>
    </Card>
  )
}
