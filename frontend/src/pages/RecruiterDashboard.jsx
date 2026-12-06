
import { useState, useEffect } from 'react'
import './RecruiterDashboard.css'
import RecruiterApplicants from './RecruiterApplicants'
import ManageJobs from './ManageJobs'
import RecruiterProfile from './RecruiterProfile'

function RecruiterDashboard({ user, onLogout }) {
  const [showApplicants, setShowApplicants] = useState(false)
  const [showManageJobs, setShowManageJobs] = useState(false)
  const [showProfile, setShowProfile] = useState(false)

  const [refreshStats, setRefreshStats] = useState(0)

  const [companyName, setCompanyName] = useState('')

  const [stats, setStats] = useState({
    totalJobs: 0,
    openJobs: 0,
    closedJobs: 0,
    totalApplications: 0
  })

  const [loadingStats, setLoadingStats] = useState(true)
  const [statsError, setStatsError] = useState('')

  // Fetch company name for personalized welcome message
  useEffect(() => {
    const fetchCompanyName = async () => {
      try {
        const token = localStorage.getItem('jobconnectToken')

        const response = await fetch(
          'http://localhost:8080/api/recruiter/profile',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        if (!response.ok) {
          throw new Error('Unable to load company name')
        }

        const data = await response.json()
        setCompanyName(data.companyName || '')
      } catch (error) {
        console.error('Company name loading error:', error)
      }
    }

    fetchCompanyName()
  }, [])

  // Fetch dashboard statistics
  useEffect(() => {
    const fetchDashboardStats = async () => {
      setLoadingStats(true)
      setStatsError('')

      try {
        const token = localStorage.getItem('jobconnectToken')

        const [jobsResponse, applicationsResponse] = await Promise.all([
          fetch('http://localhost:8080/api/jobs/my-jobs', {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }),

          fetch('http://localhost:8080/api/applications/recruiter-applications', {
            headers: {
              Authorization: `Bearer ${token}`
            }
          })
        ])

        if (!jobsResponse.ok || !applicationsResponse.ok) {
          throw new Error('Unable to load dashboard statistics')
        }

        const jobs = await jobsResponse.json()
        const applications = await applicationsResponse.json()

        setStats({
          totalJobs: jobs.length,
          openJobs: jobs.filter(job => job.status === 'OPEN').length,
          closedJobs: jobs.filter(job => job.status === 'CLOSED').length,
          totalApplications: applications.length
        })
      } catch (error) {
        setStatsError(error.message)
      } finally {
        setLoadingStats(false)
      }
    }

    fetchDashboardStats()
  }, [refreshStats])

  // Return to dashboard and refresh statistics
  const returnToDashboard = (setPage) => {
    setPage(false)
    setRefreshStats(previous => previous + 1)
  }

  // Display applicants page
  if (showApplicants) {
    return (
      <RecruiterApplicants
        onBack={() => returnToDashboard(setShowApplicants)}
      />
    )
  }

  // Display manage jobs page
  if (showManageJobs) {
    return (
      <ManageJobs
        onBack={() => returnToDashboard(setShowManageJobs)}
      />
    )
  }

  // Display company profile page
  if (showProfile) {
    return (
      <RecruiterProfile
        onBack={() => returnToDashboard(setShowProfile)}
      />
    )
  }

  const welcomeName =
    companyName.trim() || user?.fullName || 'Recruiter'

  return (
    <div className="recruiter-dashboard">
      <nav className="recruiter-navbar">
        <div className="logo">
          Job<span>Connect</span>
        </div>

        <div className="recruiter-nav-right">
          <span>
            Welcome, {welcomeName}!
          </span>

          <button onClick={onLogout} className="recruiter-logout-btn">
            Logout
          </button>
        </div>
      </nav>

      <main className="recruiter-main">
        <h1>Recruiter Dashboard</h1>
        <br />

        <p>Manage your job postings and applications.</p>

        <h2>Dashboard Overview</h2>

        {loadingStats ? (
          <p>Loading dashboard statistics...</p>
        ) : statsError ? (
          <p>{statsError}</p>
        ) : (
          <div className="recruiter-cards">
            <div className="recruiter-card">
              <h2>Total Jobs Posted</h2>
              <p>{stats.totalJobs}</p>
            </div>

            <div className="recruiter-card">
              <h2>Open Jobs</h2>
              <p>{stats.openJobs}</p>
            </div>

            <div className="recruiter-card">
              <h2>Closed Jobs</h2>
              <p>{stats.closedJobs}</p>
            </div>

            <div className="recruiter-card">
              <h2>Total Applications</h2>
              <p>{stats.totalApplications}</p>
            </div>
          </div>
        )}

        <h2>Recruiter Actions</h2>

        <div className="recruiter-cards">
          <div className="recruiter-card">
            <h2>View Applicants</h2>
            <p>View candidates who have applied for your jobs.</p>

            <button onClick={() => setShowApplicants(true)}>
              View Applicants
            </button>
          </div>

          <div className="recruiter-card">
            <h2>Manage Jobs</h2>
            <p>Create, view and manage your job postings.</p>

            <button onClick={() => setShowManageJobs(true)}>
              Manage Jobs
            </button>
          </div>

          <div className="recruiter-card">
            <h2>Company Profile</h2>
            <p>Manage your company information.</p>

            <button onClick={() => setShowProfile(true)}>
              Company Profile
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default RecruiterDashboard
