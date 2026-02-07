import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'

import { useWeather } from '@/entities/weather'
import { getLocationName } from '@/entities/location'
import { Card } from '@/shared/ui/Card'

import type { FavoriteLocation } from '../model/types'
import { useFavoriteLocationStore } from '../model/use-favorite-location-store'

export const FavoriteLocationCard = ({
  favoriteLocation
}: {
  favoriteLocation: FavoriteLocation
}) => {
  const navigate = useNavigate()

  const { removeFavoriteLocation, updateFavoriteLocationAlias } = useFavoriteLocationStore()
  const { data: weather } = useWeather(favoriteLocation.lat, favoriteLocation.lon)

  const [isEditing, setIsEditing] = useState(false)
  const [editAlias, setEditAlias] = useState(favoriteLocation.alias)

  const handleUpdate = () => {
    updateFavoriteLocationAlias(favoriteLocation.id, editAlias)

    // 바로 링크 이동되는 경우를 막기 위한 지연
    setTimeout(() => {
      setIsEditing(false)
    }, 200)
  }

  const handleClickDelete = (event: React.MouseEvent) => {
    event.stopPropagation()
    removeFavoriteLocation(favoriteLocation.id)
  }

  const handleStartEditAlias = (event: React.MouseEvent) => {
    event.stopPropagation()
    setIsEditing(true)
  }

  const handleCardClick = () => {
    if (isEditing) return

    navigate({
      to: '/detail/$id',
      params: { id: favoriteLocation.id }
    })
  }

  const locationName = getLocationName(favoriteLocation)
  const lastDistrictUnitName = favoriteLocation.id.split('-').pop()

  const hasAlias = Boolean(favoriteLocation.alias)
  const displayAlias = editAlias || lastDistrictUnitName

  return (
    <Card className="relative w-full max-w-60 min-w-50 shrink-0 p-5" onClick={handleCardClick}>
      {/* 삭제 버튼 */}
      <button
        onClick={handleClickDelete}
        className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-sm text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-500">
        ✕
      </button>

      {/* 별칭 영역 */}
      <div className="mb-1.5 min-h-6.5 pr-6">
        {isEditing ? (
          <input
            autoFocus
            value={editAlias}
            onChange={(event) => setEditAlias(event.target.value)}
            onBlur={handleUpdate}
            onKeyDown={(event) => event.key === 'Enter' && handleUpdate()}
            className="w-full border-b-2 border-indigo-400 text-base font-bold outline-none"
            placeholder="별칭 입력..."
          />
        ) : (
          <h4
            onClick={handleStartEditAlias}
            className="group flex cursor-pointer items-center gap-1 text-[16px] font-bold text-slate-800 transition-colors hover:text-indigo-600">
            <span className="truncate" title={displayAlias}>
              {displayAlias}
            </span>
            {/* 별칭이 없을 때만 나타나는 작은 힌트 */}
            {!hasAlias && <span className="ml-1 text-[10px] opacity-60">(별칭 설정)</span>}
            <span className="text-xs opacity-70 group-hover:opacity-100">✏️</span>
          </h4>
        )}
      </div>

      {/* 행정주소 */}
      <div className="mb-3">
        <p className="text-xs text-slate-500" title={locationName}>
          {locationName}
        </p>
      </div>

      {/* 날씨 정보 */}
      <div className="flex items-center justify-between">
        <span className="text-4xl font-black tracking-tighter text-slate-900">
          {weather?.currentTemp ?? '--'}°
        </span>
        <span className="text-3xl">{weather?.weatherIcon}</span>
      </div>

      {/* 당일 최저/최고 기온 */}
      <div className="mt-3 flex gap-3 text-[13px] font-extrabold">
        <span className="flex items-center text-rose-500">
          <span className="mr-0.5 text-[10px] opacity-70">최고 </span>
          {weather?.maxTemp ?? '--'}°
        </span>
        <span className="flex items-center text-sky-500">
          <span className="mr-0.5 text-[10px] opacity-70">최저 </span>
          {weather?.minTemp ?? '--'}°
        </span>
      </div>
    </Card>
  )
}
