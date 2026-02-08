import type { WeatherEntity } from '../../model/types'
import { WEATHER_INFO_SIZE } from './config'

interface WeatherInfoProps {
  size?: 'sm' | 'md'
  weather: WeatherEntity
}

export const WeatherInfo = ({ size = 'md', weather }: WeatherInfoProps) => {
  const config = WEATHER_INFO_SIZE[size]
  const { currentTemp, maxTemp, minTemp, weatherIcon } = weather

  return (
    <>
      {/* 메인 온도 및 아이콘 */}
      <div className={`${config.container} flex items-center justify-between`}>
        <span className={`${config.tempText} font-black tracking-tighter text-slate-900`}>
          {currentTemp}°
        </span>
        <span className={config.iconText}>{weatherIcon}</span>
      </div>

      {/* 기온 범위 (최고/최저) */}
      <div className={`flex ${config.rangeGap} ${config.rangeText} font-extrabold`}>
        <span className="flex items-center text-rose-500">최고 {maxTemp}°</span>
        <span className="flex items-center text-sky-500">최저 {minTemp}°</span>
      </div>
    </>
  )
}
