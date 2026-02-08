import { Link, useParams, useRouter } from '@tanstack/react-router'

import { ToggleFavoriteButton } from '@/features/favorite-location'
import { getLocationName, useLocationById } from '@/entities/location'
import {
  WeatherCard,
  useWeather,
  WeatherHourlyForecast,
  WeatherMetricCard,
  WeatherCardSkeleton,
  WeatherHourlyForecastSkeleton,
  WeatherMetricCardSkeleton
} from '@/entities/weather'
import { Card } from '@/shared/ui'

export const DetailPage = () => {
  const router = useRouter()
  const { id } = useParams({ from: '/detail/$id/' })

  const { location, isNotFound } = useLocationById(id)
  const { data: weather, isLoading: isWeatherLoading } = useWeather(location?.lat, location?.lon)

  const handleGoBack = () => {
    router.history.go(-1)
  }

  const weatherMetrics = [
    { label: '습도', value: `${weather?.humidity}%`, icon: '💧' },
    {
      label: '자외선',
      value: weather?.uvIndex || 0,
      icon: '☀️',
      description: weather?.uvDescription
    },
    { label: '풍속', value: `${weather?.windSpeed}m/s`, icon: '💨' },
    { label: '체감온도', value: `${weather?.feelsLike}°`, icon: '🌡️' }
  ]

  return (
    <>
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

      {isNotFound ? (
        <Card className={'flex min-h-74 flex-col items-center justify-center gap-8'}>
          <p className={'text-lg font-bold text-slate-400'}>
            해당 장소의 정보가 제공되지 않습니다.
          </p>

          <Link to={'/'} className="rounded-xl border border-slate-200 p-4 text-sm font-semibold">
            홈으로 돌아가기
          </Link>
        </Card>
      ) : (
        <>
          <section className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-10">
            {/* 현재 날씨 */}
            <div className="lg:col-span-6">
              {!location || !weather || isWeatherLoading ? (
                <WeatherCardSkeleton />
              ) : (
                <WeatherCard
                  weather={weather}
                  title={
                    <h3 className="pr-12 text-xl leading-tight font-bold text-slate-900">
                      {getLocationName(location)}
                    </h3>
                  }
                />
              )}
            </div>

            {/* 상세 지표 그리드  */}
            <div className="grid grid-cols-2 grid-rows-2 gap-4 lg:col-span-4">
              <>
                {weatherMetrics.map((metric) =>
                  isWeatherLoading ? (
                    <WeatherMetricCardSkeleton
                      key={metric.label}
                      hasDescription={!!metric.description}
                      {...metric}
                    />
                  ) : (
                    <WeatherMetricCard key={metric.label} {...metric} />
                  )
                )}
              </>
            </div>
          </section>

          {/* WeatherHourlyForecast 영역 */}
          <section className="w-full overflow-hidden pb-5">
            {!weather || isWeatherLoading ? (
              <WeatherHourlyForecastSkeleton cols={12} />
            ) : (
              <WeatherHourlyForecast hourlyForecast={weather.hourlyForecast} />
            )}
          </section>
        </>
      )}
    </>
  )
}
