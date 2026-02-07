import { TanstackQueryProvider } from './providers/TanstackQueryProvider'
import { TanstackRouterProvider } from './providers/TanstackRouterProvider'
import { ToasterProvider } from './providers/ToasterProvider'

function App() {
  return (
    <TanstackQueryProvider>
      <TanstackRouterProvider />
      <ToasterProvider />
    </TanstackQueryProvider>
  )
}

export default App
