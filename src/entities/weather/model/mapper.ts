import type { OpenMeteoResponse, WeatherEntity } from './types'

export const mapToWeatherEntity = (data: OpenMeteoResponse): WeatherEntity => {
  // 현재 자외선 지수 처리
  const now = new Date()
  now.setMinutes(0, 0, 0)
  const currentHourISO = now.toISOString().substring(0, 16)
  const currentIndex = Math.max(
    data.hourly.time.findIndex((t: string) => t.startsWith(currentHourISO)),
    0
  )
  const currentUvIndex = data.hourly.uv_index[currentIndex]

  return {
    currentTemp: Math.round(data.current.temperature_2m),
    maxTemp: Math.round(data.daily.temperature_2m_max[0]),
    minTemp: Math.round(data.daily.temperature_2m_min[0]),
    weatherIcon: getWeatherEmoji(data.current.weather_code, !!data.current.is_day),
    humidity: Math.round(data.current.relative_humidity_2m),
    windSpeed: Math.round(data.current.wind_speed_10m),
    feelsLike: Math.round(data.current.apparent_temperature),
    uvIndex: Math.round(currentUvIndex),
    uvDescription: getUVDescription(currentUvIndex),
    hourlyForecast: data.hourly.time.map((time, index) => {
      const hour = new Date(time).getHours()
      return {
        time: `${hour >= 12 ? '오후' : '오전'} ${hour > 12 ? hour - 12 : hour || 12}시`,
        temp: Math.round(data.hourly.temperature_2m[index]),
        weatherIcon: getWeatherEmoji(data.hourly.weather_code[index], !!data.hourly.is_day[index]),
        precipitation: Math.floor(data.hourly.precipitation[index] * 100)
      }
    })
  }
}

export const getWeatherEmoji = (code: number, isDay: boolean) => {
  if (code === 0) return isDay ? '☀️' : '🌙'
  if (code >= 1 && code <= 3) return isDay ? '🌤️' : '☁️'

  // 비, 눈 등은 낮밤 상관없이 공통 이모지 사용 (필요시 확장 가능)
  return getSchemaByWeatherCode(code).emoji
}

/**
 * WMO Weather Code를 이모지와 설명으로 변환합니다.
 * @see https://open-meteo.com/en/docs
 */
export const getSchemaByWeatherCode = (code: number) => {
  switch (code) {
    case 0:
      return { emoji: '☀️', description: '맑음' }
    case 1:
    case 2:
    case 3:
      return { emoji: '🌤️', description: '대체로 맑음' }
    case 45:
    case 48:
      return { emoji: '🌫️', description: '안개' }
    case 51:
    case 53:
    case 55:
      return { emoji: '🌦️', description: '이슬비' }
    case 61:
    case 63:
    case 65:
      return { emoji: '🌧️', description: '비' }
    case 71:
    case 73:
    case 75:
      return { emoji: '❄️', description: '눈' }
    case 77:
      return { emoji: '🌨️', description: '싸락눈' }
    case 80:
    case 81:
    case 82:
      return { emoji: '🌦️', description: '소나기' }
    case 85:
    case 86:
      return { emoji: '☃️', description: '소나기 눈' }
    case 95:
    case 96:
    case 99:
      return { emoji: '⚡', description: '뇌우' }
    default:
      return { emoji: '🌡️', description: '정보 없음' }
  }
}

const getUVDescription = (uvIndex: number): string => {
  if (uvIndex >= 11) return '위험! 외출을 피하세요.'
  if (uvIndex >= 8) return '매우 높음. 그늘에 머무르세요.'
  if (uvIndex >= 6) return '높음. 모자와 선글라스 필수!'
  if (uvIndex >= 3) return '보통. 자외선 차단제를 바르세요.'
  return '낮음. 야외 활동에 적당해요.'
}
