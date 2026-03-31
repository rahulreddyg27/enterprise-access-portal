import { Link, useLocation } from 'react-router-dom'

function Breadcrumbs() {
  const location = useLocation()
  const pathnames = location.pathname.split('/').filter(Boolean)

  return (
    <div className="breadcrumbs">
      <Link to="/dashboard">Home</Link>
      {pathnames.map((segment, index) => {
        const to = `/${pathnames.slice(0, index + 1).join('/')}`
        return (
          <span key={to}>
            {' '} / <Link to={to}>{segment}</Link>
          </span>
        )
      })}
    </div>
  )
}

export default Breadcrumbs
