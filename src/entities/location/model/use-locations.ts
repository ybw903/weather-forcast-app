import { useQuery } from '@tanstack/react-query'
import { fetchLocations } from '../api/fetch-locations'
import type { DividedLocations, LocationEntity } from './types'

export const useLocations = () => {
  return useQuery({
    queryKey: ['locations'],
    queryFn: fetchLocations,
    select: (rawData) => {
      return rawData.reduce<DividedLocations>(
        (acc, [id, lat, lon]) => {
          const [sido, sigungu = '', dong = '', ri = ''] = id.split('-')
          const entity: LocationEntity = { id, lat, lon, sido, sigungu, dong, ri }

          // 리 역시 동에 포함
          if (dong) acc.dongs.push(entity)
          else if (sigungu) acc.sigungus.push(entity)
          else acc.sidos.push(entity)

          return acc
        },
        { dongs: [], sigungus: [], sidos: [] }
      )
    },
    staleTime: Infinity, // 위치 데이터는 변하지 않으므로 무한정 캐싱
    gcTime: Infinity
  })
}
