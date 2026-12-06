
import { useState, useEffect } from 'react'
import './Resume.css'

function Resume() {
  const [resumes, setResumes] = useState([])
  const [selectedFile, setSelectedFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const token = localStorage.getItem('jobconnectToken')

  const fetchResumes = async () => {
    try {
      const response = await fetch(
        'http://localhost:8080/api/resumes/my-resumes',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      if (!response.ok) {
        throw new Error('Unable to load resumes')
      }

      const data = await response.json()
      setResumes(data)
    } catch (err) {
      setError(err.message)
    }
  }

  useEffect(() => {
    fetchResumes()
  }, [])

  const handleUpload = async (e) => {
    e.preventDefault()

    if (!selectedFile) {
      setError('Please select a resume file.')
      return
    }

    const formData = new FormData()
    formData.append('file', selectedFile)

    setLoading(true)
    setMessage('')
    setError('')

    try {
      const response = await fetch(
        'http://localhost:8080/api/resumes/upload',
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`
          },
          body: formData
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          typeof data === 'string'
            ? data
            : data.message || 'Resume upload failed'
        )
      }

      setMessage('Resume uploaded successfully!')
      setSelectedFile(null)
      e.target.reset()

      await fetchResumes()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="resume-page">
      <div className="resume-container">
        <h1>My Resumes</h1>  <br></br>
        <p className="resume-subtitle">
          Upload and manage your resumes in JobConnect.
        </p>

        <form className="resume-upload-form" onSubmit={handleUpload}>
         <label className="resume-label" htmlFor="resumeFile">Select Resume (PDF)</label>
          <input
            id="resumeFile"
            type="file"
            accept=".pdf,application/pdf"
            onChange={(e) => setSelectedFile(e.target.files[0])}
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Uploading...' : 'Upload Resume'}
          </button>
        </form>

        {message && <p className="resume-success">{message}</p>}
        {error && <p className="resume-error">{error}</p>}

        <h2>Uploaded Resumes</h2>

        {resumes.length === 0 ? (
          <p>No resumes uploaded yet.</p>
        ) : (
          <div className="resume-list">
            {resumes.map((resume) => (
              <div className="resume-card" key={resume.resumeId}>
                <div>
                  <h3>{resume.fileName}</h3>
                  <p>
                    Uploaded: {new Date(resume.uploadedAt).toLocaleString()}
                  </p>
                  <span>
                    {resume.isDefault ? 'Default Resume' : 'Other Resume'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Resume
