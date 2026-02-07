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
      {/* 즐겨찾기 버튼 (우상단 배치) */}
      {/* <button
        onClick={handleToggleFavorite}
        className="absolute top-6 right-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 text-2xl transition-all hover:bg-slate-100 active:scale-90">
        {currentLocation && isFavoriteLocation(currentLocation.id) ? '⭐' : '☆'}
      </button> */}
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
