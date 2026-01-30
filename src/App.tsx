import { BrowserRouter } from 'react-router-dom'
import './App.css'
import NavBar from './components/NavBar'
import { Toaster } from 'sonner'
import Routing from './Routing'

function App() {
  return (
    <>
      <BrowserRouter>
        <NavBar></NavBar>
        <Routing></Routing>
        <Toaster richColors position="bottom-right" theme="dark" />
      </BrowserRouter>
    </>
  )
}

export default App;