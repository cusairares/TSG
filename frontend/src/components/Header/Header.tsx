import { useNavigate } from 'react-router'
import './Header.css'

function Header() {
  const navigate = useNavigate()

  return (
    <header className="header">
      <button
        type="button"
        className="header-login-button"
        onClick={() => navigate('/admin/login')}
      >
        Admin Login
      </button>
    </header>
  )
}

export default Header
