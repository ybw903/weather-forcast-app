import type { OpenMeteoResponse } from '../model/types'

const BASE_URL = 'https://api.open-meteo.com/v1/forecast'

export interface FetchWeatherParams {
  lat: number
  lon: number
}

export const fetchWeather = async ({
  lat,
  lon
}: FetchWeatherParams): Promise<OpenMeteoResponse> => {
  // 현재 날씨(current), 시간대별 기온(hourly), 일별 최고/최저(daily)를 한 번에 요청합니다.
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current: 'temperature_2m,weather_code,is_day', // 현재 기온, 날씨 상태, 낮여부
    hourly: 'temperature_2m,weather_code,precipitation,is_day', // 시간대별 기온, 날씨상태, 강수량, 낮여부
    daily: 'temperature_2m_max,temperature_2m_min', // 최고/최저 기온
    timezone: 'auto', // 현지 시간 자동 맞춤
    forecast_days: '1' // 오늘 데이터만
  })

  const response = await fetch(`${BASE_URL}?${params.toString()}`)

  if (!response.ok) {
    throw new Error('날씨 정보를 가져오는 데 실패했습니다.')
  }

  return response.json()
}
