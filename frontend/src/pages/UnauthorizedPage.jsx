import { Link } from 'react-router-dom'

function UnauthorizedPage() {
  return (
    <div className="center-page">
      <div className="panel center-panel">
        <h2>Unauthorized</h2>
        <p>You do not have permission to view this page.</p>
        <Link to="/dashboard" className="primary-button link-button">Back to Dashboard</Link>
      </div>
    </div>
  )
}

export default UnauthorizedPage
