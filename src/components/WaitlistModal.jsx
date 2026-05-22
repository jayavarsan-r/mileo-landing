import { useState, useEffect } from 'react'
import { addToWaitlist, trackClick } from '../lib/supabase'
import { logToSheets } from '../lib/sheets'

const PERKS = [
  'Free Pro plan for life',
  'One of 1,000 founding explorers',
  'Priority early access at launch',
  'Your name in our explorer credits',
]

export default function WaitlistModal({ onClose }) {
  const [email, setEmail] = useState('')
  const [state, setState] = useState('idle')
  const [err, setErr]     = useState('')

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const submit = async (e) => {
    e.preventDefault()
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) { setErr('Enter a valid email address.'); return }
    setState('loading'); setErr('')
    trackClick('modal_waitlist_submit')
    const res = await addToWaitlist(email.trim().toLowerCase())
    if (res.success) {
      setState('success')
      localStorage.setItem('rc_wl', '1')
      logToSheets({ email: email.trim().toLowerCase(), source: 'modal' })
    }
    else { setState('error'); setErr(res.error || 'Something went wrong. Try again.') }
  }

  return (
    <div className="wm-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="wm-card" onClick={e => e.stopPropagation()}>

        {/* ── Left: form panel ── */}
        <div className="wm-left">
          <button className="wm-close" onClick={onClose} aria-label="Close">✕</button>

          {state === 'success' ? (
            <div className="wm-success">
              <div className="wm-success-badge">FOUNDING EXPLORER · LOCKED IN</div>
              <h2 className="wm-success-h">You're<br/><span className="wm-acc">in.</span></h2>
              <p className="wm-success-sub">
                We'll reach you the moment Mileo launches.<br/>
                Your founding explorer spot is permanently reserved.
              </p>
            </div>
          ) : (
            <>
              <p className="wm-eyebrow">Early Explorers · 1,000 spots</p>
              <h2 className="wm-title">Start your<br/>exploration journey.</h2>
              <p className="wm-sub">
                Enter your email to lock in your place.<br/>
                Free Pro for life — no spam, ever.
              </p>

              <form className="wm-form" onSubmit={submit} noValidate>
                <label className="wm-label">Email Address</label>
                <input
                  className="wm-input"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setErr('') }}
                  disabled={state === 'loading'}
                  autoFocus
                  autoComplete="email"
                />
                {err && <p className="wm-err">{err}</p>}
                <button
                  className={`wm-btn${state === 'loading' ? ' wm-btn--loading' : ''}`}
                  type="submit"
                  disabled={state === 'loading'}
                >
                  {state === 'loading' ? 'Joining...' : 'Join the first explorers →'}
                </button>
              </form>

              <p className="wm-footnote">No spam. No noise. Just your place among the first explorers.</p>
            </>
          )}
        </div>

        {/* ── Right: brand panel ── */}
        <div className="wm-right">
          <div className="wm-brand">
            <span className="wm-brand-dot" />
            <span className="wm-brand-name">Mileo</span>
          </div>

          <h3 className="wm-right-h">
            Every journey<br/>you've explored,<br/>
            <span className="wm-right-acc">remembered forever.</span>
          </h3>

          <ul className="wm-perks">
            {PERKS.map((p, i) => (
              <li key={i} className="wm-perk">
                <span className="wm-perk-arrow">→</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>

          <div className="wm-riders">
            <div className="wm-rider-dots">
              {[...Array(6)].map((_, i) => (
                <span key={i} className="wm-rider-dot" style={{ '--ri': i }} />
              ))}
            </div>
            <p className="wm-riders-label">247 explorers already joined the journey</p>
          </div>
        </div>

      </div>
    </div>
  )
}
