import type { LocationEntity } from '@/entities/location'

export interface FavoriteLocation extends LocationEntity {
  alias: string
}
