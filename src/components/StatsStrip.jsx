import { useEffect, useRef, useState } from 'react'

const STATS = [
  { end: 3500, suffix: '+', label: 'Explorable Places Worldwide', mono: true },
  { end: 60, suffix: ' M+', label: 'Kilometres of World to Discover', mono: true },
  { end: 0, suffix: '', label: 'Apps That Map Your Life Like This', mono: true },
  { display: 'Forever', label: 'Your exploration story is yours', mono: false },
]

function easeOut(t) { return 1 - Math.pow(1 - t, 3) }

function CountUp({ end, suffix }) {
  const [val, setVal] = useState(0)
  const startRef = useRef(null)
  const rafRef = useRef(null)

  useEffect(() => {
    startRef.current = performance.now()
    const tick = (now) => {
      const t = Math.min((now - startRef.current) / 1600, 1)
      setVal(Math.round(easeOut(t) * end))
      if (t < 1) rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [end])

  return <>{val}{suffix}</>
}

export default function StatsStrip() {
  const ref = useRef(null)
  const [go, setGo] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setGo(true); obs.disconnect() } }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section className="stats-wrap" ref={ref}>
      <div className="stats-row">
        {STATS.map((s, i) => (
          <div key={i} className="stat-item" data-animate data-delay={String(i)}>
            <div className={`stat-num${s.mono ? '' : ' white'}`}>
              {s.display ? s.display : go ? <CountUp end={s.end} suffix={s.suffix} /> : `0${s.suffix}`}
            </div>
            <div className="stat-lbl">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
