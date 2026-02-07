import type { DividedLocations, LocationEntity } from '../model/types'

export const findNearestLocation = (
  dividedLocations: DividedLocations,
  lat: number,
  lon: number
): LocationEntity | null => {
  const { dongs, sigungus, sidos } = dividedLocations

  // 💡 공통 거리 계산 및 최소 거리 추출 함수
  const getNearestFromPool = (pool: LocationEntity[]) => {
    if (pool.length === 0) return null

    return pool.reduce((prev, curr) => {
      const prevDist = Math.hypot(prev.lat - lat, prev.lon - lon)
      const currDist = Math.hypot(curr.lat - lat, curr.lon - lon)
      // 더 가까운 좌표의 엔티티를 반환
      return currDist < prevDist ? curr : prev
    })
  }

  // 1순위: 동 단위에서 탐색 (가장 정확)
  const nearestDong = getNearestFromPool(dongs)
  if (nearestDong) return nearestDong

  // 2순위: 시군구 단위에서 탐색 (동 데이터가 없을 경우)
  const nearestSigungu = getNearestFromPool(sigungus)
  if (nearestSigungu) return nearestSigungu

  // 3순위: 시도 단위에서 탐색
  return getNearestFromPool(sidos)
}

export const findLocationById = (
  id: string,
  locations: DividedLocations
): LocationEntity | null => {
  return (
    locations.dongs.find((loc) => loc.id === id) ||
    locations.sigungus.find((loc) => loc.id === id) ||
    locations.sidos.find((loc) => loc.id === id) ||
    null
  )
}

export const getLocationName = (location: LocationEntity) => {
  return [location.sido, location.sigungu, location.dong, location.ri].join(' ')
}
