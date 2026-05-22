import { useEffect, useRef, useState } from 'react'
import { trackClick } from '../lib/supabase'

const clamp = (n, lo, hi) => Math.min(Math.max(n, lo), hi)
const p01  = (v, s, e) => clamp((v - s) / (e - s), 0, 1)
const lerp  = (a, b, t) => a + (b - a) * clamp(t, 0, 1)

export default function ScrollVideoHero({ onCTAClick }) {
  const containerRef = useRef(null)
  const videoRef     = useRef(null)
  const rafRef       = useRef(null)
  const targetRef    = useRef(0)
  const [progress, setProgress]     = useState(0)
  const [videoReady, setVideoReady] = useState(false)

  useEffect(() => {
    const v = videoRef.current; if (!v) return
    const mark = () => setVideoReady(true)
    v.addEventListener('loadeddata', mark); v.addEventListener('canplay', mark)
    return () => { v.removeEventListener('loadeddata', mark); v.removeEventListener('canplay', mark) }
  }, [])

  useEffect(() => {
    const container = containerRef.current; const v = videoRef.current
    if (!container || !v) return
    const seek = () => {
      if (v.readyState >= 2 && v.duration) v.currentTime = targetRef.current
      rafRef.current = null
    }
    const onScroll = () => {
      const p = clamp((window.scrollY - container.offsetTop) / (container.offsetHeight - window.innerHeight), 0, 1)
      setProgress(p)
      targetRef.current = p * (v.duration || 0)
      if (!rafRef.current) rafRef.current = requestAnimationFrame(seek)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [])

  // ── Video treatment ──────────────────────────────────────────────
  const vidScale      = 1 + p01(progress, 0, 1) * 0.10
  const vidBrightness = lerp(0.90, 0.55, p01(progress, 0, 0.80))
  const vidContrast   = lerp(1.08, 1.5,  p01(progress, 0, 0.82))

  // Grain intensifies
  const grainO = lerp(0.06, 0.24, p01(progress, 0, 1))

  // Extra vignette darkens toward final beat
  const vignetteExtra = lerp(0, 0.55, p01(progress, 0.55, 1.0))

  // Corner labels
  const cornerO = progress < 0.72 ? 1 : Math.max(0, 1 - p01(progress, 0.72, 0.83))

  // gr2 route poster: gray → yellow transition driven by scroll
  const imgGrayO  = lerp(0.20, 0.06, p01(progress, 0, 1))
  const imgYellowO = lerp(0, 0.58, p01(progress, 0, 1))

  // ── Beats ────────────────────────────────────────────────────────
  // Beat 1: Left stat 847 KM  (0.08 → 0.42)
  const b1o = progress < 0.08 ? 0 : progress < 0.17 ? p01(progress, 0.08, 0.17) : progress < 0.33 ? 1 : Math.max(0, 1 - p01(progress, 0.33, 0.42))
  const b1x = lerp(-52, 0, p01(progress, 0.08, 0.21))

  // Beat 2: Right stat 09 Districts  (0.38 → 0.66)
  const b2o = progress < 0.38 ? 0 : progress < 0.46 ? p01(progress, 0.38, 0.46) : progress < 0.57 ? 1 : Math.max(0, 1 - p01(progress, 0.57, 0.66))
  const b2x = lerp(52, 0, p01(progress, 0.38, 0.51))

  // Beat 3: Center statement  (0.62 → 0.82)
  const b3o = progress < 0.62 ? 0 : progress < 0.69 ? p01(progress, 0.62, 0.69) : progress < 0.76 ? 1 : Math.max(0, 1 - p01(progress, 0.76, 0.82))
  const b3y = lerp(30, 0, p01(progress, 0.62, 0.71))

  // Beat 4: Final "ROADCLAIM" — enlarges massively and takes you in  (0.80 → 1.0)
  const b4o = progress < 0.80 ? 0 : progress < 0.87 ? p01(progress, 0.80, 0.87) : 1
  const b4s = lerp(0.88, 5.2, p01(progress, 0.80, 1.0))
  const ctaO = progress < 0.92 ? 0 : p01(progress, 0.92, 0.98)

  // Exit: black overlay fades in — "entering" the site
  const exitO = progress < 0.93 ? 0 : p01(progress, 0.93, 1.0)

  return (
    <div ref={containerRef} style={{ height: '820vh', position: 'relative' }}>
      <div className="cine-sticky">

        {/* ── Video ── */}
        <video ref={videoRef} className="cine-video" src="/video/video.mp4"
          muted playsInline preload="auto" tabIndex={-1}
          style={{
            transform: `scale(${vidScale})`,
            filter: `grayscale(1) brightness(${vidBrightness}) contrast(${vidContrast})`,
            willChange: 'transform, filter',
          }}
        />
        {!videoReady && <div className="cine-fallback"/>}

        {/* ── gr2 route poster: gray base ── */}
        <img src="/images/gr2.jpg" className="cine-img-flash"
          style={{ opacity: imgGrayO }} alt="" aria-hidden="true"/>
        {/* ── gr2 route poster: yellow overlay (screen blend) ── */}
        <img src="/images/gr2.jpg" className="cine-img-flash cine-img-yellow"
          style={{ opacity: imgYellowO }} alt="" aria-hidden="true"/>

        {/* ── Film grain ── */}
        <div className="cine-grain" style={{ opacity: grainO }} aria-hidden="true"/>

        {/* ── Vignette ── */}
        <div className="cine-vignette" style={{ '--vx': vignetteExtra }} aria-hidden="true"/>

        {/* ── Corner labels (route poster style) ── */}
        <div className="cine-corner cine-tl" style={{ opacity: cornerO }}>
          <span className="cine-logo">ROADCLAIM</span>
          <span className="cine-logo-dot"/>
        </div>
        <div className="cine-corner cine-tr" style={{ opacity: cornerO }}>GPS TRACKED</div>
        <div className="cine-corner cine-bl" style={{ opacity: cornerO }}>
          <span>WORLDWIDE</span>
          <span>BETA LAUNCH 2025</span>
        </div>
        <div className="cine-corner cine-br" style={{ opacity: cornerO }}>
          <span>2025</span>
          <span>BETA</span>
        </div>

        {/* ════════ BEAT 1 — MEMORY / DOCUMENTATION ════════ */}
        <div className="cine-beat cine-stat-l"
          style={{ opacity: b1o, transform: `translateY(-50%) translateX(${b1x}px)`, willChange: 'transform,opacity' }}>
          <span className="cine-big-num">847</span>
          <span className="cine-unit-acc">KM DOCUMENTED</span>
          <span className="cine-unit-dim">ACROSS 23 RIDES · OVER 3 YEARS</span>
        </div>

        {/* ════════ BEAT 2 — ROADS + TERRITORIES ════════ */}
        <div className="cine-beat cine-stat-r"
          style={{ opacity: b2o, transform: `translateY(-50%) translateX(${b2x}px)`, willChange: 'transform,opacity' }}>
          <span className="cine-big-num">09</span>
          <span className="cine-unit-acc">TERRITORIES</span>
          <span className="cine-unit-dim">ROADS + DISTRICTS CLAIMED</span>
        </div>

        {/* ════════ BEAT 3 — ROADS AND TERRITORIES, EMOTIONAL ════════ */}
        <div className="cine-beat cine-stmt"
          style={{ opacity: b3o, transform: `translate(-50%, calc(-50% + ${b3y}px))` }}>
          <span className="cine-stmt-l">EVERY ROAD.</span>
          <span className="cine-stmt-l cine-acc-text">EVERY TERRITORY.</span>
          <span className="cine-stmt-l" style={{ fontSize: 'clamp(28px,4vw,58px)', opacity: 0.72 }}>FOREVER YOURS.</span>
          <span className="cine-stmt-sub">Document every ride. Claim what you cross. Keep it all.</span>
        </div>

        {/* ════════ BEAT 4 — ROADCLAIM (enlarges into site) ════════ */}
        <div className="cine-beat cine-final-beat"
          style={{ opacity: b4o, transform: `translate(-50%, -50%) scale(${b4s})`, willChange: 'transform,opacity' }}>
          <span className="cine-final-l">ROAD</span>
          <span className="cine-final-l cine-acc-text">CLAIM</span>
          <div className="cine-final-sub" style={{ opacity: ctaO }}>
            <p>Your territory. Your identity. Your road.</p>
            <button className="cine-cta-btn"
              onClick={() => { trackClick('scroll_hero_cta'); onCTAClick?.() }}>
              Claim your territory →
            </button>
          </div>
        </div>

        {/* ── Exit to website ── */}
        <div className="cine-exit-overlay" style={{ opacity: exitO }} aria-hidden="true"/>

        {/* ── Progress bar ── */}
        <div className="cine-bar" aria-hidden="true">
          <div className="cine-bar-fill" style={{ width: `${progress * 100}%` }}/>
        </div>

      </div>
    </div>
  )
}
