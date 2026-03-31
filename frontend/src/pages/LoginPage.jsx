import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const demoUsers = [
  { email: 'admin@portal.com', password: 'Admin123!', role: 'Admin' },
  { email: 'manager@portal.com', password: 'Manager123!', role: 'Manager' },
  { email: 'viewer@portal.com', password: 'Viewer123!', role: 'Viewer' },
]

function LoginPage() {
  const [email, setEmail] = useState('admin@portal.com')
  const [password, setPassword] = useState('Admin123!')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch('https://localhost:7084/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      if (!response.ok) {
        throw new Error('Login failed. Please check the demo credentials.')
      }

      const data = await response.json()
      localStorage.setItem('token', data.token)
      localStorage.setItem('fullName', data.fullName)
      localStorage.setItem('email', data.email)
      localStorage.setItem('role', data.role)
      navigate('/dashboard')
    } catch (apiError) {
      const matched = demoUsers.find((user) => user.email === email && user.password === password)
      if (matched) {
        localStorage.setItem('token', 'demo-token')
        localStorage.setItem('fullName', email.split('@')[0])
        localStorage.setItem('email', email)
        localStorage.setItem('role', matched.role)
        navigate('/dashboard')
      } else {
        setError(apiError.message)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-hero">
          <p className="eyebrow">Interview Demo</p>
          <h2>React + .NET Enterprise Portal</h2>
          <p>
            Demonstrates login, role-based access, dashboard metrics, breadcrumbs,
            sidebar navigation, and clean enterprise styling.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <label>
            Email
            <input value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>

          <label>
            Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>

          {error ? <div className="error-box">{error}</div> : null}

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
