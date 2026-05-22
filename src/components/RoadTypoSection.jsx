import { useEffect, useRef, useState } from 'react'

const clamp = (n, lo, hi) => Math.min(Math.max(n, lo), hi)
const p01 = (v, s, e) => clamp((v - s) / (e - s), 0, 1)
const lerp = (a, b, t) => a + (b - a) * t

export default function RoadTypoSection() {
  const containerRef = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = containerRef.current
      if (!el) return
      const scrolled = window.scrollY - el.offsetTop
      const scrollable = el.scrollHeight - window.innerHeight
      setProgress(clamp(scrolled / scrollable, 0, 1))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Beat 1 — tag line (0 → 0.28)
  const b1o = clamp(p01(progress, 0.00, 0.10) - p01(progress, 0.20, 0.28), 0, 1)
  const b1y = lerp(36, 0, p01(progress, 0.00, 0.12))

  // Beat 2 — "YOUR WORLD." (0.28 → 0.58)
  const b2o = clamp(p01(progress, 0.28, 0.40) - p01(progress, 0.50, 0.58), 0, 1)
  const b2y = lerp(48, 0, p01(progress, 0.28, 0.42))

  // Beat 3 — "YOUR STORY." (0.58 → end)
  const b3o = clamp(p01(progress, 0.58, 0.70), 0, 1)
  const b3y = lerp(48, 0, p01(progress, 0.58, 0.72))

  // Sub copy (floats up after beat 3 settles)
  const subO = clamp(p01(progress, 0.80, 0.90), 0, 1)
  const subY = lerp(20, 0, p01(progress, 0.80, 0.90))

  return (
    <div ref={containerRef} style={{ height: '320vh', position: 'relative' }}>
      <div className="rts-sticky">

        <video
          src="/video/road_typo.mp4"
          className="rts-vid-bg"
          autoPlay loop muted playsInline
        />
        <div className="cine-grain" style={{ opacity: 0.07, zIndex: 2 }} aria-hidden="true" />
        <div className="rts-dark-overlay" aria-hidden="true" />

        {/* Beat 1 — eyebrow */}
        <div
          className="rts-beat"
          style={{ opacity: b1o, transform: `translateY(${b1y}px)` }}
          aria-hidden={b1o < 0.05}
        >
          <span className="rts-beat-tag">Every Journey. Remembered.</span>
        </div>

        {/* Beat 2 — YOUR WORLD (outlined) */}
        <div
          className="rts-beat"
          style={{ opacity: b2o, transform: `translateY(${b2y}px)` }}
          aria-hidden={b2o < 0.05}
        >
          <span className="rts-beat-word rts-beat-outline">YOUR</span>
          <span className="rts-beat-word rts-beat-outline">WORLD.</span>
        </div>

        {/* Beat 3 — YOUR STORY (solid gold + glow) */}
        <div
          className="rts-beat"
          style={{ opacity: b3o, transform: `translateY(${b3y}px)` }}
          aria-hidden={b3o < 0.05}
        >
          <span className="rts-beat-word rts-beat-acc rts-beat-glow">YOUR</span>
          <span className="rts-beat-word rts-beat-acc rts-beat-glow">STORY.</span>
          <p
            className="rts-beat-sub"
            style={{ opacity: subO, transform: `translateY(${subY}px)` }}
          >
            Mileo turns every journey into a permanent chapter<br />
            in the story of everywhere you've ever been.
          </p>
        </div>

      </div>
    </div>
  )
}
