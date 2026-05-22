const STEPS = [
  {
    n: '01',
    title: 'Ride.',
    tag: 'Auto-detect · GPS tracking',
    body: 'Just ride. Mileo detects your speed and starts recording automatically. Phone stays in your pocket — every road mapped, every place discovered.',
  },
  {
    n: '02',
    title: 'Discover.',
    tag: 'Instant · Permanent',
    body: 'The moment you explore a new area, it fills your map with your colour. Roads light up. Districts expand. Watch your explored world grow with every journey.',
  },
  {
    n: '03',
    title: 'Relive.',
    tag: 'Forever archived · Auto-built',
    body: null,
  },
]

const RIDE_LOG = [
  { year: '2022', route: 'Coorg Circuit',  km: '247 km',  when: 'APR 14 · 6:43 AM' },
  { year: '2023', route: 'Nandi Hills',    km: '98 km',   when: 'JAN 07 · 5:12 AM' },
  { year: '——',   route: 'Your next ride', km: '—',       when: 'waiting',           pulse: true },
]

export default function HowItWorks() {
  return (
    <section className="hiw-wrap" id="how-it-works">

      <div className="hiw-header">
        <span className="hiw-eyebrow" data-animate>The experience</span>
        <h2 className="hiw-title" data-animate data-delay="1">Three things.<br/>One ride.</h2>
      </div>

      <div className="hiw-steps">
        {STEPS.map((s, i) => (
          <div key={s.n} className="hiw-row" data-animate data-delay={String(i + 1)}>
            <span className="hiw-n">{s.n}</span>
            <h3 className="hiw-step-title">{s.title}</h3>
            <div className="hiw-step-right">
              <span className="hiw-tag">{s.tag}</span>
              {s.body
                ? <p className="hiw-body">{s.body}</p>
                : (
                  <div className="hiw-ridelog">
                    {RIDE_LOG.map(r => (
                      <div key={r.route} className={`hiw-rl-row${r.pulse ? ' hiw-rl-pulse' : ''}`}>
                        <span className="hiw-rl-year">{r.year}</span>
                        <div className="hiw-rl-main">
                          <span className="hiw-rl-route">{r.route}</span>
                          <span className="hiw-rl-when">{r.when}</span>
                        </div>
                        <span className="hiw-rl-km">{r.km}</span>
                      </div>
                    ))}
                  </div>
                )
              }
            </div>
          </div>
        ))}
      </div>

    </section>
  )
}
