
import { useState } from 'react'
import './Register.css'

function Register({ onBack, onLogin }) {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('CANDIDATE')

  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleRegister = async (event) => {
    event.preventDefault()

    setMessage('')
    setSuccess(false)
    setLoading(true)

    try {
      const response = await fetch(
        'http://localhost:8080/api/auth/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            fullName,
            email,
            password,
            role
          })
        }
      )

      const data = await response.text()

      if (!response.ok) {
        throw new Error(data || 'Registration failed!')
      }

      setSuccess(true)
      setMessage(data || 'Account created successfully!')

      setFullName('')
      setEmail('')
      setPassword('')
      setRole('CANDIDATE')

    } catch (error) {
      setSuccess(false)
      setMessage(error.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="register-page">
      <div className="register-card">

        <h1>Create Your Account</h1>

        <p className="register-subtitle">
          Join JobConnect and discover new opportunities.
        </p>

        <form onSubmit={handleRegister}>
          <label className="register-label">Full Name</label>

          <input
            type="text"
            placeholder="Enter your full name"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            minLength="3"
            maxLength="100"
            required
          />

          <label className="register-label">Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label className="register-label">Password</label>

          <input
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength="8"
            required
          />

          <label className="register-label">Account Type</label>

          <select
            value={role}
            onChange={(event) => setRole(event.target.value)}
            required
          >
            <option value="CANDIDATE">Candidate</option>
            <option value="RECRUITER">Recruiter</option>
          </select>

          <button type="submit" disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        {message && (
          <p className={success ? 'register-success' : 'register-error'}>
            {message}
          </p>
        )}

        <p className="register-login-link">
          Already have an account?{' '}
          <a
            href="#login"
            onClick={(event) => {
              event.preventDefault()
              onLogin()
            }}
          >
            Login
          </a>
        </p>

        <button
          type="button"
          className="register-back-btn"
          onClick={onBack}
        >
          ← Back to Home
        </button>

      </div>
    </div>
  )
}

export default Register
