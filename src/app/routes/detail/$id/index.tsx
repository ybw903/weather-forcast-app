import { createFileRoute } from '@tanstack/react-router'
import { DetailPage } from '@/pages/detail'

export const Route = createFileRoute('/detail/$id/')({
  component: DetailPage
})
