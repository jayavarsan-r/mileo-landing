import { useState } from 'react'
import { addToWaitlist, trackClick } from '../lib/supabase'

export default function WaitlistSection() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState('idle')
  const [err, setErr] = useState('')
  const alreadyIn = localStorage.getItem('rc_wl') === '1'

  const submit = async (e) => {
    e.preventDefault()
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) { setErr('Please enter a valid email address.'); return }
    setState('loading')
    setErr('')
    trackClick('waitlist_submit')
    const res = await addToWaitlist(email.trim().toLowerCase())
    if (res.success) { setState('success'); localStorage.setItem('rc_wl', '1') }
    else { setState('error'); setErr(res.error || 'Something went wrong. Please try again.') }
  }

  return (
    <section className="wl-wrap" id="waitlist">
      <div className="wl-inner">
        <div className="wl-tag" data-animate>
          <span className="wl-dot" />
          Early Access
        </div>

        <h2 className="wl-h" data-animate data-delay="1">
          Start documenting<br/>your India.
        </h2>

        <p className="wl-sub" data-animate data-delay="2">
          Every road you ride. Every territory you cross. A growing library of every
          place you've ever been — claimed, documented, yours forever.
          RoadClaim launches in South India first.
        </p>

        <div className="wl-perks" data-animate data-delay="3">
          <span className="wl-perk">1,000 Founding Rider spots</span>
          <span className="wl-perk">Free Pro for life</span>
          <span className="wl-perk">South India first</span>
        </div>

        {state === 'success' || alreadyIn ? (
          <div className="wl-success" data-animate>
            You are in. We will reach out when RoadClaim launches in your area.
          </div>
        ) : (
          <form className="wl-form" onSubmit={submit} noValidate data-animate data-delay="4">
            <input
              className="wl-input"
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              disabled={state === 'loading'}
            />
            <button
              className="wl-btn"
              type="submit"
              disabled={state === 'loading'}
              onClick={() => trackClick('waitlist_cta_click')}
            >
              {state === 'loading' ? 'Joining...' : 'Join the Waitlist'}
            </button>
          </form>
        )}

        {err && <p className="wl-error">{err}</p>}
        <p className="wl-privacy" data-animate>No spam. No notifications until launch. Just your spot.</p>
      </div>
    </section>
  )
}
