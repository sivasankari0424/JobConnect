
import { useState } from 'react'
import './Login.css'

function Login({ onBack, onLoginSuccess, onSignUp }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (event) => {
    event.preventDefault()

    setMessage('')
    setLoading(true)

    try {
      const response = await fetch(
        'http://localhost:8080/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email,
            password
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || data.error || 'Login failed!'
        )
      }

      localStorage.setItem('jobconnectToken', data.token)

      const loggedInUser = {
        userId: data.userId,
        fullName: data.fullName,
        email: data.email,
        role: data.role
      }

      localStorage.setItem(
        'jobconnectUser',
        JSON.stringify(loggedInUser)
      )

      onLoginSuccess(loggedInUser)

    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Welcome Back!</h1>

        <p className="login-subtitle">
          Login to continue your JobConnect journey.
        </p>

        <form onSubmit={handleLogin}>
          <label className="login-label">
            Email Address
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label className="login-label">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {message && (
          <p className="login-subtitle">
            {message}
          </p>
        )}

        <p className="register-link">
          Don't have an account?{' '}
          <a
            href="#signup"
            onClick={(event) => {
              event.preventDefault()
              onSignUp()
            }}
          >
            Sign Up
          </a>
        </p>

        <button
          type="button"
          className="back-home"
          onClick={onBack}
        >
          ← Back to Home
        </button>
      </div>
    </div>
  )
}

export default Login
