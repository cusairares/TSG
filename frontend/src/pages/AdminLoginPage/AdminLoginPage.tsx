import { useState, type FormEvent } from 'react'
import { validateAdminLogin, type AdminLoginErrors } from '../../utils/validation'
import './AdminLoginPage.css'

function AdminLoginPage() {
  const [adminEmail, setAdminEmail] = useState('')
  const [adminPassword, setAdminPassword] = useState('')
  const [errors, setErrors] = useState<AdminLoginErrors>({})

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const validationErrors = validateAdminLogin(adminEmail, adminPassword)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }
  }

  return (
    <form className="admin-login-form" noValidate onSubmit={handleSubmit}>
      <div className="admin-login-fields">
        <div className="admin-login-field">
          <input
            type="email"
            name="adminEmail"
            placeholder="Email"
            className={errors.adminEmail ? 'admin-email input-error' : 'admin-email'}
            value={adminEmail}
            onChange={(e) => setAdminEmail(e.target.value)}
          />
          <span className="field-error">{errors.adminEmail ?? ''}</span>
        </div>
        <div className="admin-login-field">
          <input
            type="password"
            name="adminPassword"
            placeholder="Password"
            className={errors.adminPassword ? 'admin-password input-error' : 'admin-password'}
            value={adminPassword}
            onChange={(e) => setAdminPassword(e.target.value)}
          />
          <span className="field-error">{errors.adminPassword ?? ''}</span>
        </div>
        <button type="submit" className="login-button">
          Login
        </button>
      </div>
    </form>
  )
}

export default AdminLoginPage
