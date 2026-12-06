
import { useState, useEffect } from 'react'
import './AdminApplications.css'

function AdminApplications({ onBack }) {

  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const token = localStorage.getItem('jobconnectToken')

        const response = await fetch(
          'http://localhost:8080/api/admin/applications',
          {
            method: 'GET',
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          }
        )

        if (!response.ok) {
          throw new Error('Unable to load applications.')
        }

        const data = await response.json()
        setApplications(data)

      } catch (err) {
        setError(err.message || 'Something went wrong.')
      } finally {
        setLoading(false)
      }
    }

    fetchApplications()
  }, [])

  return (
    <div className="admin-applications-page">

      <div className="admin-applications-header">

        <button
          onClick={onBack}
          className="admin-applications-back-btn"
        >
          ← Back to Dashboard
        </button>

        <h1>Manage Applications</h1>

        <p>View and monitor all job applications on JobConnect.</p>

      </div>

      {error && (
        <p className="admin-applications-error">{error}</p>
      )}

      {loading ? (
        <p className="admin-applications-message">
          Loading applications...
        </p>
      ) : applications.length === 0 ? (
        <p className="admin-applications-message">
          No applications found.
        </p>
      ) : (

        <div className="admin-applications-table-container">

          <table className="admin-applications-table">

            <thead>
              <tr>
                <th>Application ID</th>
                <th>Candidate Name</th>
                <th>Candidate Email</th>
                <th>Job Title</th>
                <th>Company</th>
                <th>Status</th>
                <th>Applied At</th>
              </tr>
            </thead>

            <tbody>
              {applications.map(application => (
                <tr key={application.applicationId}>

                  <td>{application.applicationId}</td>
                  <td>{application.candidateName}</td>
                  <td>{application.candidateEmail}</td>
                  <td>{application.jobTitle}</td>
                  <td>{application.companyName}</td>

                  <td>
                    <span
                      className={`admin-application-status ${application.applicationStatus?.toLowerCase()}`}
                    >
                      {application.applicationStatus}
                    </span>
                  </td>

                  <td>
                    {application.appliedAt
                      ? new Date(application.appliedAt).toLocaleString()
                      : 'N/A'}
                  </td>

                </tr>
              ))}
            </tbody>

          </table>

        </div>
      )}

    </div>
  )
}

export default AdminApplications
