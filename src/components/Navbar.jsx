import { useEffect, useState } from 'react'
import { trackClick } from '../lib/supabase'

export default function Navbar({ onWaitlistClick }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  const handleCTA = () => {
    trackClick('nav_cta')
    onWaitlistClick?.()
  }

  return (
    <nav className={`nav${scrolled ? ' bg' : ''}`}>
      <div className="nav-logo">
        <span className="nav-logo-dot" />
        RoadClaim
      </div>

      <ul className="nav-links">
        <li><a href="#features" onClick={e => { e.preventDefault(); scrollTo('features') }}>Features</a></li>
        <li><a href="#how-it-works" onClick={e => { e.preventDefault(); scrollTo('how-it-works') }}>How It Works</a></li>
        <li><a href="#routes" onClick={e => { e.preventDefault(); scrollTo('routes') }}>Routes</a></li>
      </ul>

      <button className="nav-btn" onClick={handleCTA}>Join the Waitlist</button>
    </nav>
  )
}
