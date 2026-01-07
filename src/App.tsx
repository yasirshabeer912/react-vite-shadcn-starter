import './App.css'
import { Button } from './components/ui/button'

function App() {

  return (
    <>
      <h1 className="text-3xl font-bold text-center underline text-amber-900">
        Hello world!
        <div className="flex min-h-svh flex-col items-center justify-center">
          <Button>Click me</Button>
        </div>
      </h1>
    </>
  )
}

export default App
