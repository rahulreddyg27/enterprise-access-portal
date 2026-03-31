import { useEffect, useState } from 'react'
import { usersData } from '../data/users'

function UsersPage() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    const token = localStorage.getItem('token')

    fetch('http://localhost:58925/api/users', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => {
        if (!response.ok) throw new Error('API unavailable')
        return response.json()
      })
      .then((data) => setUsers(data))
      .catch(() => {
        setUsers(usersData)
      })
  }, [])

  return (
    <div className="panel">
      <div className="section-header">
        <div>
          <p className="eyebrow">Access Management</p>
          <h2>Users</h2>
        </div>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Division</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.fullName}</td>
                <td>{user.email}</td>
                <td><span className="badge">{user.role}</span></td>
                <td>{user.division}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default UsersPage