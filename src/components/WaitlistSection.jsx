import { useState } from 'react'
import { addToWaitlist, trackClick } from '../lib/supabase'

const PERKS = [
  'Free Pro for life',
  '1,000 founding rider spots',
  'Priority early access at launch',
  'Your name in launch credits',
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
    if (res.success) { setState('success'); localStorage.setItem('rc_wl', '1') }
    else { setState('error'); setErr(res.error || 'Something went wrong. Try again.') }
  }

  if (state === 'success' || alreadyIn) {
    return (
      <section className="wl2-wrap" id="waitlist">
        <div className="wl2-claimed" data-animate>
          <span className="wl2-claimed-tag">Claim registered · Worldwide</span>
          <h2 className="wl2-claimed-h">You're<br/><span className="wl2-claimed-acc">in.</span></h2>
          <p className="wl2-claimed-sub">
            We'll reach out the moment RoadClaim launches in your area.<br/>
            Your founding spot is reserved.
          </p>
          <div className="wl2-claimed-badge">
            <span className="wcb-label">FOUNDING RIDER</span>
            <span className="wcb-brand">ROADCLAIM · BETA 2025</span>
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
          <p className="wl2-eyebrow">Founding Riders · 1,000 spots</p>
          <h2 className="wl2-h">
            Claim<br/>
            your<br/>
            <span className="wl2-acc">world.</span>
          </h2>
          <ul className="wl2-perks">
            {PERKS.map((p, i) => (
              <li key={i} className="wl2-perk" style={{ '--pi': i }}>
                <span className="wl2-arrow">→</span>{p}
              </li>
            ))}
          </ul>
          <p className="wl2-note">No spam. No noise. Just your spot.</p>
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
                ? <><span className="wl2-btn-spinner"/>Claiming...</>
                : domain
                  ? `Claim your territory →`
                  : 'Claim your territory →'}
            </button>

            <div className="wl2-meta">
              <span>ROADCLAIM</span>
              <span>·</span>
              <span>BETA 2025</span>
              <span>·</span>
              <span>WORLDWIDE</span>
            </div>
          </form>
        </div>

      </div>
    </section>
  )
}
