import { ToggleFavoriteButton } from '@/features/favorite-location'
import { useNearestLocation } from '@/entities/location'
import { useCurrentCoordinate } from '@/entities/coordinate'
import { WeatherCard, useWeather, WeatherHourlyForecast } from '@/entities/weather'

export const WeatherOverview = () => {
  const { data: currentCoordinate } = useCurrentCoordinate()
  const { nearest: currentLocation } = useNearestLocation(
    currentCoordinate?.lat,
    currentCoordinate?.lon
  )
  const { data: weather } = useWeather(currentLocation?.lat, currentLocation?.lon)

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* CurrentWeather 영역 */}
      <section className="lg:col-span-5">
        {currentLocation && weather && (
          <WeatherCard
            title={
              <>
                <h3 className="pr-12 text-xl leading-tight font-bold text-slate-900">
                  {[
                    currentLocation.sido,
                    currentLocation.sigungu,
                    currentLocation.dong,
                    currentLocation.ri
                  ].join(' ') || '위치 정보 확인 중...'}
                </h3>
                <p className="mt-1 text-sm text-slate-400">현재 위치 날씨</p>
              </>
            }
            action={<ToggleFavoriteButton location={currentLocation} />}
            weather={weather}
          />
        )}
      </section>

      {/* WeatherHourlyForecast 영역 */}
      <section className="lg:col-span-7">
        {weather && <WeatherHourlyForecast hourlyForecast={weather.hourlyForecast} />}
      </section>
    </div>
  )
}
