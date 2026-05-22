import { useState } from 'react'
import { addToWaitlist, trackClick } from '../lib/supabase'
import { logToSheets } from '../lib/sheets'

const PERKS = [
  'Free Pro for life',
  'One of 1,000 founding explorers',
  'Priority early access at launch',
  'Your name in our explorer credits',
]

export default function WaitlistSection() {
  const [email, setEmail]       = useState('')
  const [state, setState]       = useState('idle')
  const [err, setErr]           = useState('')
  const [focused, setFocused]   = useState(false)
  const alreadyIn = localStorage.getItem('rc_wl') === '1'

  const domain = email.includes('@') ? email.split('@')[1] : null

  const submit = async (e) => {
    e.preventDefault()
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) { setErr('Enter a valid email address.'); return }
    setState('loading'); setErr('')
    trackClick('waitlist_submit')
    const res = await addToWaitlist(email.trim().toLowerCase())
    if (res.success) {
      setState('success')
      localStorage.setItem('rc_wl', '1')
      logToSheets({ email: email.trim().toLowerCase(), source: 'section' })
    }
    else { setState('error'); setErr(res.error || 'Something went wrong. Try again.') }
  }

  if (state === 'success' || alreadyIn) {
    return (
      <section className="wl2-wrap" id="waitlist">
        <div className="wl2-claimed" data-animate>
          <span className="wl2-claimed-tag">Access registered · Worldwide</span>
          <h2 className="wl2-claimed-h">You're<br/><span className="wl2-claimed-acc">in.</span></h2>
          <p className="wl2-claimed-sub">
            We'll reach out the moment Mileo launches in your area.<br/>
            Your founding explorer spot is reserved.
          </p>
          <div className="wl2-claimed-badge">
            <span className="wcb-label">FOUNDING EXPLORER</span>
            <span className="wcb-brand">MILEO · EARLY ACCESS 2025</span>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="wl2-wrap" id="waitlist">
      <div className="wl2-inner">

        {/* ── Left: statement ── */}
        <div className="wl2-left" data-animate>
          <p className="wl2-eyebrow">Early Explorers · 1,000 spots</p>
          <h2 className="wl2-h">
            Start<br/>
            uncovering<br/>
            <span className="wl2-acc">your world.</span>
          </h2>
          <ul className="wl2-perks">
            {PERKS.map((p, i) => (
              <li key={i} className="wl2-perk" style={{ '--pi': i }}>
                <span className="wl2-arrow">→</span>{p}
              </li>
            ))}
          </ul>
          <p className="wl2-note">No spam. No noise. Just your place among the first explorers.</p>
        </div>

        {/* ── Right: interactive form ── */}
        <div className="wl2-right" data-animate data-delay="2">
          <form className={`wl2-form${focused ? ' wl2-form--on' : ''}`} onSubmit={submit} noValidate>

            <div className="wl2-field">
              <span className="wl2-cursor">›</span>
              <input
                className="wl2-input"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                disabled={state === 'loading'}
                autoComplete="email"
              />
              {domain && <span className="wl2-domain">.{domain.split('.')[0]}</span>}
            </div>

            {err && <p className="wl2-err">{err}</p>}

            <button
              className={`wl2-btn${state === 'loading' ? ' wl2-btn--loading' : ''}`}
              type="submit"
              disabled={state === 'loading'}
            >
              {state === 'loading'
                ? <><span className="wl2-btn-spinner"/>Joining...</>
                : domain
                  ? `Join the first explorers →`
                  : 'Join the first explorers →'}
            </button>

            <div className="wl2-meta">
              <span>MILEO</span>
              <span>·</span>
              <span>EARLY ACCESS 2025</span>
              <span>·</span>
              <span>WORLDWIDE</span>
            </div>
          </form>
        </div>

      </div>
    </section>
  )
}
