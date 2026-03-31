import { useEffect, useState } from 'react'

function ApplicationsPage() {
  const [applications, setApplications] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('token')

    fetch('https://localhost:58924/api/applications', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => {
        if (!response.ok) throw new Error('API unavailable')
        return response.json()
      })
      .then((data) => setApplications(data))
      .catch((err) => {
        console.error('Failed to fetch applications:', err)
        setError('Failed to load applications')
      })
  }, [])

  return (
    <div className="panel">
      <div className="section-header">
        <div>
          <p className="eyebrow">Application Inventory</p>
          <h2>Applications</h2>
        </div>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <div className="card-grid single-row">
        {applications.length === 0 && !error ? (
          <p>No applications found</p>
        ) : (
          applications.map((application) => (
            <article className="stat-card" key={application.id}>
              <p>{application.name}</p>
              <h3>{application.projectName}</h3>
              <small>
                {application.environment} • {application.health}
              </small>
            </article>
          ))
        )}
      </div>
    </div>
  )
}

export default ApplicationsPage