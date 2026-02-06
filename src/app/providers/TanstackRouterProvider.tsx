import { RouterProvider, createRouter } from '@tanstack/react-router'
import { routeTree } from '@/app/routeTree.gen'
import { queryClient } from '../config/query-client'

const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
  context: { queryClient }
})
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

export function TanstackRouterProvider() {
  return <RouterProvider router={router} />
}
