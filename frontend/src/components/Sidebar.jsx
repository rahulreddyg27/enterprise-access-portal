import { NavLink } from 'react-router-dom'

function Sidebar() {
  const role = localStorage.getItem('role')

  const menuItems = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/projects', label: 'Projects' },
    { to: '/applications', label: 'Applications' },
  ]

  if (role === 'Admin' || role === 'Manager') {
    menuItems.push({ to: '/users', label: 'Users' })
  }

  return (
    <aside className="sidebar">
      <div>
        <div className="brand">Interview Portal</div>
        <p className="sidebar-subtitle">Role-based React and .NET Demo</p>
      </div>

      <nav className="nav-menu">
        {menuItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              isActive ? 'nav-link nav-link-active' : 'nav-link'
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
