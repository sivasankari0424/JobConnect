

import { useState, useEffect } from 'react'
import './RecruiterApplicants.css'

function RecruiterApplicants({ onBack }) {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingId, setUpdatingId] = useState(null)
  const [updateMessage, setUpdateMessage] = useState('')

  const token = localStorage.getItem('jobconnectToken')

  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        const response = await fetch(
          'http://localhost:8080/api/applications/recruiter-applications',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        if (!response.ok) {
          throw new Error('Failed to load applicants')
        }

        const data = await response.json()
        setApplications(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchApplicants()
  }, [])

  const handleStatusChange = async (applicationId, newStatus) => {
    setUpdatingId(applicationId)
    setUpdateMessage('')
    setError('')

    try {
      const response = await fetch(
        `http://localhost:8080/api/applications/${applicationId}/status`,
        {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            status: newStatus
           })
        }
      )

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(errorText || 'Failed to update application status')
      }

      const updatedApplication = await response.json()

      setApplications((previousApplications) =>
        previousApplications.map((application) =>
          application.applicationId === applicationId
            ? updatedApplication
            : application
        )
      )

      setUpdateMessage('Application status updated successfully!')
    } catch (err) {
      setError(err.message)
    } finally {
      setUpdatingId(null)
    }
  }

  return (
    <div className="recruiter-applicants-page">
      <div className="recruiter-applicants-container">

        <button className="applicants-back-btn" onClick={onBack}>
          ← Back to Dashboard
        </button>

        <h1>Job Applicants</h1><br></br>

        <p className="applicants-subtitle">
          View candidates who have applied for your job postings.
        </p>

        {loading && (
          <p className="applicants-loading">Loading applicants...</p>
        )}

        {error && (
          <p className="applicants-error">{error}</p>
        )}

        {updateMessage && (
          <p className="applicants-success">{updateMessage}</p>
        )}

        {!loading && !error && applications.length === 0 && (
          <div className="applicants-empty">
            <h2>No Applicants Yet</h2>
            <p>No candidates have applied for your jobs yet.</p>
          </div>
        )}

        {!loading && applications.length > 0 && (
          <div className="applicants-list">

            {applications.map((application) => (
              <div
                className="applicant-card"
                key={application.applicationId}
              >
                <div className="applicant-header">
                  <div>
                    <h2>
                      {application.candidate?.user?.fullName || 'Candidate'}
                    </h2>

                    <p>
                      {application.candidate?.user?.email || 'Email not available'}
                    </p>
                  </div>

                  <span className={`applicant-status status-${application.applicationStatus?.toLowerCase().replaceAll('_', '-')}`}>
                    {application.applicationStatus?.replaceAll('_', ' ')}
                  </span>
                </div>

                <div className="applicant-details">
                  <p>
                    <strong>Job Applied:</strong>{' '}
                    {application.job?.jobTitle || 'Not available'}
                  </p>

                  <p>
                    <strong>Location:</strong>{' '}
                    {application.candidate?.location || 'Not specified'}
                  </p>

                  <p>
                    <strong>Phone:</strong>{' '}
                    {application.candidate?.phone || 'Not provided'}
                  </p>

                  <p>
                    <strong>Education:</strong>{' '}
                    {application.candidate?.education || 'Not provided'}
                  </p>

                  <p>
                    <strong>Skills:</strong>{' '}
                    {application.candidate?.skills || 'Not provided'}
                  </p>

                  <p>
                    <strong>Experience:</strong>{' '}
                    {application.candidate?.experienceYears ?? 0} years
                  </p>

                  <p>
                    <strong>Applied On:</strong>{' '}
                    {application.appliedAt
                      ? new Date(application.appliedAt).toLocaleString()
                      : 'Not available'}
                  </p>
                </div>

                <div className="applicant-cover-letter">
                  <h3>Cover Letter</h3>
                  <p>
                    {application.coverLetter || 'No cover letter provided.'}
                  </p>
                </div>

                <div className="applicant-status-control">
                  <label
                        className="applicant-status-label"
                        htmlFor={`status-${application.applicationId}`}
                      >
                    Update Application Status
                  </label>

                  <select
                    id={`status-${application.applicationId}`}
                    value={application.applicationStatus}
                    disabled={updatingId === application.applicationId}
                    onChange={(event) =>
                      handleStatusChange(
                        application.applicationId,
                        event.target.value
                      )
                    }
                  >
                    <option value="APPLIED">Applied</option>
                    <option value="UNDER_REVIEW">Under Review</option>
                    <option value="SHORTLISTED">Shortlisted</option>
                    <option value="REJECTED">Rejected</option>
                  </select>

                  {updatingId === application.applicationId && (
                    <span className="status-updating">
                      Updating...
                    </span>
                  )}
                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  )
}

export default RecruiterApplicants
