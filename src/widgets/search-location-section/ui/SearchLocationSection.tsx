import { useRef, useState, type KeyboardEvent } from 'react'
import { useNavigate } from '@tanstack/react-router'

import { useSearchLocation } from '@/features/search-location'
import { SearchLocationResult } from '@/features/search-location'
import { SearchLocationInput } from '@/features/search-location'
import { useOnClickOutside } from '@/shared/lib'

export const SearchLocationSection = () => {
  const navigate = useNavigate()

  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const { keyword, setKeyword, searchResults } = useSearchLocation()

  useOnClickOutside(containerRef, () => {
    setIsOpen(false)
    setActiveIndex(-1)
  })

  const onFocusInput = () => {
    setIsOpen(true)
  }

  const onKeyDown = (event: KeyboardEvent) => {
    // Escape 키는 검색 결과 유무와 상관없이 동작
    if (event.key === 'Escape') {
      event.preventDefault()
      setKeyword('')
      setActiveIndex(-1)
      setIsOpen(false)
      inputRef.current?.blur()
      return
    }

    if (!isOpen || !searchResults || searchResults.length === 0) return

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        setActiveIndex((prev) => (prev < searchResults.length - 1 ? prev + 1 : prev))
        break
      case 'ArrowUp':
        event.preventDefault()
        setActiveIndex((prev) => (prev > 0 ? prev - 1 : -1))
        break
      case 'Enter':
        if (activeIndex >= 0) {
          const location = searchResults[activeIndex]
          navigate({
            to: '/detail/$id',
            params: { id: location.id }
          })
          setIsOpen(false)
        }
        break
      default:
        break
    }
  }

  return (
    <div className="relative w-full" ref={containerRef}>
      {/* 검색창 UI */}
      <SearchLocationInput
        keyword={keyword}
        onChangeKeyword={setKeyword}
        onFocusInput={onFocusInput}
        onKeyDown={onKeyDown}
        ref={inputRef}
      />

      {/* 검색 결과 드롭다운 */}
      {isOpen && keyword && (
        <SearchLocationResult
          searchResults={searchResults}
          searchKeyword={keyword}
          activeIndex={activeIndex}
        />
      )}
    </div>
  )
}
