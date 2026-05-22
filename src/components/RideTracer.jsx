import { useRef, useState, useEffect, useCallback } from 'react'

const H_LINES = [0.18, 0.38, 0.58, 0.78]
const V_LINES = [0.15, 0.32, 0.50, 0.68, 0.85]

function drawGrid(ctx, w, h) {
  H_LINES.forEach(t => {
    ctx.beginPath(); ctx.moveTo(0, h * t); ctx.lineTo(w, h * t)
    ctx.strokeStyle = 'rgba(255,255,255,0.045)'; ctx.lineWidth = 1; ctx.stroke()
  })
  V_LINES.forEach(t => {
    ctx.beginPath(); ctx.moveTo(w * t, 0); ctx.lineTo(w * t, h)
    ctx.strokeStyle = 'rgba(255,255,255,0.045)'; ctx.lineWidth = 1; ctx.stroke()
  })
  // faint diagonal
  ctx.beginPath(); ctx.moveTo(0, h * 0.1); ctx.lineTo(w, h * 0.25)
  ctx.strokeStyle = 'rgba(255,255,255,0.022)'; ctx.lineWidth = 1; ctx.stroke()
  ctx.beginPath(); ctx.moveTo(0, h * 0.55); ctx.lineTo(w, h * 0.70)
  ctx.strokeStyle = 'rgba(255,255,255,0.022)'; ctx.lineWidth = 1; ctx.stroke()
}

export default function RideTracer() {
  const canvasRef = useRef(null)
  const lastPosRef = useRef(null)
  const distRef = useRef(0)
  const cellsRef = useRef(new Set())
  const [stats, setStats] = useState({ km: '0.0', roads: 0 })
  const [started, setStarted] = useState(false)
  const [flash, setFlash] = useState(false)

  const setupCanvas = useCallback(() => {
    const canvas = canvasRef.current; if (!canvas) return
    const dpr = window.devicePixelRatio || 1
    const w = canvas.offsetWidth; const h = canvas.offsetHeight
    canvas.width = w * dpr; canvas.height = h * dpr
    const ctx = canvas.getContext('2d')
    ctx.scale(dpr, dpr)
    drawGrid(ctx, w, h)
  }, [])

  useEffect(() => {
    setupCanvas()
    window.addEventListener('resize', setupCanvas)
    return () => window.removeEventListener('resize', setupCanvas)
  }, [setupCanvas])

  const paintSegment = (x1, y1, x2, y2) => {
    const canvas = canvasRef.current; if (!canvas) return
    const ctx = canvas.getContext('2d')
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'
    // outer glow
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2)
    ctx.strokeStyle = 'rgba(212,200,74,0.10)'; ctx.lineWidth = 20; ctx.stroke()
    // mid glow
    ctx.strokeStyle = 'rgba(212,200,74,0.28)'; ctx.lineWidth = 7; ctx.stroke()
    // core trail
    ctx.strokeStyle = 'rgba(212,200,74,0.95)'; ctx.lineWidth = 2.5; ctx.stroke()
    // moving dot at head
    ctx.beginPath(); ctx.arc(x2, y2, 4.5, 0, Math.PI * 2)
    ctx.fillStyle = '#D4C84A'; ctx.fill()
    ctx.beginPath(); ctx.arc(x2, y2, 8, 0, Math.PI * 2)
    ctx.fillStyle = 'rgba(212,200,74,0.18)'; ctx.fill()
  }

  const onMove = useCallback((x, y) => {
    if (!started) setStarted(true)
    const last = lastPosRef.current
    if (last) {
      const dx = x - last.x; const dy = y - last.y
      const d = Math.sqrt(dx * dx + dy * dy)
      if (d > 3) {
        paintSegment(last.x, last.y, x, y)
        distRef.current += d * 0.0065

        const canvas = canvasRef.current
        if (canvas) {
          const dpr = window.devicePixelRatio || 1
          const w = canvas.width / dpr; const h = canvas.height / dpr
          const cellX = Math.floor(x / (w / 7)); const cellY = Math.floor(y / (h / 5))
          cellsRef.current.add(`${cellX},${cellY}`)
        }

        setStats({ km: distRef.current.toFixed(1), roads: cellsRef.current.size })
        lastPosRef.current = { x, y }
      }
    } else {
      lastPosRef.current = { x, y }
    }
  }, [started])

  const onMouseMove = useCallback((e) => {
    const rect = canvasRef.current?.getBoundingClientRect(); if (!rect) return
    onMove(e.clientX - rect.left, e.clientY - rect.top)
  }, [onMove])

  const onTouchMove = useCallback((e) => {
    e.preventDefault()
    const rect = canvasRef.current?.getBoundingClientRect(); if (!rect) return
    const t = e.touches[0]
    onMove(t.clientX - rect.left, t.clientY - rect.top)
  }, [onMove])

  const onLeave = () => {
    lastPosRef.current = null
    if (distRef.current > 0.3) { setFlash(true); setTimeout(() => setFlash(false), 2200) }
  }

  const clear = useCallback(() => {
    const canvas = canvasRef.current; if (!canvas) return
    const dpr = window.devicePixelRatio || 1
    const ctx = canvas.getContext('2d')
    const w = canvas.width / dpr; const h = canvas.height / dpr
    ctx.clearRect(0, 0, w, h)
    drawGrid(ctx, w, h)
    distRef.current = 0; cellsRef.current.clear()
    setStats({ km: '0.0', roads: 0 }); setStarted(false); setFlash(false)
    lastPosRef.current = null
  }, [])

  return (
    <section className="rt-wrap">
      <div className="rt-inner">

        {/* ── Left copy ── */}
        <div className="rt-copy" data-animate>
          <p className="rt-eyebrow">Interactive · Draw your ride</p>
          <h2 className="rt-h">
            Ride the roads.<br/>
            <span className="rt-acc">Watch them light up.</span>
          </h2>
          <p className="rt-sub">
            Move your cursor across the map to trace a route.
            Mileo does this automatically — every journey, every road, forever recorded.
          </p>

          <div className="rt-stats-row">
            <div className="rt-stat">
              <span className="rt-stat-num">{stats.km}</span>
              <span className="rt-stat-lbl">km ridden</span>
            </div>
            <div className="rt-stat-divider"/>
            <div className="rt-stat">
              <span className="rt-stat-num">{stats.roads}</span>
              <span className="rt-stat-lbl">roads claimed</span>
            </div>
          </div>

          {flash && (
            <div className="rt-flash">✓ Ride saved to your story</div>
          )}

          {started && !flash && (
            <button className="rt-clear" onClick={clear}>Clear route</button>
          )}

          {!started && (
            <p className="rt-nudge">← Move your cursor on the map</p>
          )}
        </div>

        {/* ── Canvas ── */}
        <div className="rt-canvas-wrap" data-animate data-delay="1">
          {!started && (
            <div className="rt-hint" aria-hidden="true">
              <span className="rt-hint-cross">+</span>
              <span className="rt-hint-txt">trace your route here</span>
            </div>
          )}
          <canvas
            ref={canvasRef}
            className="rt-canvas"
            onMouseMove={onMouseMove}
            onMouseLeave={onLeave}
            onTouchMove={onTouchMove}
            onTouchEnd={onLeave}
          />
          <div className="rt-canvas-label">
            {stats.km !== '0.0'
              ? `${stats.km} km traced · ${stats.roads} roads lit`
              : 'Your route appears here'}
          </div>
        </div>

      </div>
    </section>
  )
}
