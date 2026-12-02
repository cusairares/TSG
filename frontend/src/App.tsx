import { BrowserRouter, Route, Routes } from 'react-router'
import AdminLoginPage from './pages/AdminLoginPage/AdminLoginPage'
import MainPage from './pages/MainPage/MainPage'

function App() {
  return (
    <BrowserRouter>
      <main>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
