import { useEffect, useRef, useState } from 'react'
import { trackClick } from '../lib/supabase'

const TICKER_MESSAGES = [
  'Arjun uncovered 23 new streets this weekend',
  "Priya just crossed 42% of Chennai explored",
  'Meera rediscovered a ride from 2022',
  'Rahul unlocked a hidden route near Munnar',
  'Kavin explored 312 km this month',
  'Someone just uncovered a new district in Kerala',
  'A new memory was added to Coorg Circuit',
  'Ravi completed his first exploration streak',
]

function PhoneMockup() {
  return (
    <div className="hero-phone-wrap">
      <div className="phone-mockup">
        <div className="phone-notch" />
        <div className="phone-screen">
          <svg
            className="phone-map-svg"
            viewBox="0 0 260 420"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* dark map background */}
            <rect width="260" height="420" fill="#0f1a2b" />

            {/* road grid */}
            {[60, 120, 180, 240, 300, 360].map(y => (
              <line key={`h${y}`} x1="0" y1={y} x2="260" y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            ))}
            {[50, 100, 150, 200].map(x => (
              <line key={`v${x}`} x1={x} y1="0" x2={x} y2="420" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            ))}

            {/* major roads */}
            <path d="M 0,128 Q 80,112 130,105 Q 180,98 260,92" stroke="rgba(255,255,255,0.10)" strokeWidth="1.5" fill="none" />
            <path d="M 0,55 Q 65,50 130,48 Q 195,46 260,52" stroke="rgba(255,255,255,0.10)" strokeWidth="1.5" fill="none" />

            {/* claimed district polygons */}
            <polygon points="65,55 115,48 128,88 95,102 60,88" fill="rgba(255,79,44,0.50)" stroke="rgba(255,79,44,0.85)" strokeWidth="0.8" />
            <polygon points="115,48 158,43 170,80 140,92 128,88" fill="rgba(255,79,44,0.50)" stroke="rgba(255,79,44,0.85)" strokeWidth="0.8" />
            <polygon points="60,88 95,102 105,142 72,155 50,128" fill="rgba(255,79,44,0.50)" stroke="rgba(255,79,44,0.85)" strokeWidth="0.8" />
            <polygon points="95,102 128,88 140,92 145,132 115,148 100,135" fill="rgba(255,79,44,0.50)" stroke="rgba(255,79,44,0.85)" strokeWidth="0.8" />
            <polygon points="140,92 170,80 178,118 152,132 140,118" fill="rgba(255,79,44,0.50)" stroke="rgba(255,79,44,0.85)" strokeWidth="0.8" />
            <polygon points="38,38 72,32 72,55 48,68 30,55" fill="rgba(255,79,44,0.50)" stroke="rgba(255,79,44,0.85)" strokeWidth="0.8" />
            <polygon points="38,55 72,55 65,88 40,95 28,75" fill="rgba(255,79,44,0.50)" stroke="rgba(255,79,44,0.85)" strokeWidth="0.8" />
            <polygon points="105,142 140,132 148,168 115,178 100,162" fill="rgba(255,79,44,0.50)" stroke="rgba(255,79,44,0.85)" strokeWidth="0.8" />

            {/* GPS dot position indicator */}
            <circle cx="128" cy="88" r="5" fill="#FF4F2C">
              <animate attributeName="r" values="5;8;5" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="1;0.4;1" dur="2s" repeatCount="indefinite" />
            </circle>
            <circle cx="128" cy="88" r="3" fill="#FF4F2C" />
          </svg>
        </div>

        <div className="phone-stats-bar">
          <div className="phone-stat">
            <span className="phone-stat-value">68%</span>
            <span className="phone-stat-label">of Chennai</span>
          </div>
          <div className="phone-stat-divider" />
          <div className="phone-stat">
            <span className="phone-stat-value">412</span>
            <span className="phone-stat-label">roads</span>
          </div>
          <div className="phone-stat-divider" />
          <div className="phone-stat">
            <span className="phone-stat-value">14</span>
            <span className="phone-stat-label">this month</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function ActivityTicker() {
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setIndex(i => (i + 1) % TICKER_MESSAGES.length)
        setVisible(true)
      }, 500)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="hero-ticker">
      <span className="ticker-dot" />
      <span
        className="ticker-text"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(8px)',
          transition: 'opacity 0.5s ease, transform 0.5s ease',
        }}
      >
        {TICKER_MESSAGES[index]}
      </span>
    </div>
  )
}

export default function Hero({ onWaitlistClick }) {
  const topoRef = useRef(null)
  const [hideScroll, setHideScroll] = useState(false)

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const y = window.scrollY
          if (topoRef.current) {
            topoRef.current.style.transform = `translate3d(0, ${y * 0.25}px, 0)`
          }
          setHideScroll(y > 100)
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleCTA = () => {
    trackClick('hero_primary_cta')
    onWaitlistClick?.()
  }

  const scrollToHow = () => {
    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero">
      {/* video background */}
      <div className="hero-video-wrap">
        <iframe
          src="https://www.youtube.com/embed/IHiLAIr2s_4?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&iv_load_policy=3&playlist=IHiLAIr2s_4"
          title="hero background"
          allow="autoplay; encrypted-media"
          allowFullScreen={false}
        />
      </div>
      <div className="hero-scrim" />

      {/* topology overlay with parallax */}
      <div className="hero-topo" ref={topoRef} />

      <div className="hero-content">
        <div className="hero-text">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dot" />
            Now building the future of exploration
          </div>

          <h1 className="hero-headline">
            Track, complete, and<br />
            <span className="hero-headline-accent">relive</span> your world.
          </h1>

          <p className="hero-sub">
            Mileo automatically maps your journeys, uncovers the places you've explored,
            and turns your movement through the world into a living story of memories,
            progression, and discovery.
          </p>

          <div className="hero-ctas">
            <button className="btn-primary" onClick={handleCTA}>
              Claim Early Explorer Access
            </button>
            <button className="btn-secondary" onClick={scrollToHow}>
              See Your World Unfold
            </button>
          </div>

          <ActivityTicker />
        </div>

        <PhoneMockup />
      </div>

      <div className={`scroll-indicator${hideScroll ? ' hidden' : ''}`}>
        <div className="scroll-dot" />
      </div>
    </section>
  )
}
