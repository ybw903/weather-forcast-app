import { useState } from 'react'
import { useSearchLocation } from '@/features/search-location'
import { SearchLocationResult } from '@/features/search-location'
import { SearchLocationInput } from '@/features/search-location'

export const SearchLocationSection = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { keyword, setKeyword, searchResults } = useSearchLocation()

  const onBlurInput = () => {
    // 클릭 이벤트가 발생할 시간을 주기 위해 지연 닫기
    setTimeout(() => {
      setIsOpen(false)
    }, 200)
  }

  const onFocusInput = () => {
    setIsOpen(true)
  }

  return (
    <div className="relative w-full">
      {/* 검색창 UI */}
      <SearchLocationInput
        keyword={keyword}
        onChangeKeyword={setKeyword}
        onFocusInput={onFocusInput}
        onBlurInput={onBlurInput}
      />

      {/* 검색 결과 드롭다운 */}
      {isOpen && keyword && (
        <SearchLocationResult searchResults={searchResults} searchKeyword={keyword} />
      )}
    </div>
  )
}
