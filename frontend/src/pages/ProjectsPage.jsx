import { useEffect, useMemo, useState } from 'react'
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from 'recharts'

function ProjectsPage() {
  const [projects, setProjects] = useState([])
  const [search, setSearch] = useState('')
  const [error, setError] = useState(null)

  // Pagination
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(5)
  const [pageInput, setPageInput] = useState('')

  useEffect(() => {
    const token = localStorage.getItem('token')

    fetch('https://localhost:58924/api/projects', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error('API unavailable')
        return res.json()
      })
      .then((data) => setProjects(data))
      .catch((err) => {
        console.error(err)
        setError('Failed to load Project page')
      })
  }, [])

  // 🔍 Filter
  const filteredProjects = useMemo(() => {
    return projects.filter((p) =>
      [p.name, p.division, p.owner, p.status]
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase()),
    )
  }, [projects, search])

  // 📊 Dashboard Data
  const totalProjects = projects.length

  const statusCounts = projects.reduce((acc, p) => {
    acc[p.status] = (acc[p.status] || 0) + 1
    return acc
  }, {})

  const divisionCounts = projects.reduce((acc, p) => {
    acc[p.division] = (acc[p.division] || 0) + 1
    return acc
  }, {})

  const statusData = Object.keys(statusCounts).map((k) => ({
    name: k,
    value: statusCounts[k],
  }))

  const divisionData = Object.keys(divisionCounts).map((k) => ({
    name: k,
    value: divisionCounts[k],
  }))

  const COLORS = ['#4f46e5', '#22c55e', '#f59e0b', '#ef4444']

  // 📄 Pagination
  const totalPages = Math.ceil(filteredProjects.length / pageSize)

  const paginatedProjects = useMemo(() => {
    const start = (currentPage - 1) * pageSize
    return filteredProjects.slice(start, start + pageSize)
  }, [filteredProjects, currentPage, pageSize])

  useEffect(() => {
    setCurrentPage(1)
  }, [search, pageSize])

  const handlePageJump = () => {
    const pageNumber = Number(pageInput)
    if (!pageNumber || pageNumber < 1 || pageNumber > totalPages) return
    setCurrentPage(pageNumber)
    setPageInput('')
  }

  return (
    <div className="panel">
      {/* Header */}
      <div className="section-header">
        <div>
          <p className="eyebrow">Project Inventory</p>
          <h2>Projects</h2>
        </div>

        <div className="section-controls">
          <input
            className="search-box"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
          >
            <option value={5}>5 / page</option>
            <option value={10}>10 / page</option>
          </select>
        </div>
      </div>

      {/* Error */}
      {error && <div className="error-box">{error}</div>}

      {/* ===== DASHBOARD ===== */}
      <div className="dashboard-grid">
        <div className="card-grid">
          <div className="stat-card">
            <p>Total Projects</p>
            <h3>{totalProjects}</h3>
          </div>

          {Object.entries(statusCounts).map(([status, count]) => (
            <div className="stat-card" key={status}>
              <p>{status}</p>
              <h3>{count}</h3>
            </div>
          ))}
        </div>

        <div className="two-column-layout">
          {/* Pie */}
          <div className="panel">
            <p className="eyebrow">Status Distribution</p>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={statusData} dataKey="value" outerRadius={90}>
                  {statusData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Bar */}
          <div className="panel">
            <p className="eyebrow">Projects by Division</p>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={divisionData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#4f46e5" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ===== TABLE ===== */}
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Division</th>
              <th>Owner</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {paginatedProjects.length === 0 ? (
              <tr>
                <td colSpan="5">
                  <div className="empty-state">No projects found</div>
                </td>
              </tr>
            ) : (
              paginatedProjects.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.name}</td>
                  <td>{p.division}</td>
                  <td>{p.owner}</td>
                  <td>
                    <span className="badge">{p.status}</span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ===== PAGINATION ===== */}
      <div className="pagination">
        <div className="pagination-controls">
          <button onClick={() => setCurrentPage((p) => p - 1)} disabled={currentPage === 1}>
            Prev
          </button>

          <button onClick={() => setCurrentPage((p) => p + 1)} disabled={currentPage === totalPages || totalPages === 0}>
            Next
          </button>
        </div>

        <div className="pagination-info">
          Page {currentPage} of {totalPages || 1}
        </div>

        <div className="pagination-controls">
          <input
            type="number"
            className="page-input"
            placeholder={`1 - ${totalPages || 1}`}
            value={pageInput}
            min={1}
            max={totalPages || 1}
            onChange={(e) => {
              let val = e.target.value
              if (val === '') return setPageInput('')
              let num = Number(val)
              if (num > totalPages) num = totalPages
              if (num < 1) num = 1
              setPageInput(num)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handlePageJump()
            }}
          />
          <button onClick={handlePageJump}>Go</button>
        </div>
      </div>
    </div>
  )
}

export default ProjectsPage