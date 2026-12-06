

import { useState, useEffect } from 'react'
import './JobListings.css'

function JobListings({ onBack, initialJob }) {
  const [jobs, setJobs] = useState([])
  const [applications, setApplications] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  const [selectedJob, setSelectedJob] = useState(null)
  const [coverLetter, setCoverLetter] = useState('')
  const [applyMessage, setApplyMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchJobsAndApplications()
  }, [])

  const fetchJobsAndApplications = async () => {
    try {
      const token = localStorage.getItem('jobconnectToken')

      if (!token) {
        throw new Error('Please login first.')
      }

      // Fetch available jobs
      const jobsResponse = await fetch(
        'http://localhost:8080/api/jobs',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      if (!jobsResponse.ok) {
        throw new Error(`Failed to fetch jobs (${jobsResponse.status})`)
      }

     const jobsData = await jobsResponse.json()
setJobs(jobsData)

// Automatically select the job chosen on the homepage
if (initialJob) {
  const matchingJob = jobsData.find(
    job => job.jobId === initialJob.jobId
  )

  if (matchingJob) {
    setSelectedJob(matchingJob)
    setCoverLetter('')
    setApplyMessage('')
  }
}

      // Fetch candidate's existing applications
      const applicationsResponse = await fetch(
        'http://localhost:8080/api/applications/my-applications',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      if (!applicationsResponse.ok) {
        throw new Error(
          `Failed to fetch applications (${applicationsResponse.status})`
        )
      }

      const applicationsData = await applicationsResponse.json()

      // Store applications using Job ID
      const applicationMap = {}

      applicationsData.forEach((application) => {
        const jobId = application.job?.jobId

        if (jobId != null) {
          applicationMap[jobId] = application.applicationStatus
        }
      })

      setApplications(applicationMap)

    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleApply = async (event) => {
    event.preventDefault()

    if (!coverLetter.trim()) {
      setApplyMessage('Please enter your cover letter.')
      return
    }

    try {
      setSubmitting(true)
      setApplyMessage('')

      const token = localStorage.getItem('jobconnectToken')

      const response = await fetch(
        `http://localhost:8080/api/applications/apply/${selectedJob.jobId}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            coverLetter: coverLetter.trim()
          })
        }
      )

      const data = await response.json().catch(() => null)

      if (!response.ok) {
        throw new Error(
          data?.message || data?.error || 'Application failed.'
        )
      }

      // Update application status immediately
      setApplications((previous) => ({
        ...previous,
        [selectedJob.jobId]: data?.applicationStatus || 'APPLIED'
      }))

      setApplyMessage('Application submitted successfully!')
      setCoverLetter('')
      setSelectedJob(null)

    } catch (error) {
      setApplyMessage(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  const filteredJobs = jobs.filter((job) =>
    job.jobTitle?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="job-listings-page">

      <header className="jobs-header">
        <h1>Explore Jobs</h1>
        <p>Find the right opportunity for your career.</p>

        <input
          type="text"
          placeholder="Search job title..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <button onClick={onBack}>Back to Dashboard</button>
      </header>

      <main className="jobs-container">

        {loading && <p>Loading jobs...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && filteredJobs.length === 0 && (
          <p>No jobs found.</p>
        )}

        {filteredJobs.map((job) => {
          const applicationStatus = applications[job.jobId]

          return (
            <div className="listing-card" key={job.jobId}>
              <h2>{job.jobTitle}</h2>

              <p>
                <strong>Company:</strong>{' '}
                {job.recruiter?.companyName || 'Not specified'}
              </p>

              <p>
                <strong>Location:</strong>{' '}
                {job.location || 'Not specified'}
              </p>

              <p>
                <strong>Job Type:</strong>{' '}
                {job.jobType || 'Not specified'}
              </p>

              <p>
                <strong>Salary:</strong>{' '}
                {job.salaryMin != null && job.salaryMax != null
                  ? `₹${job.salaryMin} - ₹${job.salaryMax}`
                  : 'Not specified'}
              </p>

              <p>
                <strong>Experience:</strong>{' '}
                {job.experienceRequired || 'Not specified'}
              </p>

              <p>
                <strong>Required Skills:</strong>{' '}
                {job.requiredSkills || 'Not specified'}
              </p>

              <p className="job-description">
                {job.jobDescription}
              </p>

              {applicationStatus ? (
                <div className="application-status">
                  <button disabled>
                    Already Applied
                  </button>

                  <p>
                    <strong>Application Status:</strong>{' '}
                    {applicationStatus.replaceAll('_', ' ')}
                  </p>
                </div>
              ) : (
                <button
                  className="apply-job-btn"
                  onClick={() => {
                    setSelectedJob(job)
                    setCoverLetter('')
                    setApplyMessage('')
                  }}
                >
                  Apply Now
                </button>
              )}
            </div>
          )
        })}

      </main>

      {selectedJob && (
        <div className="application-form">
          <h2>Apply for {selectedJob.jobTitle}</h2>

          <form onSubmit={handleApply}>
            <label className="job-application-label">Cover Letter</label>

            <textarea
              value={coverLetter}
              onChange={(event) => setCoverLetter(event.target.value)}
              placeholder="Write why you are suitable for this job..."
              maxLength={5000}
              rows={6}
              required
            />

            <p>{coverLetter.length}/5000 characters</p>

            <button type="submit" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Application'}
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedJob(null)
                setApplyMessage('')
              }}
              disabled={submitting}
            >
              Cancel
            </button>

            {applyMessage && <p>{applyMessage}</p>}
          </form>
        </div>
      )}

    </div>
  )
}

export default JobListings
