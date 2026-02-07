export interface LocationEntity {
  id: string
  lat: number
  lon: number
  sido: string
  sigungu: string
  dong: string
  ri: string
}

export interface DividedLocations {
  dongs: LocationEntity[]
  sigungus: LocationEntity[]
  sidos: LocationEntity[]
}
