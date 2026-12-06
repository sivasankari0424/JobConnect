
import { useState, useEffect } from 'react'
import './RecruiterProfile.css'

function RecruiterProfile({ onBack }) {
  const [profile, setProfile] = useState({
    companyName: '',
    website: '',
    description: '',
    location: '',
    phone: ''
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const token = localStorage.getItem('jobconnectToken')

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch(
          'http://localhost:8080/api/recruiter/profile',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        if (!response.ok) {
          throw new Error('Failed to load company profile')
        }

        const data = await response.json()

        setProfile({
          companyName: data.companyName || '',
          website: data.website || '',
          description: data.description || '',
          location: data.location || '',
          phone: data.phone || ''
        })
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target

    setProfile((previousProfile) => ({
      ...previousProfile,
      [name]: value
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSaving(true)
    setError('')
    setMessage('')

    try {
      const response = await fetch(
        'http://localhost:8080/api/recruiter/profile',
        {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(profile)
        }
      )

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(errorText || 'Failed to update company profile')
      }

      const updatedProfile = await response.json()

      setProfile({
        companyName: updatedProfile.companyName || '',
        website: updatedProfile.website || '',
        description: updatedProfile.description || '',
        location: updatedProfile.location || '',
        phone: updatedProfile.phone || ''
      })

      setMessage('Company profile updated successfully!')
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="recruiter-profile-page">
        <p className="profile-loading">Loading company profile...</p>
      </div>
    )
  }

  return (
    <div className="recruiter-profile-page">
      <div className="recruiter-profile-container">

        <button className="profile-back-btn" onClick={onBack}>
          ← Back to Dashboard
        </button>

        <h1>Company Profile</h1>

        <p className="profile-subtitle">
          Add and manage your company information.
        </p>

        {error && <p className="profile-error">{error}</p>}
        {message && <p className="profile-success">{message}</p>}

        <form className="company-profile-form" onSubmit={handleSubmit}>

          <div className="profile-form-group">
            <label className="profile-label">Company Name</label>
            <input
              type="text"
              name="companyName"
              value={profile.companyName}
              onChange={handleChange}
              placeholder="Enter company name"
              maxLength="150"
            />
          </div>

          <div className="profile-form-group">
            <label className="profile-label">Company Website</label>
            <input
              type="url"
              name="website"
              value={profile.website}
              onChange={handleChange}
              placeholder="https://www.example.com"
              maxLength="255"
            />
          </div>

          <div className="profile-form-group">
            <label className="profile-label">Company Description</label>
            <textarea
              name="description"
              value={profile.description}
              onChange={handleChange}
              placeholder="Tell candidates about your company"
              rows="5"
              maxLength="2000"
            />
          </div>

          <div className="profile-form-group">
            <label className="profile-label">Company Location</label>
            <input
              type="text"
              name="location"
              value={profile.location}
              onChange={handleChange}
              placeholder="Enter company location"
              maxLength="150"
            />
          </div>

          <div className="profile-form-group">
            <label className="profile-label">Contact Phone</label>
            <input
              type="tel"
              name="phone"
              value={profile.phone}
              onChange={handleChange}
              placeholder="Enter contact number"
              maxLength="20"
            />
          </div>

          <button
            type="submit"
            className="save-profile-btn"
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save Company Profile'}
          </button>

        </form>
      </div>
    </div>
  )
}

export default RecruiterProfile
