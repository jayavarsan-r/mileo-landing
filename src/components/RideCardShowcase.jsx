import { useRef } from 'react'
import { useMapAnimation } from '../hooks/useIntersectionObserver'

function RideCard() {
  const mapRef = useRef(null)
  useMapAnimation(mapRef, 'is-drawn')

  return (
    <div className="ride-card">
      {/* Map area */}
      <div className="ride-card-map" ref={mapRef}>
        <svg viewBox="0 0 380 220" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
          <rect width="380" height="220" fill="#0f1a2b" />
          {[40, 80, 120, 160, 200].map(y => (
            <line key={y} x1="0" y1={y} x2="380" y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          ))}
          {[60, 120, 180, 240, 300].map(x => (
            <line key={x} x1={x} y1="0" x2={x} y2="220" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          ))}
          {/* district fills */}
          <polygon points="40,30 100,24 112,65 80,78 36,64" fill="rgba(255,79,44,0.35)" stroke="rgba(255,79,44,0.6)" strokeWidth="0.8" />
          <polygon points="100,24 158,18 168,58 132,70 112,65" fill="rgba(255,79,44,0.35)" stroke="rgba(255,79,44,0.6)" strokeWidth="0.8" />
          <polygon points="158,18 216,14 225,54 188,65 168,58" fill="rgba(255,79,44,0.35)" stroke="rgba(255,79,44,0.6)" strokeWidth="0.8" />
          <polygon points="36,64 80,78 88,118 52,130 28,108" fill="rgba(255,79,44,0.35)" stroke="rgba(255,79,44,0.6)" strokeWidth="0.8" />
          {/* route line */}
          <path
            className="road-path"
            d="M 20,100 Q 60,78 100,65 Q 140,52 180,48 Q 220,44 260,50 Q 300,56 340,65"
            stroke="#FF4F2C"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>

      {/* Main stats */}
      <div className="ride-card-stats">
        <div className="ride-card-main-stat">
          <span className="ride-card-distance mono">847</span>
          <span className="ride-card-unit">km</span>
        </div>
        <div className="ride-card-sub-stats">
          <div className="ride-card-sub-stat mono">6h 42m</div>
          <div className="ride-card-sub-stat mono">94 km/h top</div>
          <div className="ride-card-sub-stat mono">1,240m elev</div>
        </div>
      </div>

      {/* Territories */}
      <div className="ride-card-territories">
        <div className="ride-card-coverage">Added 2.1% to your exploration coverage</div>
        <div className="ride-card-pills">
          <span className="territory-pill">Kodagu</span>
          <span className="territory-pill">Hassan</span>
          <span className="territory-pill">Chikkamagaluru</span>
        </div>
        <div className="ride-card-footer">
          <span className="ride-card-handle">rharshavardhanan</span>
          <span className="ride-card-brand">Mileo</span>
        </div>
      </div>
    </div>
  )
}

export default function RideCardShowcase() {
  return (
    <section className="ridecard-section">
      <div className="ridecard-inner">
        <div className="ride-card-visual" data-animate>
          <RideCard />
        </div>

        <div className="ridecard-text">
          <div className="section-eyebrow" data-animate>
            <span className="eyebrow-dot" />
            Journey Cards
          </div>
          <h2 className="ridecard-headline" data-animate data-delay="80">
            Share the discovery, not just the moment.
          </h2>
          <p className="ridecard-body" data-animate data-delay="160">
            After every journey, a shareable card is generated automatically. Your
            route on a dark map. Your stats. Every new place you discovered.
            Ready before you reach home. One tap sends it to Instagram Stories
            or WhatsApp.
          </p>
          <div className="store-badges" data-animate data-delay="240">
            <div className="store-badge">
              <span className="store-badge-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
              </span>
              App Store
            </div>
            <div className="store-badge">
              <span className="store-badge-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.5c.3.17.64.24.99.21l12.59-12.59L13.18 7.5 3.18 23.5zM20.54 10.23l-2.34-1.35-3.31 3.31 3.31 3.31 2.34-1.35c.67-.39.67-1.54 0-1.92zM3.18.5c-.34-.03-.69.04-.99.21l12 12L17.76 9.13 3.18.5zM3 1.39L15 12 3 22.61V1.39z"/></svg>
              </span>
              Google Play
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
