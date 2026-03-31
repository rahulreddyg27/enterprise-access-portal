import { useEffect, useState } from 'react'
import { usersData } from '../data/users'
import { projectsData } from '../data/projects'
import { applicationsData } from '../data/applications'

function DashboardPage() {
  const [summary, setSummary] = useState({
    totalUsers: 0,
    activeProjects: 0,
    applications: 0,
    pendingRequests: 0,
  })

  useEffect(() => {
    const token = localStorage.getItem('token')

    Promise.all([
      fetch('http://localhost:58925/api/users', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }).then((response) => {
        if (!response.ok) throw new Error('Users API unavailable')
        return response.json()
      }),

      fetch('http://localhost:58925/api/projects', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }).then((response) => {
        if (!response.ok) throw new Error('Projects API unavailable')
        return response.json()
      }),

      fetch('http://localhost:58925/api/applications', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }).then((response) => {
        if (!response.ok) throw new Error('Applications API unavailable')
        return response.json()
      }),
    ])
      .then(([users, projects, applications]) => {
        setSummary({
          totalUsers: users.length,
          activeProjects: projects.filter(
            (project) => project.status?.toLowerCase() === 'active'
          ).length,
          applications: applications.length,
          pendingRequests: applications.filter(
            (application) => application.status?.toLowerCase() === 'pending'
          ).length,
        })
      })
      .catch((error) => {
        console.error('Dashboard data load failed:', error)

        setSummary({
          totalUsers: usersData.length,
          activeProjects: projectsData.filter(
            (project) => project.status.toLowerCase() === 'active'
          ).length,
          applications: applicationsData.length,
          pendingRequests: applicationsData.filter(
            (application) => application.status.toLowerCase() === 'pending'
          ).length,
        })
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