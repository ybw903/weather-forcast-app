import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { LocationEntity } from '@/entities/location'
import { type FavoriteLocation } from './types'

interface FavoriteLocationState {
  favoriteLocations: FavoriteLocation[]
  addFavoriteLocation: (location: LocationEntity) => void
  removeFavoriteLocation: (locationId: string) => void
  toggleFavoriteLocation: (location: FavoriteLocation) => void
  isFavoriteLocation: (locationId: string) => boolean
  isFullFavoriteLocations: () => boolean
  updateFavoriteLocationAlias: (locationId: string, newAlias: string) => void
}

export const useFavoriteLocationStore = create<FavoriteLocationState>()(
  persist(
    (set, get) => ({
      favoriteLocations: [],
      addFavoriteLocation: (location) => {
        const { favoriteLocations } = get()

        // 중복 체크
        if (favoriteLocations.some((fav) => fav.id === location.id)) {
          console.warn(`[Favorite] 이미 추가된 장소입니다: ${location.id}`)
          return
        }
        // 개수 제한 체크
        if (favoriteLocations.length >= 6) {
          console.error(`[Favorite] 즐겨찾기 한도를 초과했습니다. (Max: 6)`)
          return
        }

        const { sido, sigungu, dong, ri } = location
        const newFavoriteLocation: FavoriteLocation = {
          ...location,
          alias: ri || dong || sigungu || sido || ''
        }

        set({ favoriteLocations: [...favoriteLocations, newFavoriteLocation] })
      },
      removeFavoriteLocation: (locationId) => {
        set({
          favoriteLocations: get().favoriteLocations.filter((fav) => fav.id !== locationId)
        })
      },
      toggleFavoriteLocation: (location) => {
        const isFavoriteLocation = get().favoriteLocations.some((fav) => fav.id === location.id)
        if (isFavoriteLocation) get().removeFavoriteLocation(location.id)
        else get().addFavoriteLocation(location)
      },
      isFavoriteLocation: (locationId: string) => {
        return get().favoriteLocations.some((fav) => fav.id === locationId)
      },
      isFullFavoriteLocations: () => get().favoriteLocations.length >= 6,
      updateFavoriteLocationAlias: (locationId: string, newAlias: string) => {
        set({
          favoriteLocations: get().favoriteLocations.map((fav) =>
            fav.id === locationId ? { ...fav, alias: newAlias } : fav
          )
        })
      }
    }),
    {
      name: 'favorite-locations-storage'
    }
  )
)
