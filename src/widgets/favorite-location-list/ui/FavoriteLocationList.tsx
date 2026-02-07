import { FavoriteLocationCard, useFavoriteLocationStore } from '@/features/favorite-location'

export const FavoriteLocationList = () => {
  const favoriteLocations = useFavoriteLocationStore((select) => select.favoriteLocations)

  return (
    <div>
      <div className="mb-5 flex items-end justify-between px-2">
        <h2 className="text-xl font-extrabold text-slate-900">즐겨찾기</h2>
        <span className="rounded-lg bg-indigo-50 px-2 py-1 text-xs font-bold text-indigo-600">
          {favoriteLocations.length} / 6
        </span>
      </div>

      <div className="flex gap-4 overflow-x-auto py-5 pb-6">
        {favoriteLocations.length > 0 ? (
          favoriteLocations.map((favorite) => (
            <FavoriteLocationCard key={favorite.id} favoriteLocation={favorite} />
          ))
        ) : (
          <div className="flex min-h-[140px] w-full flex-col items-center justify-center rounded-[2.5rem] border-2 border-dashed border-slate-200 bg-slate-50/50 text-slate-400">
            <p className="text-sm font-medium">즐겨찾는 장소를 추가해보세요!</p>
          </div>
        )}
      </div>
    </div>
  )
}
