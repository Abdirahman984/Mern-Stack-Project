import RegisterPage from '../Pages/Auth/RegisterPage'
import LoginPage from '../Pages/Auth/LoginPage'
import DashboardPage from '../Pages/Dashboard/DashboardPage'
import { Navigate, Route, Routes } from 'react-router'
const App = () => {
  
  return (
       <Routes>
      <Route path='/register' element={<RegisterPage />} />
      <Route path='/login' element={<LoginPage />} />
      {/* TODO:  add protected route */}
      <Route path='/dashboard' element={<DashboardPage/>}/>

      <Route path='/' element={<Navigate to="/login" replace />} />
    </Routes>

  )
}

export default App