import { useEffect, useMemo, useState } from 'react'
import { projectsData } from '../data/projects'

function ProjectsPage() {
  const [projects, setProjects] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    const token = localStorage.getItem('token')

    fetch('http://localhost:58925/api/projects', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => {
        if (!response.ok) throw new Error('API unavailable')
        return response.json()
      })
      .then((data) => setProjects(data))
      .catch(() => {
        setProjects(projectsData)
      })
  }, [])

  const filteredProjects = useMemo(() => {
    return projects.filter((project) =>
      [project.name, project.division, project.owner, project.status]
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase()),
    )
  }, [projects, search])

  return (
    <div className="panel">
      <div className="section-header">
        <div>
          <p className="eyebrow">Project Inventory</p>
          <h2>Projects</h2>
        </div>
        <input
          className="search-box"
          placeholder="Search projects"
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
              <th>Division</th>
              <th>Owner</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredProjects.map((project) => (
              <tr key={project.id}>
                <td>{project.id}</td>
                <td>{project.name}</td>
                <td>{project.division}</td>
                <td>{project.owner}</td>
                <td><span className="badge">{project.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ProjectsPage