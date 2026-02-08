import type { QueryClient } from '@tanstack/react-query'
import { createRootRouteWithContext, Outlet } from '@tanstack/react-router'

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: () => (
    <main className="min-h-screen bg-slate-50 pb-10 font-sans antialiased">
      <div className="mx-auto max-w-screen-md px-5 lg:max-w-screen-lg">
        <Outlet />
      </div>
    </main>
  )
})
