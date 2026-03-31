import { useEffect, useState } from 'react'

function DashboardPage() {
  const [summary, setSummary] = useState({
    totalUsers: 0,
    activeProjects: 0,
    applications: 0,
    pendingRequests: 0,
  })

  const [error, setError] = useState('')

  useEffect(() => {
    const token = localStorage.getItem('token')

    fetch('https://localhost:58924/api/dashboard/summary', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('API unavailable')
        }
        return response.json()
      })
      .then((data) => {
        setSummary(data)
        setError('')
      })
      .catch((err) => {
        console.error('Failed to fetch summary:', err)
        setError('Failed to load dashboard summary')
      })
  }, [])

  const cards = [
    { title: 'Total Users', value: summary.totalUsers },
    { title: 'Active Projects', value: summary.activeProjects },
    { title: 'Applications', value: summary.applications },
    { title: 'Pending Requests', value: summary.pendingRequests },
  ]

  return (
    <div>
      <section className="hero-panel">
        <div>
          <p className="eyebrow">Dashboard Overview</p>
          <h2>Enterprise metrics at a glance</h2>
          <p>
            This dashboard provides a quick overview of key metrics across the system,
            helping users monitor activity, track usage, and navigate important modules efficiently.
          </p>
        </div>
      </section>

      {error && <div className="error-box">{error}</div>}

      <section className="card-grid">
        {cards.map((card) => (
          <article className="stat-card" key={card.title}>
            <p>{card.title}</p>
            <h3>{card.value}</h3>
          </article>
        ))}
      </section>

      <section className="two-column-layout">
        <div className="panel">
          <h3>Key Features Implemented</h3>
          <ul>
            <li>Role-based authentication and authorization using JWT</li>
            <li>Secure REST APIs built with ASP.NET Core</li>
            <li>Protected routing and navigation in React</li>
            <li>Modular UI design with reusable components</li>
            <li>Responsive layout for better user experience</li>
          </ul>
        </div>
        <div className="panel">
          <h3>Project Overview</h3>
          <p>
            I developed this enterprise access management portal using React for the frontend
            and ASP.NET Core for the backend. The application implements role-based access control,
            secure authentication using JWT, and dynamic dashboards. It is designed with a clean
            and scalable architecture, focusing on usability, modularity, and real-world enterprise use cases.
          </p>
        </div>
      </section>
    </div>
  )
}

export default DashboardPage