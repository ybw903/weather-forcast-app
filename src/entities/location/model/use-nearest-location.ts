import { useMemo } from 'react'
import { useLocations } from './use-locations'
import { findNearestLocation } from '../lib/location-utils'

export const useNearestLocation = (lat?: number, lon?: number) => {
  const { data: locations } = useLocations()

  const nearest = useMemo(() => {
    if (!lat || !lon || !locations) return null
    return findNearestLocation(locations, lat, lon)
  }, [locations, lat, lon])

  return { nearest }
}
