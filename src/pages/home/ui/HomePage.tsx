import { SearchLocationSection } from '@/widgets/search-location-section'
import { WeatherOverview } from '@/widgets/weather-overview'
import { FavoriteLocationList } from '@/widgets/favorite-location-list'

export const HomePage = () => {
  return (
    <main className="min-h-screen bg-slate-50 pb-10 font-sans antialiased">
      <div className="mx-auto max-w-screen-md px-5 lg:max-w-screen-lg">
        {/* 검색 섹션 */}
        <section className="pt-6 sm:pt-10">
          <SearchLocationSection />
        </section>

        {/* 날씨 섹션 */}
        <section className="mt-6">
          <WeatherOverview />
        </section>

        {/* 즐겨찾기 섹션 */}
        <section className="mt-12">
          <FavoriteLocationList />
        </section>
      </div>
    </main>
  )
}
