import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { useAdminStore } from './hooks/useAdminStore'
import AdminDocumentsPage from './pages/AdminDocumentsPage/AdminDocumentsPage'
import AdminLoginPage from './pages/AdminLoginPage/AdminLoginPage'
import MainPage from './pages/MainPage/MainPage'

function App() {
  const isAuthenticated = useAdminStore((state) => state.isAuthenticated)
  const logout = useAdminStore((state) => state.logout)

  return (
    <BrowserRouter>
      <main>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route
            path="/admin/login"
            element={
              isAuthenticated ? <Navigate to="/admin/documents" replace /> : <AdminLoginPage />
            }
          />
          <Route
            path="/admin/documents"
            element={
              isAuthenticated ? (
                <AdminDocumentsPage onLogout={logout} />
              ) : (
                <Navigate to="/admin/login" replace />
              )
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
