import './App.css'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import MainPage from './pages/MainPage'
import LoginPage from './pages/LoginPage'
import ProfilePage from './pages/ProfilePage'

function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<MainPage />} />
      <Route path='/login' element={<LoginPage/>} />
      <Route path='/profile' element={<ProfilePage />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App
