import { useState } from 'react'

const ZONES = [
  { id: 'z1', name: 'Marina Loop',    km: '18 km', roads: 12, x: 52,  y: 46,  w: 142, h: 105 },
  { id: 'z2', name: 'T. Nagar',       km: '24 km', roads: 19, x: 210, y: 41,  w: 128, h: 110 },
  { id: 'z3', name: 'Adyar Circuit',  km: '31 km', roads: 22, x: 356, y: 39,  w: 142, h: 112 },
  { id: 'z4', name: 'Coorg Route',    km: '47 km', roads: 8,  x: 50,  y: 171, w: 145, h: 107 },
  { id: 'z5', name: 'Anna Nagar',     km: '29 km', roads: 24, x: 208, y: 167, w: 128, h: 111 },
  { id: 'z6', name: 'Velachery',      km: '22 km', roads: 17, x: 354, y: 164, w: 144, h: 114 },
  { id: 'z7', name: 'Mylapore',       km: '15 km', roads: 11, x: 52,  y: 298, w: 142, h: 104 },
  { id: 'z8', name: 'Kodambakkam',    km: '19 km', roads: 15, x: 208, y: 293, w: 128, h: 109 },
  { id: 'z9', name: 'ECR South',      km: '55 km', roads: 6,  x: 354, y: 289, w: 144, h: 113 },
]

