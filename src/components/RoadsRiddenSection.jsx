import { useRef, useEffect } from 'react'

export default function RoadsRiddenSection() {
  const cardRef = useRef(null)

  useEffect(() => {
    if (!cardRef.current) return
    // Set road path lengths dynamically
    const paths = cardRef.current.querySelectorAll('.road-path')
    paths.forEach(path => {
      const len = path.getTotalLength?.() || 600
      path.style.strokeDasharray = len
      path.style.strokeDashoffset = len
    })

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          cardRef.current.classList.add('is-drawn')
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(cardRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="feature-section" id="features">
      <div className="feature-inner">
        <div className="feature-text">
          <div className="section-eyebrow" data-animate>
            <span className="eyebrow-dot" />
            Your Exploration Map
          </div>
          <h2 className="feature-headline" data-animate data-delay="80">
            Every road you travel, permanently part of your story.
          </h2>
          <p className="feature-body" data-animate data-delay="160">
            Your GPS track is matched to actual road geometry and becomes a
            permanent part of your personal map. Roads you've explored glow in your colour. Roads you
            haven't yet visited stay waiting. The contrast between discovered and undiscovered
            is the whole motivation.
          </p>
          <div className="feature-proofs" data-animate data-delay="240">
            <div className="feature-proof">
              Matched to OpenStreetMap geometry — exact, not approximate
            </div>
            <div className="feature-proof">
              Works completely offline — your journey data stays on device
            </div>
            <div className="feature-proof">
              Auto-records when movement detected — no manual start needed
            </div>
          </div>
        </div>

        <div className="map-card" ref={cardRef} data-animate data-delay="160">
          <svg viewBox="0 0 500 480" xmlns="http://www.w3.org/2000/svg">
            <rect width="500" height="480" fill="#0f1a2b" />

            {/* road grid */}
            {[60, 120, 180, 240, 300, 360, 420].map(y => (
              <line key={`h${y}`} x1="0" y1={y} x2="500" y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            ))}
            {[60, 120, 180, 240, 300, 360, 420].map(x => (
              <line key={`v${x}`} x1={x} y1="0" x2={x} y2="480" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            ))}

            {/* major roads */}
            <path d="M 0,160 Q 120,148 250,145 Q 380,142 500,155" stroke="rgba(255,255,255,0.10)" strokeWidth="1.5" fill="none" />
            <path d="M 180,0 Q 190,120 195,240 Q 200,360 198,480" stroke="rgba(255,255,255,0.10)" strokeWidth="1.5" fill="none" />

            {/* claimed district polygons */}
            <polygon points="70,60 140,50 155,100 120,120 65,108" fill="rgba(255,79,44,0.45)" stroke="rgba(255,79,44,0.75)" strokeWidth="0.8" />
            <polygon points="140,50 210,42 225,88 190,105 155,100" fill="rgba(255,79,44,0.45)" stroke="rgba(255,79,44,0.75)" strokeWidth="0.8" />
            <polygon points="210,42 280,38 295,82 255,95 225,88" fill="rgba(255,79,44,0.45)" stroke="rgba(255,79,44,0.75)" strokeWidth="0.8" />
            <polygon points="280,38 345,35 355,78 320,90 295,82" fill="rgba(255,79,44,0.45)" stroke="rgba(255,79,44,0.75)" strokeWidth="0.8" />
            <polygon points="65,108 120,120 130,165 90,178 58,155" fill="rgba(255,79,44,0.45)" stroke="rgba(255,79,44,0.75)" strokeWidth="0.8" />
            <polygon points="120,120 155,100 165,145 135,160 120,148" fill="rgba(255,79,44,0.45)" stroke="rgba(255,79,44,0.75)" strokeWidth="0.8" />
            <polygon points="155,100 190,105 195,148 162,158 155,130" fill="rgba(255,79,44,0.45)" stroke="rgba(255,79,44,0.75)" strokeWidth="0.8" />
            <polygon points="190,105 225,88 232,132 200,148 190,132" fill="rgba(255,79,44,0.45)" stroke="rgba(255,79,44,0.75)" strokeWidth="0.8" />
            <polygon points="225,88 255,95 260,138 230,152 220,130" fill="rgba(255,79,44,0.45)" stroke="rgba(255,79,44,0.75)" strokeWidth="0.8" />
            <polygon points="255,95 295,82 298,125 265,138 255,118" fill="rgba(255,79,44,0.45)" stroke="rgba(255,79,44,0.75)" strokeWidth="0.8" />
            <polygon points="295,82 320,90 322,132 295,145 288,118" fill="rgba(255,79,44,0.45)" stroke="rgba(255,79,44,0.75)" strokeWidth="0.8" />
            <polygon points="90,178 130,165 138,208 100,220 82,202" fill="rgba(255,79,44,0.45)" stroke="rgba(255,79,44,0.75)" strokeWidth="0.8" />

            {/* ridden roads — animated draw */}
            <path
              className="road-path"
              d="M 0,120 L 70,60 L 140,50 L 210,42 L 280,38 L 345,35 L 420,40"
              stroke="#FF4F2C"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <path
              className="road-path"
              d="M 65,0 L 65,108 L 65,180 L 65,260"
              stroke="#FF4F2C"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <path
              className="road-path"
              d="M 155,0 L 155,60 L 155,100 L 155,180"
              stroke="#FF4F2C"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <path
              className="road-path"
              d="M 0,200 L 100,190 L 200,185 L 300,182 L 400,180"
              stroke="#FF4F2C"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />

            {/* coverage badge */}
            <rect x="310" y="430" width="180" height="38" rx="8" fill="#0B0E11" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
            <text x="400" y="453" textAnchor="middle" fill="rgba(255,255,255,0.9)" fontFamily="monospace" fontSize="11">31.4% of local roads ridden</text>
          </svg>
        </div>
      </div>
    </section>
  )
}
