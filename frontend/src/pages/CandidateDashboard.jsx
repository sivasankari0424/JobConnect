
import { useState, useEffect } from 'react'
import './CandidateDashboard.css'
import JobListings from './JobListings'
import Resume from './Resume'
import MyApplications from './MyApplications'
import CandidateProfile from './CandidateProfile'
function CandidateDashboard({ user, onLogout, selectedJob }) {
  const [showJobs, setShowJobs] = useState(Boolean(selectedJob))
  const [showResume, setShowResume] = useState(false)
  const [showApplications, setShowApplications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)

  const [stats, setStats] = useState({
    totalJobs: 0,
    totalApplications: 0,
    underReview: 0,
    shortlisted: 0
  })

  const [loadingStats, setLoadingStats] = useState(true)
  const [statsError, setStatsError] = useState('')

  // Candidate profile completion
  const [profileCompletion, setProfileCompletion] = useState(0)
  const [loadingProfile, setLoadingProfile] = useState(true)

  // Recent applications
  const [recentApplications, setRecentApplications] = useState([])
  const [loadingApplications, setLoadingApplications] = useState(true)
  const [applicationsError, setApplicationsError] = useState('')

  // Dashboard refresh trigger
  const [refreshStats, setRefreshStats] = useState(0)

  // Return to dashboard and refresh information
  const returnToDashboard = (setPage) => {
    setPage(false)
    setRefreshStats(previous => previous + 1)
  }

  // Fetch dashboard statistics
  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        setLoadingStats(true)
        setStatsError('')

        const token = localStorage.getItem('jobconnectToken')

        const [jobsResponse, applicationsResponse] = await Promise.all([
          fetch('http://localhost:8080/api/jobs', {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }),

          fetch('http://localhost:8080/api/applications/my-applications', {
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
          totalApplications: applications.length,
          underReview: applications.filter(
            application => application.applicationStatus === 'UNDER_REVIEW'
          ).length,
          shortlisted: applications.filter(
            application => application.applicationStatus === 'SHORTLISTED'
          ).length
        })
      } catch (error) {
        setStatsError(error.message)
      } finally {
        setLoadingStats(false)
      }
    }

    fetchDashboardStats()
  }, [refreshStats])

  // Fetch candidate profile completion
  useEffect(() => {
    const fetchProfileCompletion = async () => {
      try {
        setLoadingProfile(true)

        const token = localStorage.getItem('jobconnectToken')

        const response = await fetch(
          'http://localhost:8080/api/candidate/profile',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        if (!response.ok) {
          throw new Error('Unable to load profile completion')
        }

        const profile = await response.json()

        const profileFields = [
          profile.phone,
          profile.education,
          profile.skills,
          profile.experienceYears,
          profile.location,
          profile.profileSummary
        ]

        const completedFields = profileFields.filter(
          field => field !== null &&
                   field !== undefined &&
                   String(field).trim() !== ''
        ).length

        const percentage = Math.round(
          (completedFields / profileFields.length) * 100
        )

        setProfileCompletion(percentage)
      } catch (error) {
        console.error('Profile completion error:', error)
      } finally {
        setLoadingProfile(false)
      }
    }

    fetchProfileCompletion()
  }, [refreshStats])

  // Fetch recent applications
  useEffect(() => {
    const fetchRecentApplications = async () => {
      try {
        setLoadingApplications(true)
        setApplicationsError('')

        const token = localStorage.getItem('jobconnectToken')

        const response = await fetch(
          'http://localhost:8080/api/applications/my-applications',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        if (!response.ok) {
          throw new Error('Unable to load recent applications')
        }

        const applications = await response.json()

        const sortedApplications = [...applications].sort(
          (a, b) => {
            const dateA = new Date(a.appliedAt || 0).getTime()
            const dateB = new Date(b.appliedAt || 0).getTime()
            return dateB - dateA
          }
        )

        setRecentApplications(sortedApplications.slice(0, 3))
      } catch (error) {
        setApplicationsError(error.message)
      } finally {
        setLoadingApplications(false)
      }
    }

    fetchRecentApplications()
  }, [refreshStats])

  // Format application date
  const formatAppliedDate = (date) => {
    if (!date) {
      return 'Date unavailable'
    }

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return 'Date unavailable'
    }

    return parsedDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }

  // Format application status
  const formatStatus = (status) => {
    if (!status) {
      return 'Unknown'
    }

    return status
      .toLowerCase()
      .replace(/_/g, ' ')
      .replace(/\b\w/g, letter => letter.toUpperCase())
  }
   if (showJobs) {
  return (
    <JobListings
      initialJob={selectedJob}
      onBack={() => returnToDashboard(setShowJobs)}
    />
  )
}

  if (showResume) {
    return (
      <div>
        <nav className="dashboard-navbar">
          <div className="logo">
            Job<span>Connect</span>
          </div>

          <button
            onClick={() => returnToDashboard(setShowResume)}
            className="logout-btn"
          >
            Back to Dashboard
          </button>
        </nav>

        <Resume />
      </div>
    )
  }

  if (showApplications) {
    return (
      <MyApplications
        onBack={() => returnToDashboard(setShowApplications)}
      />
    )
  }

  if (showProfile) {
    return (
      <CandidateProfile
        onBack={() => returnToDashboard(setShowProfile)}
      />
    )
  }

  return (
    <div className="dashboard-page">

      <nav className="dashboard-navbar">
        <div className="logo">
          Job<span>Connect</span>
        </div>

        <button onClick={onLogout} className="logout-btn">
          Logout
        </button>
      </nav>

      <main className="dashboard-content">

        <section className="welcome-section">
          <p className="dashboard-tag">CANDIDATE DASHBOARD</p>

          <h1>
            Welcome, {user?.fullName || 'Candidate'}!
          </h1>

          <p>
            Find your next opportunity and take the next step in your career.
          </p>
        </section>

        <h2 className="candidate-overview-title">
          Dashboard Overview
        </h2>

        {loadingStats ? (
          <p>Loading dashboard statistics...</p>
        ) : statsError ? (
          <p>{statsError}</p>
        ) : (
          <section className="candidate-statistics">

            <div className="candidate-stat-card">
              <h3>Total Jobs Available</h3>
              <p>{stats.totalJobs}</p>
            </div>

            <div className="candidate-stat-card">
              <h3>Applications Submitted</h3>
              <p>{stats.totalApplications}</p>
            </div>

            <div className="candidate-stat-card">
              <h3>Under Review</h3>
              <p>{stats.underReview}</p>
            </div>

            <div className="candidate-stat-card">
              <h3>Shortlisted</h3>
              <p>{stats.shortlisted}</p>
            </div>

          </section>
        )}

        {/* Profile Completion Summary */}
        <section className="dashboard-profile-completion">

          <div className="dashboard-profile-header">
            <div>
              <h2>Profile Completion</h2>
              <p>Complete your profile to improve your job opportunities.</p>
            </div>

            <strong>
              {loadingProfile ? '...' : `${profileCompletion}%`}
            </strong>
          </div>

          <div className="dashboard-progress-background">
            <div
              className="dashboard-progress-fill"
              style={{
                width: `${profileCompletion}%`
              }}
            ></div>
          </div>

          <p className="dashboard-profile-message">
            {loadingProfile
              ? 'Loading profile information...'
              : profileCompletion === 100
                ? 'Your profile is complete!'
                : 'Add your remaining details to complete your profile.'}
          </p>

          <button
            className="dashboard-profile-btn"
            onClick={() => setShowProfile(true)}
          >
            {profileCompletion === 100
              ? 'View Profile'
              : 'Complete Your Profile'}
          </button>

        </section>

        {/* Recent Applications */}
        <section className="dashboard-recent-applications">

          <div className="recent-applications-header">
            <div>
              <h2>Recent Applications</h2>
              <p>Track your latest job applications.</p>
            </div>

            <button
              onClick={() => setShowApplications(true)}
              className="view-all-applications-btn"
            >
              View All Applications
            </button>
          </div>

          {loadingApplications ? (
            <p className="recent-applications-message">
              Loading recent applications...
            </p>
          ) : applicationsError ? (
            <p className="recent-applications-message">
              {applicationsError}
            </p>
          ) : recentApplications.length === 0 ? (
            <p className="recent-applications-message">
              You have not applied for any jobs yet. Explore jobs and submit your first application!
            </p>
          ) : (
            <div className="recent-applications-list">

              {recentApplications.map(application => {
                const statusClass = (application.applicationStatus || 'unknown')
                  .toLowerCase()
                  .replace(/_/g, '-')

                return (
                  <div
                    className="recent-application-card"
                    key={application.applicationId}
                  >

                    <div className="recent-application-details">
                      <h3>
                        {application.job?.jobTitle || 'Job title unavailable'}
                      </h3>

                      <p>
                        {application.job?.recruiter?.companyName || 'Company unavailable'}
                      </p>

                      <span>
                        {application.job?.location || 'Location unavailable'}
                      </span>

                      <small>
                        Applied on: {formatAppliedDate(application.appliedAt)}
                      </small>
                    </div>

                    <span className={`application-status-badge status-${statusClass}`}>
                      {formatStatus(application.applicationStatus)}
                    </span>

                  </div>
                )
              })}

            </div>
          )}

        </section>

        <h2 className="candidate-overview-title">
          Candidate Actions
        </h2>

        <section className="dashboard-stats">

          <div className="dashboard-card">
            <h2>Browse Jobs</h2>
            <p>Explore available job opportunities.</p>
            <button onClick={() => setShowJobs(true)}>
              Explore Jobs
            </button>
          </div>

          <div className="dashboard-card">
            <h2>My Applications</h2>
            <p>Track the status of your job applications.</p>
            <button onClick={() => setShowApplications(true)}>
              View Applications
            </button>
          </div>

          <div className="dashboard-card">
            <h2>My Profile</h2>
            <p>Manage your personal and professional details.</p>
            <button onClick={() => setShowProfile(true)}>
              Update Profile
            </button>
          </div>

          <div className="dashboard-card">
            <h2>My Resume</h2>
            <p>Upload and manage your resume.</p>
            <button onClick={() => setShowResume(true)}>
              Manage Resume
            </button>
          </div>

        </section>

      </main>

      <footer className="dashboard-footer">
        <p>© 2026 JobConnect. All rights reserved.</p>
      </footer>

    </div>
  )
}

export default CandidateDashboard
