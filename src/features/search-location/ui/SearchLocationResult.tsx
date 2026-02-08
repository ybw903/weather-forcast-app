import { useEffect, useRef } from 'react'
import { Link } from '@tanstack/react-router'
import type { LocationEntity } from '@/entities/location'

interface SearchLocationResultProps {
  searchResults: LocationEntity[]
  searchKeyword: string
  activeIndex?: number
}

export const SearchLocationResult = ({
  searchResults,
  searchKeyword,
  activeIndex = -1
}: SearchLocationResultProps) => {
  const activeLocationRef = useRef<HTMLLIElement>(null)

  useEffect(() => {
    if (activeLocationRef.current) {
      activeLocationRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
      })
    }
  }, [activeIndex])

  return (
    <div className="animate-in fade-in absolute z-50 mt-2 w-full overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xl">
      {searchResults && searchResults.length > 0 ? (
        <ul className="max-h-60 overflow-y-auto py-2">
          {searchResults.map((location, index) => (
            <li
              ref={index === activeIndex ? activeLocationRef : null}
              key={location.id}
              className={`border-b border-slate-50 px-5 py-4 transition-all last:border-none hover:bg-slate-50 ${
                index === activeIndex ? 'bg-slate-50' : ''
              }`}>
              <Link
                className="group flex items-center gap-3"
                to={'/detail/$id'}
                params={{ id: location.id }}>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-400 transition-colors group-hover:bg-indigo-100 group-hover:text-indigo-600">
                  <span className="text-sm">📍</span>
                </div>

                <div className="flex-1">
                  <AddressRenderer location={location} keyword={searchKeyword} />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="p-8 text-center">
          <p className="text-sm text-slate-400">{'검색 결과가 없습니다.'}</p>
        </div>
      )}
    </div>
  )
}

const AddressRenderer = ({ location, keyword }: { location: LocationEntity; keyword: string }) => {
  const trimmedKeyword = keyword.trim()

  const isSidoMatch = location.sido.includes(trimmedKeyword)
  const isSigunguMatch = location.sigungu.includes(trimmedKeyword)
  const isDongMatch = location.dong.includes(trimmedKeyword)
  const isRiMatch = location.ri.includes(trimmedKeyword)

  return (
    <div className="flex flex-col gap-0.5">
      <div className="text-sm font-bold text-slate-800">
        <span className={isSidoMatch ? 'text-indigo-600' : ''}>{location.sido}</span>
        {location.sigungu && (
          <>
            <span className="mx-1 text-slate-300">·</span>
            <span className={isSigunguMatch ? 'text-indigo-600' : ''}>{location.sigungu}</span>
          </>
        )}
        {location.dong && (
          <>
            <span className="mx-1 text-slate-300">·</span>
            <span className={isDongMatch ? 'text-indigo-600' : ''}>{location.dong}</span>
          </>
        )}
        {location.ri && (
          <>
            <span className="mx-1 text-slate-300">·</span>
            <span className={isRiMatch ? 'text-indigo-600' : ''}>{location.ri}</span>
          </>
        )}
      </div>
      <span className="text-xs font-medium text-slate-400">
        {location.sido} {location.sigungu} {location.dong} {location.ri}
      </span>
    </div>
  )
}
