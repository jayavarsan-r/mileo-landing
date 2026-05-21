import { useState, useEffect } from 'react'
import { getAdminData } from '../lib/supabase'

const SESSION_KEY = 'rc_admin_auth'
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'roadclaim-admin'

function formatDate(iso) {
  return new Date(iso).toLocaleString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(sessionStorage.getItem(SESSION_KEY) === '1')
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState('')

  const [loading, setLoading] = useState(false)
  const [data, setData] = useState(null)

  const login = (e) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, '1')
      setAuthed(true)
    } else {
      setAuthError('Incorrect password.')
    }
  }

  const signOut = () => {
    sessionStorage.removeItem(SESSION_KEY)
    setAuthed(false)
    setData(null)
  }

  useEffect(() => {
    if (!authed) return
    setLoading(true)
    getAdminData().then(d => {
      setData(d)
      setLoading(false)
    })
  }, [authed])

  if (!authed) {
    return (
      <div className="admin-page">
        <div className="admin-login">
          <div className="admin-logo">RoadClaim</div>
          <h1 className="admin-title">Admin Dashboard</h1>
          <form onSubmit={login}>
            <input
              className="admin-input"
              type="password"
              placeholder="Admin password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoFocus
            />
            <button className="admin-submit" type="submit">Sign In</button>
            {authError && <p className="admin-error">{authError}</p>}
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="admin-page">
      <div className="admin-dashboard">
        <div className="admin-header">
          <h1 className="admin-dashboard-title">Waitlist Dashboard</h1>
          <button className="admin-signout" onClick={signOut}>Sign out</button>
        </div>

        {loading && <p className="admin-loading">Loading data...</p>}

        {data && (
          <>
            <div className="admin-stats-row">
              <div className="admin-stat-card">
                <div className="admin-stat-value">{data.count}</div>
                <div className="admin-stat-label">Total signups</div>
              </div>
              <div className="admin-stat-card">
                <div className="admin-stat-value">
                  {(data.clicks['hero_primary_cta'] || 0) + (data.clicks['nav_cta'] || 0) + (data.clicks['waitlist_cta_click'] || 0)}
                </div>
                <div className="admin-stat-label">CTA clicks</div>
              </div>
              <div className="admin-stat-card">
                <div className="admin-stat-value">{data.clicks['waitlist_submit'] || 0}</div>
                <div className="admin-stat-label">Form submissions</div>
              </div>
            </div>

            {Object.keys(data.clicks).length > 0 && (
              <div style={{ marginBottom: 40 }}>
                <div className="admin-table-title">Click Breakdown</div>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Event</th>
                      <th>Count</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(data.clicks)
                      .sort((a, b) => b[1] - a[1])
                      .map(([event, count]) => (
                        <tr key={event}>
                          <td>{event}</td>
                          <td className="mono">{count}</td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}

            <div>
              <div className="admin-table-title">Recent Signups</div>
              {data.recent.length === 0 ? (
                <p style={{ color: 'var(--text-tertiary)', fontSize: 14 }}>
                  No signups yet. Share the page to get started.
                </p>
              ) : (
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Email</th>
                      <th>Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.recent.map((row, i) => (
                      <tr key={row.email}>
                        <td className="mono" style={{ color: 'var(--text-tertiary)' }}>{i + 1}</td>
                        <td>{row.email}</td>
                        <td className="mono" style={{ color: 'var(--text-tertiary)' }}>
                          {formatDate(row.created_at)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
