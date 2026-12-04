import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { useAdminStore } from '../../hooks/useAdminStore'
import { validateAdminLogin, type AdminLoginErrors } from '../../utils/validation'
import './AdminLoginPage.css'

function AdminLoginPage() {
  const navigate = useNavigate()
  const login = useAdminStore((state) => state.login)
  const [adminEmail, setAdminEmail] = useState('')
  const [adminPassword, setAdminPassword] = useState('')
  const [errors, setErrors] = useState<AdminLoginErrors>({})
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const validationErrors = validateAdminLogin(adminEmail, adminPassword)
    setErrors(validationErrors)
    setSubmitError('')

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    setSubmitting(true)
    try {
      const ok = await login({
        email: adminEmail.trim(),
        password: adminPassword,
      })

      if (!ok) {
        setSubmitError('Invalid credentials')
        return
      }

      navigate('/admin/documents', { replace: true })
    } catch (err) {
      setSubmitError(
        err instanceof Error && err.message.includes('401')
          ? 'Invalid credentials'
          : 'Login failed',
      )
    } finally {
      setSubmitting(false)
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
        {submitError ? <span className="field-error">{submitError}</span> : null}
        <button type="submit" className="login-button" disabled={submitting}>
          Login
        </button>
      </div>
    </form>
  )
}

export default AdminLoginPage
