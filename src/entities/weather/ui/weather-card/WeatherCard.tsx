import { Card } from '@/shared/ui/Card'

import type { WeatherEntity } from '../../model/types'
import { WeatherInfo } from '../weather-info/WeatherInfo'

interface WeatherCardProps {
  weather: WeatherEntity
  title: React.ReactNode
  action?: React.ReactNode
}

export const WeatherCard = ({ weather, title, action }: WeatherCardProps) => {
  return (
    <Card className="relative flex h-full flex-col justify-between">
      {action && <div className="absolute top-6 right-6">{action}</div>}

      <div>{title}</div>

      <WeatherInfo weather={weather} />
    </Card>
  )
}
