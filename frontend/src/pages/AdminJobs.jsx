
import { useState, useEffect } from 'react'
import './AdminJobs.css'

function AdminJobs({ onBack }) {

  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [closingJobId, setClosingJobId] = useState(null)

  // Fetch all jobs
  const fetchJobs = async () => {
    try {
      setLoading(true)
      setError('')

      const token = localStorage.getItem('jobconnectToken')

      const response = await fetch(
        'http://localhost:8080/api/admin/jobs',
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      )

      if (!response.ok) {
        throw new Error('Unable to load jobs.')
      }

      const data = await response.json()
      setJobs(data)

    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchJobs()
  }, [])

  // Admin closes a job
  const handleCloseJob = async (jobId) => {

    const confirmClose = window.confirm(
      'Are you sure you want to close this job?'
    )

    if (!confirmClose) {
      return
    }

    try {
      setClosingJobId(jobId)
      setError('')
      setMessage('')

      const token = localStorage.getItem('jobconnectToken')

      const response = await fetch(
        `http://localhost:8080/api/admin/jobs/${jobId}/close`,
        {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      )

      if (!response.ok) {
        throw new Error('Unable to close this job.')
      }

      setJobs(previousJobs =>
        previousJobs.map(job =>
          job.jobId === jobId
            ? { ...job, status: 'CLOSED' }
            : job
        )
      )

      setMessage(`Job ID ${jobId} closed successfully.`)

    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setClosingJobId(null)
    }
  }

  return (
    <div className="admin-jobs-page">

      <div className="admin-jobs-header">

        <button onClick={onBack} className="admin-jobs-back-btn">
          ← Back to Dashboard
        </button>

        <h1>Manage Jobs</h1>
        <p>View and monitor all job listings on JobConnect.</p>

      </div>

      {message && (
        <p className="admin-jobs-success">{message}</p>
      )}

      {error && (
        <p className="admin-jobs-error">{error}</p>
      )}

      {loading ? (
        <p className="admin-jobs-message">Loading jobs...</p>
      ) : jobs.length === 0 ? (
        <p className="admin-jobs-message">No jobs found.</p>
      ) : (
        <div className="admin-jobs-table-container">

          <table className="admin-jobs-table">

            <thead>
              <tr>
                <th>Job ID</th>
                <th>Job Title</th>
                <th>Company</th>
                <th>Job Type</th>
                <th>Location</th>
                <th>Status</th>
                <th>Posted At</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {jobs.map((job) => (
                <tr key={job.jobId}>

                  <td>{job.jobId}</td>
                  <td>{job.jobTitle}</td>
                  <td>{job.companyName}</td>
                  <td>{job.jobType}</td>
                  <td>{job.location}</td>

                  <td>
                    <span className={`admin-job-status ${job.status?.toLowerCase()}`}>
                      {job.status}
                    </span>
                  </td>

                  <td>
                    {job.postedAt
                      ? new Date(job.postedAt).toLocaleString()
                      : 'N/A'}
                  </td>

                  <td>
                    {job.status === 'OPEN' ? (
                      <button
                        className="admin-close-job-btn"
                        onClick={() => handleCloseJob(job.jobId)}
                        disabled={closingJobId === job.jobId}
                      >
                        {closingJobId === job.jobId
                          ? 'Closing...'
                          : 'Close Job'}
                      </button>
                    ) : (
                      <span className="admin-job-closed-text">
                        Already Closed
                      </span>
                    )}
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

export default AdminJobs
