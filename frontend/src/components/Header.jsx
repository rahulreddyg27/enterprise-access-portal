import { useNavigate } from 'react-router-dom'

function Header() {
  const navigate = useNavigate()
  const fullName = localStorage.getItem('fullName') || 'User'
  const role = localStorage.getItem('role') || 'Viewer'

  const handleLogout = () => {
    localStorage.clear()
    navigate('/login')
  }

  return (
    <header className="topbar">
      <div>
        <h1 className="topbar-title">Enterprise Access Portal</h1>
        <p className="topbar-text">Clean dashboard, navigation, and protected pages.</p>
      </div>

      <div className="topbar-right">
        <div>
          <div className="user-name">{fullName}</div>
          <div className="user-role">{role}</div>
        </div>
        <button className="secondary-button" onClick={handleLogout}>Logout</button>
      </div>
    </header>
  )
}

export default Header
