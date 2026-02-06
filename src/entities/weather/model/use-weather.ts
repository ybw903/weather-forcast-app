import { useQuery } from '@tanstack/react-query'
import { fetchWeather } from '../api/fetch-weather'
import type { WeatherEntity } from './types'

export const useWeather = (lat?: number, lon?: number) => {
  return useQuery({
    queryKey: ['weather', lat, lon],
    queryFn: () => fetchWeather({ lat: lat!, lon: lon! }),
    //  API 응답 데이터를 UI에서 쓰기 좋게 정제 (Select)
    select: (data): WeatherEntity => {
      return {
        currentTemp: Math.round(data.current.temperature_2m),
        maxTemp: Math.round(data.daily.temperature_2m_max[0]),
        minTemp: Math.round(data.daily.temperature_2m_min[0]),
        weatherCode: data.current.weather_code,
        hourlyData: data.hourly.time.map((time, index) => ({
          time,
          temp: Math.round(data.hourly.temperature_2m[index]),
          weatherCode: data.hourly.weather_code[index]
        }))
      }
    },
    // 좌표가 없으면 쿼리를 실행하지 않음
    enabled: !!lat && !!lon,
    // 날씨 데이터는 5분 정도는 신선하다고 간주 (데이터 낭비 방지)
    staleTime: 5 * 60 * 1000
  })
}
