
import { useState, useEffect } from 'react'
import './MyApplications.css'

function MyApplications({ onBack }) {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const token = localStorage.getItem('jobconnectToken')

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await fetch(
          'http://localhost:8080/api/applications/my-applications',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        if (!response.ok) {
          throw new Error('Failed to load applications')
        }

        const data = await response.json()
        setApplications(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchApplications()
  }, [])

  const getStatusClass = (status) => {
    switch (status) {
      case 'SHORTLISTED':
        return 'status-shortlisted'
      case 'REJECTED':
        return 'status-rejected'
      case 'UNDER_REVIEW':
        return 'status-review'
      case 'WITHDRAWN':
        return 'status-withdrawn'
      default:
        return 'status-applied'
    }
  }

  return (
    <div className="applications-page">
      <div className="applications-container">

        <button className="applications-back-btn" onClick={onBack}>
          ← Back to Dashboard
        </button>

        <h1>My Applications</h1>

        <p className="applications-subtitle">
          Track your job applications and their current status.
        </p>

        {loading && <p className="applications-loading">Loading applications...</p>}

        {error && <p className="applications-error">{error}</p>}

        {!loading && !error && applications.length === 0 && (
          <div className="applications-empty">
            <h2>No Applications Yet</h2>
            <p>You haven't applied for any jobs yet.</p>
          </div>
        )}

        {!loading && !error && applications.length > 0 && (
          <div className="applications-list">
            {applications.map((application) => (
              <div className="application-card" key={application.applicationId}>

                <div className="application-header">
                  <div>
                    <h2>{application.job?.jobTitle || 'Job Title'}</h2>

                    <p className="application-company">
                      {application.job?.recruiter?.companyName || 'Company'}
                    </p>
                  </div>

                  <span className={`application-status ${getStatusClass(application.applicationStatus)}`}>
                    {application.applicationStatus?.replaceAll('_', ' ')}
                  </span>
                </div>

                <div className="application-details">
                  <p>
                    <strong>Location:</strong>{' '}
                    {application.job?.location || 'Not specified'}
                  </p>

                  <p>
                    <strong>Job Type:</strong>{' '}
                    {application.job?.jobType?.replaceAll('_', ' ') || 'Not specified'}
                  </p>

                  <p>
                    <strong>Applied On:</strong>{' '}
                    {application.appliedAt
                      ? new Date(application.appliedAt).toLocaleString()
                      : 'Not available'}
                  </p>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  )
}

export default MyApplications
