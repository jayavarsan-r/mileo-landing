import { useRef, useEffect, useState } from 'react'

function useDrawOn(ref) {
  const [drawn, setDrawn] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setDrawn(true); obs.disconnect() }
    }, { threshold: 0.25 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [ref])
  return drawn
}

const PAST_RIDES = [
  { dist: '247 km', label: 'Kodaikanal Loop', date: '14 Mar', tag: 'NEW DISTRICT' },
  { dist: '183 km', label: 'Coorg Circuit',   date: '02 Feb', tag: 'ROAD CLAIMED' },
  { dist: '98 km',  label: 'Nandi Hills',     date: '19 Jan', tag: 'EXPLORED' },
]

export default function FeatureBento() {
  const routeRef = useRef(null)
  const drawn    = useDrawOn(routeRef)

  return (
    <section className="bento-wrap" id="features">
      <div className="bento-inner">
        <div className="bento-header">
          <p className="bento-tag" data-animate>What RoadClaim does</p>
          <h2 className="bento-title" data-animate data-delay="1">
            Claim roads. Claim territories.<br/>Remember everything.
          </h2>
        </div>

        <div className="bento-grid">

          {/* ── Card 1 (full): GPS route — roads + territories ── */}
          <div className={`bento-card bento-card-top${drawn ? ' drawn' : ''}`} ref={routeRef} data-animate>
            <div className="bento-text">
              <p className="bento-label">Roads + Territories</p>
              <h3 className="bento-heading">Every road ridden.<br/>Every district crossed.<br/>Both yours. Forever.</h3>
              <p className="bento-desc">
                Your GPS track is matched to real road geometry. Every road
                you ride glows on your map. Every district boundary you cross
                is permanently claimed as your territory.
              </p>
              <div className="bento-proof-list">
                <div className="bento-proof">Roads matched to OpenStreetMap — exact, not approximate</div>
                <div className="bento-proof">District territories claimed the moment you cross the boundary</div>
                <div className="bento-proof">Auto-starts at riding speed — phone stays in your pocket</div>
              </div>
            </div>

            {/* Route trace SVG — same path, ghost fills with yellow */}
            <div className="bento-visual bento-route-visual">
              <svg viewBox="0 0 420 280" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                {[56,112,168,224].map(y => (
                  <line key={y} x1="0" y1={y} x2="420" y2={y} stroke="rgba(255,255,255,0.025)" strokeWidth="1"/>
                ))}
                {[84,168,252,336].map(x => (
                  <line key={x} x1={x} y1="0" x2={x} y2="280" stroke="rgba(255,255,255,0.025)" strokeWidth="1"/>
                ))}
                {/* Background road grid (unridden) */}
                <path d="M 20,250 Q 80,230 140,215 L 200,200 Q 258,185 310,165 L 370,140 Q 398,126 415,110"
                  fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="5" strokeLinecap="round"/>
                <path d="M 50,260 Q 90,210 120,180 Q 160,140 200,115 Q 248,86 300,72 L 380,55"
                  fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="3.5" strokeLinecap="round"/>
                {/* Ghost — complete ridden route, visible before animation */}
                <path
                  d="M 20,250 Q 80,230 140,215 L 200,200 Q 258,185 310,165 L 370,140 Q 398,126 415,110"
                  fill="none" stroke="rgba(212,200,74,0.18)" strokeWidth="2.5" strokeLinecap="round"
                />
                {/* Animated fill — covers ghost with yellow */}
                <path
                  className="bento-ridden-path"
                  d="M 20,250 Q 80,230 140,215 L 200,200 Q 258,185 310,165 L 370,140 Q 398,126 415,110"
                  fill="none" stroke="var(--cine-acc)" strokeWidth="2.5" strokeLinecap="round"
                />
                {/* Start */}
                <circle cx="20" cy="250" r="5"  fill="var(--cine-acc)"/>
                <circle cx="20" cy="250" r="10" fill="none" stroke="var(--cine-acc)" strokeWidth="1" opacity="0.3"/>
                {/* Destination */}
                {drawn && <>
                  <circle cx="415" cy="110" r="4" fill="rgba(255,255,255,0.65)"/>
                  <circle cx="415" cy="110" r="8" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
                </>}
                <text x="210" y="272" fill="rgba(255,255,255,0.20)" fontSize="9.5"
                  fontFamily="monospace" textAnchor="middle" letterSpacing="1.5">
                  31.4% KARNATAKA · 9 DISTRICTS CLAIMED
                </text>
              </svg>
            </div>
          </div>

          {/* ── Card 2 (half): Territory + Roads — abstract dots ── */}
          <div className="bento-card bento-card-half" data-animate data-delay="1">
            <div className="bento-text">
              <p className="bento-label">Claim Roads + Territories</p>
              <h3 className="bento-heading">Roads you ride.<br/>Districts you cross.<br/>All permanently yours.</h3>
              <p className="bento-desc">
                RoadClaim tracks both: every road segment ridden and every district
                territory claimed. Your map grows with every journey — two layers of
                ownership, one ride at a time.
              </p>
            </div>
            <div className="bento-visual bento-abstract-visual">
              <div className="bento-big-stat">
                <span className="bento-big-n">739</span>
                <span className="bento-big-l">Districts<br/>to claim</span>
              </div>
              <div className="bento-dots-grid">
                {Array.from({ length: 48 }, (_, i) => (
                  <div key={i} className={`bento-dot${i < 9 ? ' lit' : ''}`}/>
                ))}
              </div>
            </div>
          </div>

          {/* ── Card 3 (half): Ride library / archive ── */}
          <div className="bento-card bento-card-half" data-animate data-delay="2">
            <div className="bento-text">
              <p className="bento-label">Your Ride Library</p>
              <h3 className="bento-heading">Go back to every ride<br/>you've ever taken.</h3>
              <p className="bento-desc">
                Every journey is automatically saved — route, roads, territories,
                stats. Scroll through your entire riding history.
                Your India, documented.
              </p>
            </div>
            <div className="bento-visual bento-card-visual">
              {/* Stacked ride cards — library effect */}
              <div className="bento-ride-library">
                {PAST_RIDES.map((r, i) => (
                  <div key={r.label} className="brl-card" style={{ '--card-i': i }}>
                    <div className="brl-top">
                      <span className="brl-dist">{r.dist}</span>
                      <span className="brl-tag">{r.tag}</span>
                    </div>
                    <div className="brl-route">
                      <span className="brl-dot brl-s"/>
                      <span className="brl-track"/>
                      <span className="brl-dot brl-e"/>
                    </div>
                    <div className="brl-meta">
                      <span>{r.label}</span>
                      <span>{r.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
