import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Colis from './pages/Colis'
import NavBar from './components/NavBar'
import { Toaster } from 'sonner'
import LoginComponent from './pages/Login'
import RegisterComponent from './pages/Register'
import IsLoggedIn from './guards/NonAuthGuard'
import NotFound from './pages/NotFound'
import Unauthorized from './pages/Unauthorized'
import HasAuthority from './guards/AuthGuard'
import { Profile } from './pages/Profile'

function App() {
  return (
    <>
      <BrowserRouter>
        <NavBar></NavBar>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/colis" element={
            <HasAuthority allowedRoles={["Manager", "Sender", "Livreur", "Receiver"]}>
              <Colis />
            </HasAuthority>
          } />
          <Route path="/auth/login" element={
            <IsLoggedIn>
              <LoginComponent />
            </IsLoggedIn>
          } />
          <Route path="/auth/register" element={
            <IsLoggedIn>
              <RegisterComponent />
            </IsLoggedIn>
          } />
          <Route path='/admin/users' element={
            <HasAuthority allowedRoles={["Manager"]}>
              <Profile />
            </HasAuthority>
          } />
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Toaster richColors position="bottom-right" theme="dark" />
      </BrowserRouter>
    </>
  )
}

export default App;