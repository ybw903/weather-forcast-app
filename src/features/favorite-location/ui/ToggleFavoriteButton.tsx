import { Star } from 'lucide-react'
import type { LocationEntity } from '@/entities/location'
import { useFavoriteLocationStore } from '../model/use-favorite-location-store'

interface ToggleFavoriteButtonProps {
  location: LocationEntity
}

export const ToggleFavoriteButton = ({ location }: ToggleFavoriteButtonProps) => {
  const isFavorite = useFavoriteLocationStore((state) => state.isFavoriteLocation(location.id))
  const isFull = useFavoriteLocationStore((state) => state.isFullFavoriteLocations())
  const addFavoriteLocation = useFavoriteLocationStore((state) => state.addFavoriteLocation)
  const removeFavoriteLocation = useFavoriteLocationStore((state) => state.removeFavoriteLocation)

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation()

    if (!isFavorite && isFull) {
      // TODO: show warning
      return
    }
    if (isFavorite) {
      removeFavoriteLocation(location.id)
    } else {
      addFavoriteLocation(location)
    }
  }

  return (
    <button
      onClick={handleToggle}
      className={`rounded-full p-2 transition-all duration-300 ${
        isFavorite
          ? 'bg-yellow-100 text-yellow-500 shadow-sm hover:bg-yellow-200'
          : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
      }`}>
      <Star
        size={22}
        fill={isFavorite ? 'currentColor' : 'none'}
        className={`transition-transform ${isFavorite ? 'scale-110' : 'scale-100 active:scale-90'}`}
      />
    </button>
  )
}
