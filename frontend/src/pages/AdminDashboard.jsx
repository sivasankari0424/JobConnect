
import { useState, useEffect } from 'react'
import './AdminDashboard.css'
import AdminUsers from './AdminUsers'
import AdminJobs from './AdminJobs'
import AdminApplications from './AdminApplications'

function AdminDashboard({ user, onLogout }) {

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCandidates: 0,
    totalRecruiters: 0,
    totalJobs: 0,
    totalApplications: 0
  })

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showUsers, setShowUsers] = useState(false)
  const [showJobs, setShowJobs] = useState(false)
  const [showApplications, setShowApplications] = useState(false)

  // Fetch admin statistics from backend
  useEffect(() => {

    const fetchStatistics = async () => {

      try {
        setLoading(true)
        setError('')

        const token = localStorage.getItem('jobconnectToken')

        const response = await fetch(
          'http://localhost:8080/api/admin/statistics',
          {
            method: 'GET',
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          }
        )

        if (!response.ok) {
          throw new Error('Unable to load admin statistics.')
        }

        const data = await response.json()
        setStats(data)

      } catch (err) {
        setError(err.message || 'Something went wrong.')
      } finally {
        setLoading(false)
      }
    }

    fetchStatistics()

  }, [])

  // Open Admin Users page
  if (showUsers) {
    return (
      <AdminUsers
        onBack={() => setShowUsers(false)}
      />
    )
  }

  // Open Admin Jobs page
  if (showJobs) {
    return (
      <AdminJobs
        onBack={() => setShowJobs(false)}
      />
    )
  }

  // Open Admin Applications page
  if (showApplications) {
    return (
      <AdminApplications
        onBack={() => setShowApplications(false)}
      />
    )
  }

  return (
    <div className="admin-dashboard-page">

      <nav className="admin-navbar">
        <div className="admin-logo">
          Job<span>Connect</span>
          <small> ADMIN</small>
        </div>

        <button onClick={onLogout} className="admin-logout-btn">
          Logout
        </button>
      </nav>

      <main className="admin-content">

        <section className="admin-welcome">
          <p className="admin-tag">ADMIN PANEL</p>

          <h1>
            Welcome, {user?.fullName || 'Administrator'}!
          </h1>

          <p>
            Manage users, job listings and applications from one place.
          </p>
        </section>

        <h2 className="admin-section-title">
          Platform Overview
        </h2>

        {loading ? (
          <p>Loading admin statistics...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <section className="admin-statistics">

            <div className="admin-stat-card">
              <h3>Total Users</h3>
              <p>{stats.totalUsers}</p>
            </div>

            <div className="admin-stat-card">
              <h3>Total Candidates</h3>
              <p>{stats.totalCandidates}</p>
            </div>

            <div className="admin-stat-card">
              <h3>Total Recruiters</h3>
              <p>{stats.totalRecruiters}</p>
            </div>

            <div className="admin-stat-card">
              <h3>Total Jobs</h3>
              <p>{stats.totalJobs}</p>
            </div>

            <div className="admin-stat-card">
              <h3>Total Applications</h3>
              <p>{stats.totalApplications}</p>
            </div>

          </section>
        )}

        <section className="admin-actions">
          <h2>Admin Actions</h2>

          <button
            className="admin-manage-users-btn"
            onClick={() => setShowUsers(true)}
          >
            Manage Users
          </button>

          <button
            className="admin-manage-users-btn"
            onClick={() => setShowJobs(true)}
          >
            Manage Jobs
          </button>

          <button
            className="admin-manage-users-btn"
            onClick={() => setShowApplications(true)}
          >
            Manage Applications
          </button>

        </section>

      </main>

      <footer className="admin-footer">
        © 2026 JobConnect. All rights reserved.
      </footer>

    </div>
  )
}

export default AdminDashboard


