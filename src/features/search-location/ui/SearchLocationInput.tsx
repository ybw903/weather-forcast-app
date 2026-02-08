import { type ChangeEvent, type ComponentPropsWithRef, type KeyboardEvent } from 'react'

type SearchLocationInputProps = {
  keyword: string
  onChangeKeyword: (keyword: string) => void
  onFocusInput: () => void
  onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void
} & ComponentPropsWithRef<'input'>

export const SearchLocationInput = ({
  keyword,
  onChangeKeyword,
  onFocusInput,
  onKeyDown,
  ref: inputRef
}: SearchLocationInputProps) => {
  const handleChangeKeyword = (event: ChangeEvent<HTMLInputElement>) => {
    onChangeKeyword(event.target.value)
  }

  const handleClickReset = () => {
    onChangeKeyword('')
  }

  return (
    <div className="flex h-14 w-full items-center rounded-2xl border border-slate-200 bg-white px-5 shadow-sm transition-all focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100 hover:shadow-md">
      <span className="mr-3">🔍</span>
      <input
        ref={inputRef}
        type="text"
        placeholder="서울, 강남구, 역삼동 등으로 검색해보세요..."
        className="w-full text-sm font-medium outline-none placeholder:text-slate-400"
        value={keyword}
        onChange={handleChangeKeyword}
        onFocus={onFocusInput}
        onKeyDown={onKeyDown}
      />
      {keyword && (
        <button onClick={handleClickReset} className="text-slate-300 hover:text-slate-500">
          ✕
        </button>
      )}
    </div>
  )
}
