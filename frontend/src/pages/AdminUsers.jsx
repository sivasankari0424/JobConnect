
import { useEffect, useState } from 'react'
import './AdminUsers.css'

function AdminUsers({ onBack }) {

  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('ALL')

  // Fetch registered users from backend
  useEffect(() => {

    const fetchUsers = async () => {

      try {
        const token = localStorage.getItem('jobconnectToken')

        const response = await fetch(
          'http://localhost:8080/api/admin/users',
          {
            method: 'GET',
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          }
        )

        if (!response.ok) {
          throw new Error('Unable to load users.')
        }

        const data = await response.json()
        setUsers(data)

      } catch (err) {
        setError(err.message || 'Something went wrong.')
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()

  }, [])

  // Search and role filtering
  const filteredUsers = users.filter((user) => {

    const matchesSearch =
      user.fullName.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())

    const matchesRole =
      roleFilter === 'ALL' || user.role === roleFilter

    return matchesSearch && matchesRole
  })

  return (
    <div className="admin-users-page">

      <nav className="admin-users-navbar">
        <h2>Job<span>Connect</span> - Manage Users</h2>

        <button onClick={onBack} className="admin-users-back">
          Back to Dashboard
        </button>
      </nav>

      <main className="admin-users-content">

        <h1>Registered Users</h1>
        <p>View and search all registered JobConnect users.</p>

        <div className="admin-users-filters">

          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="ALL">All Roles</option>
            <option value="CANDIDATE">Candidates</option>
            <option value="RECRUITER">Recruiters</option>
            <option value="ADMIN">Admins</option>
          </select>

        </div>

        {loading ? (
          <p>Loading users...</p>
        ) : error ? (
          <p className="admin-users-error">{error}</p>
        ) : filteredUsers.length === 0 ? (
          <p>No users found.</p>
        ) : (

          <div className="admin-users-table-container">

            <table className="admin-users-table">

              <thead>
                <tr>
                  <th>User ID</th>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Role</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.userId}>
                    <td>{user.userId}</td>
                    <td>{user.fullName}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`admin-role-badge ${user.role.toLowerCase()}`}>
                        {user.role}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>

          </div>

        )}

        <p className="admin-users-count">
          Showing {filteredUsers.length} of {users.length} users
        </p>

      </main>

    </div>
  )
}

export default AdminUsers
