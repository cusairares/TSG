import { useState } from 'react'
import './AdminLoginPage.css'

function AdminLoginPage() {
  const [adminEmail, setAdminEmail] = useState('')
  const [adminPassword, setAdminPassword] = useState('')

  return (
    <form className="admin-login-form" onSubmit={(e) => e.preventDefault()}>
      <div className="admin-login-fields">
        <input
          type="email"
          name="adminEmail"
          placeholder="Email"
          className="admin-email"
          value={adminEmail}
          onChange={(e) => setAdminEmail(e.target.value)}
        />
        <input
          type="password"
          name="adminPassword"
          placeholder="Password"
          className="admin-password"
          value={adminPassword}
          onChange={(e) => setAdminPassword(e.target.value)}
        />
        <button type="submit" className="login-button">
          Login
        </button>
      </div>
    </form>
  )
}

export default AdminLoginPage
