import { useState, useEffect, useRef } from 'react'

const FREQUENCY = [
  { id: 'casual',  label: 'Occasionally',  sub: 'weekends / leisure',    kmPerMonth: 70  },
  { id: 'regular', label: 'Regularly',      sub: '2–3 times a week',      kmPerMonth: 260 },
  { id: 'daily',   label: 'Every single day', sub: 'riding is life',      kmPerMonth: 580 },
]

const DURATION = [
  { id: 'new',  label: '1–2 years', years: 1.5 },
  { id: 'mid',  label: '3–5 years', years: 4   },
  { id: 'long', label: '5+ years',  years: 7.5 },
]

function useCountUp(target, ms = 1600) {
  const [val, setVal] = useState(0)
  const raf = useRef(null)
  useEffect(() => {
    cancelAnimationFrame(raf.current)
    if (!target) { setVal(0); return }
    const t0 = Date.now()
    const tick = () => {
      const p = Math.min((Date.now() - t0) / ms, 1)
      const e = 1 - Math.pow(1 - p, 4)
      setVal(Math.round(e * target))
      if (p < 1) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [target, ms])
  return val
}

export default function ForgottenRides() {
  const [freq, setFreq] = useState(null)
  const [dur,  setDur]  = useState(null)

  const totalKm    = freq && dur ? Math.round(freq.kmPerMonth * 12 * dur.years) : 0
  const totalRides = freq && dur ? Math.round(totalKm / (freq.kmPerMonth / 4))  : 0
  const hasResult  = freq && dur

  const km    = useCountUp(totalKm)
  const rides = useCountUp(totalRides)

  return (
    <section className="fr-wrap">
      <div className="fr-inner">

        {/* ── Left ── */}
        <div className="fr-left" data-animate>
          <p className="fr-eyebrow">Think about this</p>
          <h2 className="fr-h">
            How much of your<br/>riding history is<br/>
            <span className="fr-acc">already gone?</span>
          </h2>
          <p className="fr-sub">
            Every road, every route, every moment — most riders remember less than 10% of the roads they've ever crossed.
          </p>

          {hasResult && (
            <div className="fr-verdict" key={`${freq.id}-${dur.id}`}>
              <div className="fr-verdict-row">
                <span className="fr-verdict-num">{km.toLocaleString()}</span>
                <span className="fr-verdict-unit">km<br/>forgotten</span>
              </div>
              <p className="fr-verdict-rides">
                That's roughly <strong>{rides} rides</strong> lost to memory.
              </p>
              <p className="fr-verdict-close">
                Mileo would have saved every single one.
              </p>
            </div>
          )}
        </div>

        {/* ── Right: quiz ── */}
        <div className="fr-quiz" data-animate data-delay="1">
          <div className="fr-step">
            <p className="fr-step-q">How often do you ride?</p>
            <div className="fr-opts">
              {FREQUENCY.map(f => (
                <button
                  key={f.id}
                  className={`fr-opt${freq?.id === f.id ? ' fr-opt-on' : ''}`}
                  onClick={() => setFreq(f)}
                >
                  <span className="fr-opt-label">{f.label}</span>
                  <span className="fr-opt-sub">{f.sub}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="fr-step">
            <p className="fr-step-q">How long have you been riding?</p>
            <div className="fr-opts fr-opts-row">
              {DURATION.map(d => (
                <button
                  key={d.id}
                  className={`fr-opt${dur?.id === d.id ? ' fr-opt-on' : ''}`}
                  onClick={() => setDur(d)}
                >
                  <span className="fr-opt-label">{d.label}</span>
                </button>
              ))}
            </div>
          </div>

          {!hasResult && (
            <p className="fr-cue">
              {!freq ? 'Pick your riding frequency above' : "Now pick how long you've been riding"}
            </p>
          )}
        </div>

      </div>
    </section>
  )
}
