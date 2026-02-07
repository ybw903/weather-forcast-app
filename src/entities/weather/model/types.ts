export interface WeatherEntity {
  currentTemp: number
  maxTemp: number
  minTemp: number
  weatherIcon: string
  hourlyForecast: HourlyForecast[]
}

export interface HourlyForecast {
  time: string
  temp: number
  weatherIcon: string
  precipitation: number
}

export interface OpenMeteoResponse {
  latitude: number
  longitude: number
  generationtime_ms: number
  utc_offset_seconds: number
  timezone: string
  timezone_abbreviation: string
  elevation: number

  // 현재 날씨 데이터
  current_units: {
    time: string
    interval: string
    temperature_2m: string
    weather_code: string
    is_day: string
  }
  current: {
    time: string
    interval: number
    temperature_2m: number // 현재 기온
    weather_code: number // 날씨 상태 코드 (WMO)
    is_day: number
  }

  // 시간대별 데이터
  hourly_units: {
    time: string
    temperature_2m: string
    weather_code: string
    precipitation: string
    is_day: string
  }
  hourly: {
    time: string[] // ISO8601 시간 배열
    temperature_2m: number[] // 기온 배열
    weather_code: number[] // 날씨 상태 코드 (WMO)
    precipitation: number[] // 강수량 배열
    is_day: number[]
  }

  // 일별 데이터 (최고/최저 기온)
  daily_units: {
    time: string
    temperature_2m_max: string
    temperature_2m_min: string
  }
  daily: {
    time: string[]
    temperature_2m_max: number[]
    temperature_2m_min: number[]
  }
}
