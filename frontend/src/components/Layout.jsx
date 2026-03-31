import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'
import Breadcrumbs from './Breadcrumbs'

function Layout() {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="content-shell">
        <Header />
        <main className="page-content">
          <Breadcrumbs />
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
