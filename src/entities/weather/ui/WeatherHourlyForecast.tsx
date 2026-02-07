import { useMemo } from 'react'
import { Card } from '@/shared/ui/Card'

import { generateCurvePath } from '../lib/generateCurvePath'
import type { HourlyForecast } from '../model/types'

interface HourlyForecastProps {
  hourlyForecast: HourlyForecast[]
}

const ITEM_WIDTH = 88
const CHART_HEIGHT = 40

export const WeatherHourlyForecast = ({ hourlyForecast }: HourlyForecastProps) => {
  const svgWidth = ITEM_WIDTH * hourlyForecast.length

  const { curvePath, points } = useMemo(() => {
    const temps = hourlyForecast.map((d) => d.temp)
    return generateCurvePath(temps, CHART_HEIGHT, ITEM_WIDTH)
  }, [hourlyForecast])

  return (
    <Card className="flex flex-col">
      <div className="mb-6">
        <h3 className="text-base font-bold text-slate-800">24시간 일기예보</h3>
        {/* <p className="mt-1 text-xs text-slate-400">
          밤새 맑은 하늘이 유지되며 기온이 점차 떨어집니다.
        </p> */}
      </div>

      <div className="scrollbar-hide relative w-full overflow-x-auto">
        <div className="flex gap-8 pb-2">
          {hourlyForecast.map((item, idx) => (
            <div key={idx} className="flex min-w-14 flex-col items-center">
              <span className="mb-2 text-xs font-medium text-slate-400">{item.time}</span>
              <span className="mb-2 text-2xl">{item.weatherIcon}</span>
              <span className="text-base font-bold text-slate-800">{item.temp}°</span>

              {/* 차트가 그려질 전역 공간 확보 (여백) */}
              <div className="h-10 w-full" />

              <div className="flex items-center gap-1 text-[10px] font-bold text-blue-400">
                💧 {item.precipitation}%
              </div>
            </div>
          ))}
        </div>

        <svg
          className="pointer-events-none absolute top-22.5 left-0 overflow-visible"
          width={svgWidth}
          height={CHART_HEIGHT}>
          <path d={curvePath} fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" />
          {points.map((pt, i) => (
            <circle
              key={i}
              cx={pt.x}
              cy={pt.y}
              r="3"
              fill="white"
              stroke="#6366f1"
              strokeWidth="2"
            />
          ))}
        </svg>
      </div>

      {/* <button className="mt-8 flex w-full items-center justify-end text-xs font-bold text-slate-300 hover:text-indigo-500">
        상세 정보 더보기 〉
      </button> */}
    </Card>
  )
}
