import { TanstackQueryProvider } from './providers/TanstackQueryProvider'
import { TanstackRouterProvider } from './providers/TanstackRouterProvider'

function App() {
  return (
    <TanstackQueryProvider>
      <TanstackRouterProvider />
    </TanstackQueryProvider>
  )
}

export default App
