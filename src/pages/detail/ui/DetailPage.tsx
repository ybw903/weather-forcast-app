import { useParams, useRouter } from '@tanstack/react-router'

import { ToggleFavoriteButton } from '@/features/favorite-location'
import { useLocationById } from '@/entities/location'
import {
  WeatherCard,
  useWeather,
  WeatherHourlyForecast,
  WeatherMetricCard
} from '@/entities/weather'

export const DetailPage = () => {
  const router = useRouter()
  const { id } = useParams({ from: '/detail/$id/' })

  const { location } = useLocationById(id)
  const { data: weather } = useWeather(location?.lat, location?.lon)

  const handleGoBack = () => {
    router.history.go(-1)
  }

  return (
    <main className="min-h-screen bg-slate-50 pb-10 font-sans antialiased">
      <div className="mx-auto max-w-screen-md px-5 lg:max-w-screen-lg">
        <header className="mb-6 flex items-center justify-between pt-6 sm:pt-10">
          <div className="flex items-center gap-4">
            <button
              onClick={handleGoBack}
              className="rounded-full p-2 transition-colors hover:bg-slate-100">
              〈
            </button>
            <h1 className="text-xl font-bold text-slate-800">지역 상세 날씨</h1>
          </div>
          {location && <ToggleFavoriteButton location={location} />}
        </header>

        <section className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-10">
          {/* 현재 날씨 */}
          <div className="lg:col-span-6">
            {weather && location && (
              <WeatherCard
                weather={weather}
                title={
                  <h3 className="pr-12 text-xl leading-tight font-bold text-slate-900">
                    {[location.sido, location.sigungu, location.dong, location.ri].join(' ') ||
                      '위치 정보 확인 중...'}
                  </h3>
                }
              />
            )}
          </div>

          {/* 상세 지표 그리드  */}
          <div className="grid grid-cols-2 grid-rows-2 gap-4 lg:col-span-4">
            {weather && (
              <>
                <WeatherMetricCard label="습도" value={`${weather.humidity}%`} icon="💧" />
                <WeatherMetricCard
                  label="자외선"
                  value={weather.uvIndex}
                  icon="☀️"
                  description={weather.uvDescription}
                />
                <WeatherMetricCard label="풍속" value={`${weather.windSpeed}m/s`} icon="💨" />
                <WeatherMetricCard label="체감온도" value={`${weather.feelsLike}°`} icon="🌡️" />
              </>
            )}
          </div>
        </section>

        <section className="w-full overflow-hidden pb-5">
          {weather && <WeatherHourlyForecast hourlyForecast={weather.hourlyForecast} />}
        </section>
      </div>
    </main>
  )
}
