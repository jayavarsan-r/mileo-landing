const STEPS = [
  {
    n: '01',
    title: 'Ride.',
    tag: 'Auto-detect · GPS tracking',
    body: 'Just ride. RoadClaim detects your speed and starts recording automatically. Phone stays in your pocket — every road marked, every boundary tracked.',
  },
  {
    n: '02',
    title: 'Claim.',
    tag: 'Instant · Permanent',
    body: 'The moment you cross a boundary, that territory is yours. Roads glow gold. Districts fill. Watch your world expand with every single journey.',
  },
  {
    n: '03',
    title: 'Remember.',
    tag: 'Forever archived · Auto-built',
    body: 'Scroll back through every ride you\'ve ever taken. Every road, every territory, every place — all of it permanently in your travel diary.',
  },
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
              <p className="hiw-body">{s.body}</p>
            </div>
          </div>
        ))}
      </div>

    </section>
  )
}
