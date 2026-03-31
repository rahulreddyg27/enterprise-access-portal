import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const demoUsers = [
  { email: 'admin@portal.com', password: 'Admin123!', role: 'Admin' },
  { email: 'manager@portal.com', password: 'Manager123!', role: 'Manager' },
  { email: 'viewer@portal.com', password: 'Viewer123!', role: 'Viewer' },
]

function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch('https://localhost:58924/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(errorText || 'Login failed')
      }

      const data = await response.json()

      // ✅ Store real auth data only
      localStorage.setItem('token', data.token)
      localStorage.setItem('fullName', data.fullName)
      localStorage.setItem('email', data.email)
      localStorage.setItem('role', data.role)

      navigate('/dashboard')
    } catch (err) {
      console.error('Login error:', err)
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-hero">
          <p className="eyebrow">Enterprise Portal</p>
          <h2>Sign In</h2>
          <p>Secure login to access your dashboard.</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <label>
            Email
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>

          {error && <div className="error-box">{error}</div>}

          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
          </button>

          <div className="demo-credentials">
            <strong>Demo logins</strong>
            <div>Admin: admin@portal.com / Admin123!</div>
            <div>Manager: manager@portal.com / Manager123!</div>
            <div>Viewer: viewer@portal.com / Viewer123!</div>
          </div>

        </form>
      </div>
    </div>
  )
}

export default LoginPage