export default function TerritoryMap() {
  const [claimed, setClaimed] = useState(new Set())
  const [hovered, setHovered] = useState(null)

  const toggle = (id) => {
    setClaimed(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id); else next.add(id)
      return next
    })
  }

  const hoveredZone = ZONES.find(z => z.id === hovered)
  const claimedCount = claimed.size
  const allClaimed = claimedCount === ZONES.length

  return (
    <section className="tm-wrap">
      <div className="tm-inner">

        {/* ── Left copy ── */}
        <div className="tm-copy" data-animate>
          <p className="tm-eyebrow">Interactive · Try it</p>
          <h2 className="tm-h">
            Tap to claim<br/>
            <span className="tm-acc">your territory.</span>
          </h2>
          <p className="tm-sub">
            In Mileo, every road you ride automatically lights up your map
            and claims new territory. This is what your world looks like — built ride by ride.
          </p>

          <div className="tm-counter">
            <span className="tm-count-num" key={claimedCount}>{claimedCount}</span>
            <span className="tm-count-denom">/{ZONES.length}</span>
            <span className="tm-count-label">territories claimed</span>
          </div>

          {hoveredZone && !claimed.has(hoveredZone.id) && (
            <div className="tm-preview" key={hoveredZone.id}>
              <span className="tm-preview-name">{hoveredZone.name}</span>
              <div className="tm-preview-stats">
                <span>{hoveredZone.km}</span>
                <span className="tm-dot">·</span>
                <span>{hoveredZone.roads} roads</span>
                <span className="tm-dot">·</span>
                <span>unclaimed</span>
              </div>
            </div>
          )}

          {hoveredZone && claimed.has(hoveredZone.id) && (
            <div className="tm-preview tm-preview-claimed" key={hoveredZone.id + '-c'}>
              <span className="tm-preview-name">{hoveredZone.name}</span>
              <div className="tm-preview-stats">
                <span>{hoveredZone.km}</span>
                <span className="tm-dot">·</span>
                <span className="tm-claimed-badge">✓ Yours</span>
              </div>
            </div>
          )}

          {allClaimed && (
            <div className="tm-all-claimed">
              Every territory claimed — Mileo does this automatically as you ride.
            </div>
          )}

          {!hoveredZone && !allClaimed && (
            <p className="tm-hint-text">Click any district on the map →</p>
          )}

          <button className="tm-reset" onClick={() => setClaimed(new Set())}>
            Reset map
          </button>
        </div>

        {/* ── Right: SVG map ── */}
        <div className="tm-map-wrap" data-animate data-delay="1">
          <div className="tm-map-header">
            <span className="tm-map-city">Chennai Metro Area</span>
            <span className="tm-map-scale">{claimedCount}/{ZONES.length} claimed</span>
          </div>

          <svg viewBox="0 0 552 418" className="tm-svg" xmlns="http://www.w3.org/2000/svg">
            {/* Grid roads */}
            <line x1="196" y1="0"   x2="196" y2="418" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5"/>
            <line x1="342" y1="0"   x2="342" y2="418" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5"/>
            <line x1="0"   y1="154" x2="552" y2="154" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5"/>
            <line x1="0"   y1="280" x2="552" y2="280" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5"/>

            {/* Diagonal accent roads */}
            <line x1="0" y1="80"  x2="552" y2="98"  stroke="rgba(255,255,255,0.025)" strokeWidth="1"/>
            <line x1="0" y1="210" x2="552" y2="228" stroke="rgba(255,255,255,0.025)" strokeWidth="1"/>
            <line x1="0" y1="340" x2="552" y2="355" stroke="rgba(255,255,255,0.025)" strokeWidth="1"/>

            {/* Zones */}
            {ZONES.map(z => {
              const isClaimed = claimed.has(z.id)
              const isHovered = hovered === z.id
              const cx = z.x + z.w / 2
              const cy = z.y + z.h / 2

              return (
                <g key={z.id}
                  onMouseEnter={() => setHovered(z.id)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => toggle(z.id)}
                  style={{ cursor: 'pointer' }}
                >
                  {/* Glow behind when claimed */}
                  {isClaimed && (
                    <rect x={z.x - 4} y={z.y - 4} width={z.w + 8} height={z.h + 8} rx="10"
                      fill="rgba(212,200,74,0.12)"
                      style={{ filter: 'blur(8px)' }}
                    />
                  )}

                  {/* Zone rect */}
                  <rect
                    x={z.x} y={z.y} width={z.w} height={z.h} rx="6"
                    fill={isClaimed ? 'rgba(212,200,74,0.20)' : isHovered ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.025)'}
                    stroke={isClaimed ? 'rgba(212,200,74,0.80)' : isHovered ? 'rgba(212,200,74,0.45)' : 'rgba(255,255,255,0.10)'}
                    strokeWidth={isClaimed || isHovered ? 1.5 : 1}
                    style={{ transition: 'fill 0.2s, stroke 0.2s, stroke-width 0.2s' }}
                  />

                  {/* Zone name */}
                  <text x={cx} y={cy - (isClaimed ? 8 : 0)}
                    textAnchor="middle" dominantBaseline="middle"
                    fontSize="10" fontFamily="monospace" letterSpacing="1.2"
                    fill={isClaimed ? 'rgba(212,200,74,0.85)' : isHovered ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.22)'}
                    style={{ transition: 'fill 0.2s', pointerEvents: 'none', userSelect: 'none', textTransform: 'uppercase' }}
                  >
                    {z.name.toUpperCase()}
                  </text>

                  {/* Claimed badge */}
                  {isClaimed && (
                    <text x={cx} y={cy + 12}
                      textAnchor="middle" dominantBaseline="middle"
                      fontSize="9" fontFamily="monospace" letterSpacing="1"
                      fill="rgba(212,200,74,0.55)"
                      style={{ pointerEvents: 'none', userSelect: 'none' }}
                    >
                      ✓ CLAIMED
                    </text>
                  )}
                </g>
              )
            })}

            {/* North indicator */}
            <text x="530" y="16" textAnchor="middle" fontSize="9" fontFamily="monospace"
              fill="rgba(255,255,255,0.12)" letterSpacing="1">N↑</text>
          </svg>

          <div className="tm-map-footer">
            {claimedCount === 0
              ? 'Click any district to claim it'
              : allClaimed
              ? '🗺 Full territory claimed'
              : `${ZONES.length - claimedCount} ${ZONES.length - claimedCount === 1 ? 'territory' : 'territories'} remaining`
            }
          </div>
        </div>

      </div>
    </section>
  )
}
