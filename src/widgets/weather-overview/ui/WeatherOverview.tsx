import { AlertCircle, RefreshCw } from 'lucide-react'

import { ToggleFavoriteButton } from '@/features/favorite-location'
import { getLocationName, useNearestLocation } from '@/entities/location'
import { useCurrentCoordinate } from '@/entities/coordinate'
import {
  WeatherCard,
  useWeather,
  WeatherHourlyForecast,
  WeatherHourlyForecastSkeleton,
  WeatherCardSkeleton
} from '@/entities/weather'
import { isGeolocationPositionError } from '@/shared/lib'

const FALLBACK_COORDS = {
  lat: 37.5636,
  lon: 126.98
}

export const WeatherOverview = () => {
  const { data: currentCoordinate, error: currentCoordinateError, refetch } = useCurrentCoordinate()

  const { nearest: currentLocation } = useNearestLocation(
    currentCoordinateError ? FALLBACK_COORDS.lat : currentCoordinate?.lat,
    currentCoordinateError ? FALLBACK_COORDS.lon : currentCoordinate?.lon
  )
  const { data: weather, isLoading: isWeatherLoading } = useWeather(
    currentLocation?.lat,
    currentLocation?.lon
  )

  const isPermissionDenied =
    isGeolocationPositionError(currentCoordinateError) &&
    currentCoordinateError.code === currentCoordinateError.PERMISSION_DENIED

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* WeatherCard 영역 */}
      <section className="lg:col-span-5">
        {!weather || !currentLocation || isWeatherLoading ? (
          <WeatherCardSkeleton />
        ) : (
          <WeatherCard
            title={
              <>
                <h3 className="pr-12 text-xl leading-tight font-bold text-slate-900">
                  {getLocationName(currentLocation)}
                </h3>
                {currentCoordinateError ? (
                  <div className="flex items-center gap-1.5 text-sm text-rose-500">
                    <AlertCircle size={14} />
                    <span>
                      {isPermissionDenied ? '위치 권한을 허용해주세요' : '위치 조회를 실패했습니다'}
                    </span>
                    {!isPermissionDenied && (
                      <button
                        onClick={() => refetch()}
                        className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 transition-colors hover:bg-indigo-100"
                        title="내 위치 다시 조회하기">
                        <RefreshCw size={12} />
                      </button>
                    )}
                  </div>
                ) : (
                  <span className="text-sm text-slate-400">현재 위치 날씨</span>
                )}
              </>
            }
            action={<ToggleFavoriteButton location={currentLocation} />}
            weather={weather}
          />
        )}
      </section>

      {/* WeatherHourlyForecast 영역 */}
      <section className="lg:col-span-7">
        {!weather || isWeatherLoading ? (
          <WeatherHourlyForecastSkeleton />
        ) : (
          <WeatherHourlyForecast hourlyForecast={weather.hourlyForecast} />
        )}
      </section>
    </div>
  )
}
