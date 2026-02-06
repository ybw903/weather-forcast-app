import { getCurrentCoordinate } from '@/shared/lib'
import { useQuery } from '@tanstack/react-query'

export const useCurrentCoordinate = () => {
  return useQuery({
    queryKey: ['user-coordinate'],
    queryFn: getCurrentCoordinate,
    staleTime: Infinity
  })
}
