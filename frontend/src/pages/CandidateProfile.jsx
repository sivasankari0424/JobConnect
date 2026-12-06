

import { useEffect, useState } from 'react'
import './CandidateProfile.css'

function CandidateProfile({ onBack }) {
  const [profile, setProfile] = useState({
    phone: '',
    education: '',
    skills: '',
    experienceYears: '',
    location: '',
    profileSummary: ''
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  // Calculate profile completion percentage
  const profileFields = [
    profile.phone,
    profile.education,
    profile.skills,
    profile.experienceYears,
    profile.location,
    profile.profileSummary
  ]

  const completedFields = profileFields.filter(
    field => String(field).trim() !== ''
  ).length

  const completionPercentage = Math.round(
    (completedFields / profileFields.length) * 100
  )

  // Load candidate profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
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
          throw new Error('Unable to load candidate profile')
        }

        const data = await response.json()

        setProfile({
          phone: data.phone || '',
          education: data.education || '',
          skills: data.skills || '',
          experienceYears: data.experienceYears ?? '',
          location: data.location || '',
          profileSummary: data.profileSummary || ''
        })
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [])

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target

    setProfile(previous => ({
      ...previous,
      [name]: value
    }))
  }

  // Save candidate profile
  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      setSaving(true)
      setMessage('')
      setError('')

      const token = localStorage.getItem('jobconnectToken')

      const response = await fetch(
        'http://localhost:8080/api/candidate/profile',
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            ...profile,
            experienceYears:
              profile.experienceYears === ''
                ? null
                : Number(profile.experienceYears)
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || 'Unable to save candidate profile'
        )
      }

      setProfile({
        phone: data.phone || '',
        education: data.education || '',
        skills: data.skills || '',
        experienceYears: data.experienceYears ?? '',
        location: data.location || '',
        profileSummary: data.profileSummary || ''
      })

      setMessage('Profile saved successfully!')
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <p className="profile-loading">Loading candidate profile...</p>
  }

  return (
    <div className="candidate-profile-page">

      <nav className="profile-navbar">
        <h2>
          Job<span>Connect</span>
        </h2>

        <button onClick={onBack}>
          Back to Dashboard
        </button>
      </nav>

      <main className="candidate-profile-content">

        <div className="profile-heading">
          <p>YOUR PROFILE</p>
          <h1>Candidate Profile</h1>
          <span>
            Add your professional details to improve your job opportunities.
          </span>
        </div>

        {/* Profile Completion Section */}
        <div className="profile-completion-card">

          <div className="completion-header">
            <h2>Profile Completion</h2>
            <strong>{completionPercentage}%</strong>
          </div>

          <div className="completion-progress-background">
            <div
              className="completion-progress-fill"
              style={{ width: `${completionPercentage}%` }}
            ></div>
          </div>

          <p>
            {completedFields} out of 6 profile fields completed.
          </p>

          {completionPercentage === 100 ? (
            <span className="completion-message">
              Your profile is complete!
            </span>
          ) : (
            <span className="completion-message">
              Complete the remaining fields to reach 100%.
            </span>
          )}

        </div>

        <form onSubmit={handleSubmit} className="candidate-profile-form">

          <div className="profile-form-group">
            <label className="profile-label">Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={profile.phone}
              onChange={handleChange}
              maxLength="20"
              placeholder="Enter your phone number"
            />
          </div>

          <div className="profile-form-group">
            <label className="profile-label">Education</label>
            <input
              type="text"
              name="education"
              value={profile.education}
              onChange={handleChange}
              maxLength="200"
              placeholder="Example: B.E Computer Science"
            />
          </div>

          <div className="profile-form-group">
            <label className="profile-label">Technical Skills</label>
            <textarea
              name="skills"
              value={profile.skills}
              onChange={handleChange}
              maxLength="1000"
              placeholder="Example: Java, Spring Boot, React, MySQL"
              rows="3"
            />
          </div>

          <div className="profile-form-group">
            <label className="profile-label">Experience (Years)</label>
            <input
              type="number"
              name="experienceYears"
              value={profile.experienceYears}
              onChange={handleChange}
              min="0"
              step="0.1"
              placeholder="Enter experience in years"
            />
          </div>

          <div className="profile-form-group">
            <label className="profile-label">Location</label>
            <input
              type="text"
              name="location"
              value={profile.location}
              onChange={handleChange}
              maxLength="150"
              placeholder="Enter your location"
            />
          </div>

          <div className="profile-form-group">
            <label className="profile-label">Professional Summary</label>
            <textarea
              name="profileSummary"
              value={profile.profileSummary}
              onChange={handleChange}
              maxLength="2000"
              placeholder="Write a short professional introduction"
              rows="5"
            />
          </div>

          {message && (
            <p className="profile-success">{message}</p>
          )}

          {error && (
            <p className="profile-error">{error}</p>
          )}

          <button
            type="submit"
            className="save-profile-btn"
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save Profile'}
          </button>

        </form>

      </main>

    </div>
  )
}

export default CandidateProfile
