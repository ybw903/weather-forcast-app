import { useEffect, type RefObject } from 'react'

export const useOnClickOutside = (
  ref: RefObject<HTMLElement | null>,
  handler: (event: MouseEvent | TouchEvent) => void
) => {
  useEffect(() => {
    const listener = (event: MouseEvent) => {
      const element = ref.current
      if (!element || element.contains(event.target as Node)) return
      handler(event)
    }
    document.addEventListener('mousedown', listener)
    return () => {
      document.removeEventListener('mousedown', listener)
    }
  }, [handler, ref])
}
