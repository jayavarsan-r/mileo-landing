import { useState, useEffect, useRef } from 'react'

const FREQUENCY = [
  { id: 'casual',  label: 'Occasionally',    sub: 'weekends / leisure',  kmPerMonth: 70  },
  { id: 'regular', label: 'Regularly',        sub: '2–3× a week',         kmPerMonth: 260 },
  { id: 'daily',   label: 'Every single day', sub: 'riding is life',      kmPerMonth: 580 },
]

const DURATION = [
  { id: 'new',  label: '1–2 years', years: 1.5 },
  { id: 'mid',  label: '3–5 years', years: 4   },
  { id: 'long', label: '5+ years',  years: 7.5 },
]

function useCountUp(target, ms = 1500) {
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
      <div className="fr-top" data-animate>
        <p className="fr-pre-label">How much of your riding history is</p>
        <h2 className="fr-h">
          <span className="fr-h-outline">Already</span>
          <span className="fr-h-solid">gone?</span>
        </h2>
        <p className="fr-sub">
          Every road, every route — most riders remember less than 10% of the roads they've ever crossed.
        </p>
      </div>

      <div className="fr-questions" data-animate data-delay="1">
        <div className="fr-row">
          <span className="fr-q-label">How often do you ride?</span>
          <div className="fr-chips">
            {FREQUENCY.map(f => (
              <button
                key={f.id}
                className={`fr-chip${freq?.id === f.id ? ' fr-chip-on' : ''}`}
                onClick={() => setFreq(f)}
              >
                {f.label}
                <span className="fr-chip-sub">{f.sub}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="fr-row">
          <span className="fr-q-label">How long have you been riding?</span>
          <div className="fr-chips">
            {DURATION.map(d => (
              <button
                key={d.id}
                className={`fr-chip${dur?.id === d.id ? ' fr-chip-on' : ''}`}
                onClick={() => setDur(d)}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={`fr-result${hasResult ? ' fr-result-on' : ''}`} data-animate data-delay="2">
        <div className="fr-result-divider" />
        <div className="fr-result-body">
          <div className="fr-num-block">
            <span className="fr-big-num">{km.toLocaleString()}</span>
            <span className="fr-unit">km forgotten</span>
          </div>
          <div className="fr-result-copy">
            <p className="fr-rides">~<strong>{rides} rides</strong> lost to memory.</p>
            <p className="fr-pitch">Mileo would have saved every single one.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
