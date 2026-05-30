import React, { useState } from 'react'

const BASE = process.env.REACT_APP_API_URL

function AuthForm({ onAuth }) {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    try {
      const res = await fetch(`${BASE}/auth/${mode}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message)
      onAuth(data.token)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f0f2f5', fontFamily: "'Segoe UI', sans-serif" }}>
      <div style={{ width: '100%', maxWidth: '380px', padding: '0 16px' }}>
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <h1 style={{ margin: '0 0 4px 0', fontSize: '24px', fontWeight: '700', color: '#1976d2' }}>Project Tracker</h1>
          <p style={{ margin: 0, color: '#8c8c8c', fontSize: '14px' }}>Manage your tasks in one place</p>
        </div>

        <div style={{ background: 'white', padding: '32px', borderRadius: '8px', boxShadow: '0 2px 12px rgba(0,0,0,0.1)' }}>
          <h2 style={{ margin: '0 0 24px 0', fontSize: '18px', fontWeight: '600', color: '#333' }}>
            {mode === 'login' ? 'Sign in' : 'Create account'}
          </h2>

          {error && (
            <div style={{ background: '#fff2f0', border: '1px solid #ffccc7', color: '#cf1322', padding: '8px 12px', borderRadius: '4px', marginBottom: '16px', fontSize: '14px' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <label htmlFor="auth-email" style={{ fontSize: '13px', fontWeight: '500', color: '#555' }}>Email</label>
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              style={{ padding: '9px 10px', borderRadius: '4px', border: '1px solid #d9d9d9', fontSize: '14px', outline: 'none' }}
            />
            <label htmlFor="auth-password" style={{ fontSize: '13px', fontWeight: '500', color: '#555' }}>Password</label>
            <input
              id="auth-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              placeholder="Minimum 6 characters"
              style={{ padding: '9px 10px', borderRadius: '4px', border: '1px solid #d9d9d9', fontSize: '14px', outline: 'none' }}
            />
            <button
              type="submit"
              disabled={submitting}
              style={{ padding: '10px', marginTop: '8px', background: submitting ? '#90caf9' : '#1976d2', color: 'white', border: 'none', borderRadius: '4px', cursor: submitting ? 'not-allowed' : 'pointer', fontWeight: '500', fontSize: '15px' }}
            >
              {submitting ? '...' : mode === 'login' ? 'Sign in' : 'Register'}
            </button>
          </form>

          <p style={{ marginTop: '20px', textAlign: 'center', fontSize: '14px', color: '#8c8c8c', margin: '20px 0 0 0' }}>
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button
              onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(null) }}
              style={{ background: 'none', border: 'none', color: '#1976d2', cursor: 'pointer', padding: 0, fontWeight: '500', fontSize: '14px' }}
            >
              {mode === 'login' ? 'Register' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default AuthForm
