import { useRef } from 'react'
import { useMapAnimation } from '../hooks/useIntersectionObserver'

export default function TerritoryConquestSection() {
  const cardRef = useRef(null)
  useMapAnimation(cardRef, 'is-animated')

  return (
    <section className="feature-section" style={{ background: 'rgba(255,255,255,0.01)' }}>
      <div className="feature-inner reversed">
        <div className="conquest-card" ref={cardRef}>
          <svg viewBox="0 0 500 480" xmlns="http://www.w3.org/2000/svg">
            <rect width="500" height="480" fill="#0B0E11" />

            {/* district outlines (unclaimed) */}
            <polygon points="70,60 140,50 155,100 120,120 65,108" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
            <polygon points="140,50 210,42 225,88 190,105 155,100" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
            <polygon points="210,42 280,38 295,82 255,95 225,88" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
            <polygon points="280,38 345,35 355,78 320,90 295,82" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
            <polygon points="345,35 410,32 420,75 385,88 355,78" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
            <polygon points="65,108 120,120 130,165 90,178 58,155" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
            <polygon points="120,120 155,100 165,145 135,160 120,148" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
            <polygon points="155,100 190,105 195,148 162,158 155,130" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
            <polygon points="190,105 225,88 232,132 200,148 190,132" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
            <polygon points="225,88 255,95 260,138 230,152 220,130" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
            <polygon points="255,95 295,82 298,125 265,138 255,118" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
            <polygon points="295,82 320,90 322,132 295,145 288,118" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
            <polygon points="90,178 130,165 138,208 100,220 82,202" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
            <polygon points="130,165 162,158 168,200 138,215 130,195" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />

            {/* animated claimed districts */}
            <polygon className="conquest-district" points="70,60 140,50 155,100 120,120 65,108" fill="rgba(255,79,44,0.45)" stroke="rgba(255,79,44,0.75)" strokeWidth="1" />
            <polygon className="conquest-district" points="140,50 210,42 225,88 190,105 155,100" fill="rgba(255,79,44,0.45)" stroke="rgba(255,79,44,0.75)" strokeWidth="1" />
            <polygon className="conquest-district" points="65,108 120,120 130,165 90,178 58,155" fill="rgba(255,79,44,0.45)" stroke="rgba(255,79,44,0.75)" strokeWidth="1" />
            <polygon className="conquest-district" points="120,120 155,100 165,145 135,160 120,148" fill="rgba(255,79,44,0.45)" stroke="rgba(255,79,44,0.75)" strokeWidth="1" />
            <polygon className="conquest-district" points="155,100 190,105 195,148 162,158 155,130" fill="rgba(255,79,44,0.45)" stroke="rgba(255,79,44,0.75)" strokeWidth="1" />
            <polygon className="conquest-district" points="190,105 225,88 232,132 200,148 190,132" fill="rgba(255,79,44,0.45)" stroke="rgba(255,79,44,0.75)" strokeWidth="1" />
            <polygon className="conquest-district" points="225,88 255,95 260,138 230,152 220,130" fill="rgba(255,79,44,0.45)" stroke="rgba(255,79,44,0.75)" strokeWidth="1" />
            <polygon className="conquest-district" points="90,178 130,165 138,208 100,220 82,202" fill="rgba(255,79,44,0.45)" stroke="rgba(255,79,44,0.75)" strokeWidth="1" />
            <polygon className="conquest-district" points="130,165 162,158 168,200 138,215 130,195" fill="rgba(255,79,44,0.45)" stroke="rgba(255,79,44,0.75)" strokeWidth="1" />
          </svg>

          <div className="conquest-toast">
            <div className="conquest-toast-icon">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M7 1L8.8 5.2L13.5 5.7L10.1 8.7L11.1 13.3L7 10.9L2.9 13.3L3.9 8.7L0.5 5.7L5.2 5.2L7 1Z" fill="#FF4F2C" />
              </svg>
            </div>
            <div>
              <div className="conquest-toast-title">New territory claimed</div>
              <div className="conquest-toast-sub">Mountain District · Worldwide</div>
            </div>
          </div>
        </div>

        <div className="feature-text">
          <div className="section-eyebrow" data-animate>
            <span className="eyebrow-dot" />
            Territorial Conquest
          </div>
          <h2 className="feature-headline" data-animate data-delay="80">
            Claim every district you cross. Keep it forever.
          </h2>
          <p className="feature-body" data-animate data-delay="160">
            The moment your GPS track crosses a district boundary for the first
            time, that territory fills with your colour. Organic boundary shapes
            — not hexagons. Not grids. The actual irregular shape of the place
            you just conquered.
          </p>
          <div className="rarity-strip" data-animate data-delay="240">
            <span className="rarity-pill uncharted">Uncharted — fewer than 10 riders</span>
            <span className="rarity-pill">Rare — fewer than 50 riders</span>
            <span className="rarity-pill">Explored — fewer than 500 riders</span>
          </div>
        </div>
      </div>
    </section>
  )
}
