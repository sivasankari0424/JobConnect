
import { useState, useEffect, useRef } from 'react'
import './App.css'

import Login from './pages/Login'
import Register from './pages/Register'
import CandidateDashboard from './pages/CandidateDashboard'
import RecruiterDashboard from './pages/RecruiterDashboard'
import AdminDashboard from './pages/AdminDashboard'

function App() {
  const [showLogin, setShowLogin] = useState(false)
  const [showRegister, setShowRegister] = useState(false)

  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem('jobconnectUser')
    const token = localStorage.getItem('jobconnectToken')

    if (savedUser && token) {
      try {
        return JSON.parse(savedUser)
      } catch (error) {
        return null
      }
    }

    return null
  })

  const [keyword, setKeyword] = useState('')
  const [location, setLocation] = useState('')
  const [jobs, setJobs] = useState([])
  const [selectedJob, setSelectedJob] = useState(null)
  const [statistics, setStatistics] = useState({
  availableJobs: 0,
  totalCompanies: 0,
  totalJobSeekers: 0
})
  const [searchMessage, setSearchMessage] = useState('')
  const [loadingJobs, setLoadingJobs] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  const resultsRef = useRef(null)
  // Load real homepage statistics from backend
useEffect(() => {
  const loadStatistics = async () => {
    try {
      const response = await fetch(
        'http://localhost:8080/api/admin/public-statistics'
      )

      if (!response.ok) {
        throw new Error('Unable to load homepage statistics')
      }

      const data = await response.json()
      setStatistics(data)

    } catch (error) {
      console.error('Statistics loading error:', error)
    }
  }

  loadStatistics()
}, [])

  // Load open jobs automatically when homepage opens
  useEffect(() => {
    const loadFeaturedJobs = async () => {
      setLoadingJobs(true)
      setSearchMessage('')

      try {
        const response = await fetch(
          'http://localhost:8080/api/jobs'
        )

        if (!response.ok) {
          throw new Error('Unable to load available jobs.')
        }

        const data = await response.json()
        setJobs(data)

      } catch (error) {
        setJobs([])
        setSearchMessage(
          error.message || 'Unable to load jobs.'
        )
      } finally {
        setLoadingJobs(false)
      }
    }

    loadFeaturedJobs()
  }, [])

  // Scroll to job results after searching
  useEffect(() => {
    if (hasSearched && !loadingJobs) {
      resultsRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    }
  }, [hasSearched, loadingJobs])

  // Scroll to top when Login or Register opens
  useEffect(() => {
    if (showLogin || showRegister) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    }
  }, [showLogin, showRegister])

  const handleLoginSuccess = (user) => {
    setCurrentUser(user)
    setShowLogin(false)
    setShowRegister(false)
  }

  const handleLogout = () => {
    localStorage.removeItem('jobconnectToken')
    localStorage.removeItem('jobconnectUser')

    setCurrentUser(null)
    setShowLogin(false)
    setShowRegister(false)
  }

  // Search jobs using keyword and location
  const handleSearchJobs = async (event) => {
    event.preventDefault()

    setLoadingJobs(true)
    setSearchMessage('')
    setHasSearched(true)

    try {
      const params = new URLSearchParams()

      if (keyword.trim()) {
        params.append('keyword', keyword.trim())
      }

      if (location.trim()) {
        params.append('location', location.trim())
      }

      const response = await fetch(
        `http://localhost:8080/api/jobs/search?${params.toString()}`
      )

      if (!response.ok) {
        throw new Error('Unable to search jobs. Please try again.')
      }

      const data = await response.json()
      setJobs(data)

      if (data.length === 0) {
        setSearchMessage(
          'No matching open jobs found. Try different keywords or location.'
        )
      }

    } catch (error) {
      setJobs([])
      setSearchMessage(
        error.message || 'Something went wrong.'
      )
    } finally {
      setLoadingJobs(false)
    }
  }
    // Search when a visitor clicks a popular keyword
