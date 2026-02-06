import { useState, useMemo } from 'react'
import { useLocations, type LocationEntity } from '@/entities/location'

export const useSearchLocation = () => {
  const { data: dividedLocations } = useLocations()

  const [keyword, setKeyword] = useState('')

  const searchResults = useMemo(() => {
    if (!keyword.trim() || !dividedLocations) return []

    const cleanKeyword = keyword.trim()

    // 계층별로 검색 (동 -> 구 -> 시 순서로 사용자에게 노출)
    const filterFn = (loc: LocationEntity) => loc.id.includes(cleanKeyword)

    const dongs = dividedLocations.dongs.filter(filterFn).slice(0, 10)
    const sigungus = dividedLocations.sigungus.filter(filterFn).slice(0, 5)
    const sidos = dividedLocations.sidos.filter(filterFn).slice(0, 3)

    return [...dongs, ...sigungus, ...sidos]
  }, [keyword, dividedLocations])

  return {
    keyword,
    setKeyword,
    searchResults
  }
}
