import { Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import KelasPage from './pages/KelasPage'

function App() {
  const user = JSON.parse(localStorage.getItem('user'))

  return (
    <Routes>
      <Route path='/' element={<Navigate to='/login' />} />
      <Route path='/login' element={<LoginPage />} />
      <Route path='/admin/dashboard' element={<DashboardPage />} />
      <Route path='/admin/kelas' element={<KelasPage />} />
    </Routes>
  )
}

export default App