const handlePopularSearch = (searchKeyword) => {
  setKeyword(searchKeyword)
  setHasSearched(true)

  const params = new URLSearchParams()
  params.append('keyword', searchKeyword)

  setLoadingJobs(true)
  setSearchMessage('')

  fetch(`http://localhost:8080/api/jobs/search?${params.toString()}`)
    .then(response => {
      if (!response.ok) {
        throw new Error('Unable to search jobs. Please try again.')
      }
      return response.json()
    })
    .then(data => {
      setJobs(data)

      if (data.length === 0) {
        setSearchMessage(
          'No matching open jobs found. Try another keyword.'
        )
      }
    })
    .catch(error => {
      setJobs([])
      setSearchMessage(error.message || 'Something went wrong.')
    })
    .finally(() => {
      setLoadingJobs(false)
    })
}
    const handleViewJob = (job) => {
  setSelectedJob(job)

  setTimeout(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }, 0)
}
  if (currentUser?.role === 'CANDIDATE') {
  return (
    <CandidateDashboard
      user={currentUser}
      onLogout={handleLogout}
      selectedJob={selectedJob}
    />
  )
}

  if (currentUser?.role === 'RECRUITER') {
    return (
      <RecruiterDashboard
        user={currentUser}
        onLogout={handleLogout}
      />
    )
  }

  if (currentUser?.role === 'ADMIN') {
    return (
      <AdminDashboard
        user={currentUser}
        onLogout={handleLogout}
      />
    )
  }

  if (showRegister) {
    return (
      <Register
        onBack={() => setShowRegister(false)}
        onLogin={() => {
          setShowRegister(false)
          setShowLogin(true)
        }}
      />
    )
  }

  if (showLogin) {
    return (
      <Login
        onBack={() => setShowLogin(false)}
        onLoginSuccess={handleLoginSuccess}
        onSignUp={() => {
          setShowLogin(false)
          setShowRegister(true)
        }}
      />
    )
  }

  return (
    <div className="jobconnect">
      <nav className="navbar">
        <div className="logo">
          Job<span>Connect</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#jobs">Find Jobs</a>
          <a href="#companies">Companies</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-buttons">
          <button
            className="login-btn"
            onClick={() => setShowLogin(true)}
          >
            Login
          </button>

          <button
            className="signup-btn"
            onClick={() => setShowRegister(true)}
          >
            Sign Up
          </button>
        </div>
            </nav>

      {selectedJob && (
        <section className="selected-job-details">
          <h2>{selectedJob.jobTitle}</h2>

          <p>
            <strong>Company:</strong>{' '}
            {selectedJob.recruiter?.companyName || 'Not specified'}
          </p>

          <p>
            <strong>Location:</strong>{' '}
            {selectedJob.location || 'Not specified'}
          </p>

          <p>
            <strong>Job Type:</strong>{' '}
            {selectedJob.jobType?.replace('_', ' ')}
          </p>

          <p>
            <strong>Experience:</strong>{' '}
            {selectedJob.experienceRequired || 'Not specified'}
          </p>

          <p>
            <strong>Required Skills:</strong>{' '}
            {selectedJob.requiredSkills || 'Not specified'}
          </p>

          <p>
            <strong>Salary:</strong>{' '}
            {selectedJob.salaryMin ?? 'Not specified'}
            {' - '}
            {selectedJob.salaryMax ?? 'Not specified'}
          </p>

          <h3>Job Description</h3>

          <p>
            {selectedJob.jobDescription || 'No description available.'}
          </p>

          <button
            className="apply-btn"
            onClick={() => setShowLogin(true)}
          >
            Login to Apply
          </button>

          <button
            onClick={() => setSelectedJob(null)}
          >
            Back to Jobs
          </button>
        </section>
      )}

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="hero-tag">YOUR CAREER STARTS HERE</p>

          <h1>
            Find Your <span>Dream Job</span>
            <br />
            Build Your Future
          </h1>

          <p className="hero-description">
            Discover exciting opportunities, connect with top companies,
            and take the next step in your professional journey.
          </p>

          <form className="search-box" onSubmit={handleSearchJobs}>
            <input
              type="text"
              placeholder="Job title or keyword"
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
            />

            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
            />

            <button type="submit" disabled={loadingJobs}>
              {loadingJobs ? 'Searching...' : 'Search Jobs'}
            </button>
          </form>

         <div className="popular-searches">
  <span>Popular: </span>

  <button
    type="button"
    onClick={() => handlePopularSearch('Java Developer')}
  >
    Java Developer
  </button>

  <span> · </span>

  <button
    type="button"
    onClick={() => handlePopularSearch('Frontend Developer')}
  >
    Frontend Developer
  </button>

  <span> · </span>

  <button
    type="button"
    onClick={() => handlePopularSearch('Data Analyst')}
  >
    Data Analyst
  </button>
</div>
        </div>
      </section>
<section className="stats">
  <div>
    <h2>{statistics.availableJobs.toLocaleString('en-IN')}</h2>
    <p>Available Jobs</p>
  </div>

  <div>
    <h2>{statistics.totalCompanies.toLocaleString('en-IN')}</h2>
    <p>Companies</p>
  </div>

  <div>
    <h2>{statistics.totalJobSeekers.toLocaleString('en-IN')}</h2>
    <p>Job Seekers</p>
  </div>
</section>
      <section
        className="featured-jobs"
        id="jobs"
        ref={resultsRef}
      >
        <div className="section-heading">
          <p className="hero-tag">CAREER OPPORTUNITIES</p>

          <h2>
            {hasSearched ? 'Search Results' : 'Explore Latest Jobs'}
          </h2>

          <p>
            {hasSearched
              ? 'Matching open jobs from JobConnect.'
              : 'Discover the latest open opportunities from our database.'}
          </p>
        </div>

        {loadingJobs && (
          <p>Loading available jobs...</p>
        )}

        {!loadingJobs && searchMessage && (
          <p>{searchMessage}</p>
        )}

        {!loadingJobs && jobs.map((job) => (
          <div className="job-card" key={job.jobId}>
            <div>
              <h3>{job.jobTitle}</h3>

              <p>
                {job.recruiter?.companyName || 'Company not specified'}
                {' · '}
                {job.location || 'Location not specified'}
              </p>

              <p>
                {job.requiredSkills || 'Skills not specified'}
              </p>

              <p>
                {job.jobType?.replace('_', ' ')}
                {' · '}
                {job.experienceRequired || 'Experience not specified'}
              </p>

              <p>
                Salary: {job.salaryMin ?? 'Not specified'}
                {' - '}
                {job.salaryMax ?? 'Not specified'}
              </p>
            </div>

            <button
              className="apply-btn"
              onClick={() => handleViewJob(job)}
            >
              View Job
            </button>
          </div>
        ))}

        {!loadingJobs && !searchMessage && jobs.length === 0 && !hasSearched && (
          <p>No open jobs are currently available.</p>
        )}
      </section>

      <section className="companies" id="companies">
        <h2>Connecting Talent With Opportunity</h2>

        <p>
          A smarter way for candidates and recruiters to find the right match.
        </p>
      </section>

      <footer id="about">
        <div className="logo">
          Job<span>Connect</span>
        </div>

        <p>Connecting talent with opportunity.</p>
        <p>© 2026 JobConnect. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App

