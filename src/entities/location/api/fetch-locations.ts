export const fetchLocations = async (): Promise<[string, number, number][]> => {
  const response = await fetch('/data/korea_districts.json')

  if (!response.ok) throw new Error('Location data load failed')

  const rawData: [string, number, number][] = await response.json()
  return rawData
}
