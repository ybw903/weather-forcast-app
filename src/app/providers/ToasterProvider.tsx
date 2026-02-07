import { useDeviceSize } from '@/shared/lib'
import { Toaster } from 'sonner'

export function ToasterProvider() {
  const { isMobile } = useDeviceSize()
  return <Toaster position={isMobile ? 'bottom-center' : 'top-center'} richColors />
}
