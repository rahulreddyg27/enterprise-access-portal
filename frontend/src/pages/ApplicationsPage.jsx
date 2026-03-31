import { useEffect, useMemo, useState } from 'react'
import { applicationsData } from '../data/applications'

function ApplicationsPage() {
  const [applications, setApplications] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    const token = localStorage.getItem('token')

    fetch('http://localhost:58925/api/applications', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => {
        if (!response.ok) throw new Error('API unavailable')
        return response.json()
      })
      .then((data) => setApplications(data))
      .catch(() => {
        setApplications(applicationsData)
      })
  }, [])

  const filteredApplications = useMemo(() => {
    return applications.filter((application) =>
      [application.name, application.owner, application.status]
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase()),
    )
  }, [applications, search])

  return (
    <div className="panel">
      <div className="section-header">
        <div>
          <p className="eyebrow">Application Inventory</p>
          <h2>Applications</h2>
        </div>
        <input
          className="search-box"
          placeholder="Search applications"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Owner</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredApplications.map((application) => (
              <tr key={application.id}>
                <td>{application.id}</td>
                <td>{application.name}</td>
                <td>{application.owner}</td>
                <td><span className="badge">{application.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ApplicationsPage