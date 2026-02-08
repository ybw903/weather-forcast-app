import { useMemo } from 'react'
import { useLocations } from './use-locations'
import { findLocationById } from '../lib/location-utils'

export const useLocationById = (id: string | undefined) => {
  const { data: locations, isLoading } = useLocations()

  const targetLocation = useMemo(() => {
    if (!locations || !id) return null
    return findLocationById(id, locations)
  }, [id, locations])

  return {
    location: targetLocation,
    isNotFound: !isLoading && targetLocation === null
  }
}
