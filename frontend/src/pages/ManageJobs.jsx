
import { useState, useEffect } from 'react'
import './ManageJobs.css'

function ManageJobs({ onBack }) {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const token = localStorage.getItem('jobconnectToken')

  const [formData, setFormData] = useState({
    jobTitle: '',
    description: '',
    jobType: 'FULL_TIME',
    location: '',
    salaryMin: '',
    salaryMax: '',
    requiredSkills: '',
    experienceRequired: ''
  })

  const fetchMyJobs = async () => {
    try {
      const response = await fetch(
        'http://localhost:8080/api/jobs/my-jobs',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      if (!response.ok) {
        throw new Error('Failed to load your jobs')
      }

      const data = await response.json()
      setJobs(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMyJobs()
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setMessage('')

    if (
      formData.salaryMin !== '' &&
      formData.salaryMax !== '' &&
      Number(formData.salaryMax) < Number(formData.salaryMin)
    ) {
      setError('Maximum salary cannot be less than minimum salary')
      return
    }

    setSubmitting(true)

    try {
      const response = await fetch('http://localhost:8080/api/jobs', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          salaryMin: formData.salaryMin === '' ? null : Number(formData.salaryMin),
          salaryMax: formData.salaryMax === '' ? null : Number(formData.salaryMax)
        })
      })

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(errorText || 'Failed to create job')
      }

      setMessage('Job posted successfully!')

      setFormData({
        jobTitle: '',
        description: '',
        jobType: 'FULL_TIME',
        location: '',
        salaryMin: '',
        salaryMax: '',
        requiredSkills: '',
        experienceRequired: ''
      })

      await fetchMyJobs()
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const handleCloseJob = async (jobId) => {
    const confirmed = window.confirm(
      'Are you sure you want to close this job?'
    )

    if (!confirmed) return

    setError('')
    setMessage('')

    try {
      const response = await fetch(
        `http://localhost:8080/api/jobs/${jobId}/close`,
        {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(errorText || 'Failed to close job')
      }

      setMessage('Job closed successfully!')
      await fetchMyJobs()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="manage-jobs-page">
      <div className="manage-jobs-container">

        <button className="manage-back-btn" onClick={onBack}>
          ← Back to Dashboard
        </button>

        <h1>Manage Jobs</h1>
        <p className="manage-jobs-subtitle">
          Create job postings and manage your existing opportunities.
        </p>

        {error && <p className="manage-error">{error}</p>}
        {message && <p className="manage-success">{message}</p>}

        <section className="create-job-section">
          <h2>Post a New Job</h2>

          <form onSubmit={handleSubmit}>
            <div className="manage-form-group">
              <label className="manage-label">Job Title *</label>
              <input
                type="text"
                name="jobTitle"
                value={formData.jobTitle}
                onChange={handleChange}
                placeholder="Example: Java Developer"
                required
              />
            </div>

            <div className="manage-form-group">
              <label className="manage-label">Job Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the job responsibilities..."
                rows="5"
                required
              />
            </div>

            <div className="manage-form-row">
              <div className="manage-form-group">
                <label className="manage-label">Job Type *</label>
                <select
                  name="jobType"
                  value={formData.jobType}
                  onChange={handleChange}
                  required
                >
                  <option value="FULL_TIME">Full Time</option>
                  <option value="PART_TIME">Part Time</option>
                  <option value="INTERNSHIP">Internship</option>
                  <option value="CONTRACT">Contract</option>
                </select>
              </div>

              <div className="manage-form-group">
                <label className="manage-label">Location *</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Example: Chennai / Remote"
                  required
                />
              </div>
            </div>

            <div className="manage-form-row">
              <div className="manage-form-group">
                <label className="manage-label">Minimum Salary</label>
                <input
                  type="number"
                  name="salaryMin"
                  value={formData.salaryMin}
                  onChange={handleChange}
                  min="0"
                  placeholder="Example: 20000"
                />
              </div>

              <div className="manage-form-group">
                <label className="manage-label">Maximum Salary</label>
                <input
                  type="number"
                  name="salaryMax"
                  value={formData.salaryMax}
                  onChange={handleChange}
                  min="0"
                  placeholder="Example: 40000"
                />
              </div>
            </div>

            <div className="manage-form-group">
              <label className="manage-label">Required Skills</label>
              <input
                type="text"
                name="requiredSkills"
                value={formData.requiredSkills}
                onChange={handleChange}
                placeholder="Java, Spring Boot, MySQL"
              />
            </div>

            <div className="manage-form-group">
              <label className="manage-label">Experience Required</label>
              <input
                type="text"
                name="experienceRequired"
                value={formData.experienceRequired}
                onChange={handleChange}
                placeholder="Example: Fresher / 0-2 years"
              />
            </div>

            <button
              type="submit"
              className="create-job-btn"
              disabled={submitting}
            >
              {submitting ? 'Posting...' : 'Post Job'}
            </button>
          </form>
        </section>

        <section className="my-jobs-section">
          <h2>My Job Postings</h2>

          {loading && <p>Loading your jobs...</p>}

          {!loading && jobs.length === 0 && (
            <p className="no-jobs-message">
              You haven't posted any jobs yet.
            </p>
          )}

          {!loading && jobs.length > 0 && (
            <div className="manage-jobs-list">
              {jobs.map((job) => (
                <div className="manage-job-card" key={job.jobId}>
                  <div className="manage-job-header">
                    <h3>{job.jobTitle}</h3>
                    <span className={`manage-job-status status-${job.status?.toLowerCase()}`}>
                      {job.status}
                    </span>
                  </div>

                  <p><strong>Location:</strong> {job.location}</p>
                  <p><strong>Type:</strong> {job.jobType}</p>
                  <p><strong>Skills:</strong> {job.requiredSkills || 'Not specified'}</p>
                  <p><strong>Experience:</strong> {job.experienceRequired || 'Not specified'}</p>

                  {job.status === 'OPEN' && (
                    <button
                      className="close-job-btn"
                      onClick={() => handleCloseJob(job.jobId)}
                    >
                      Close Job
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

      </div>
    </div>
  )
}

export default ManageJobs
