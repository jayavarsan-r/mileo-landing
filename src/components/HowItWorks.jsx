const STEPS = [
  {
    n: '01',
    title: 'Ride.',
    body: 'The app detects your speed and starts recording automatically. Roads you ride are permanently marked. Districts you cross are claimed the moment you enter them.',
  },
  {
    n: '02',
    title: 'Claim.',
    body: 'Every road segment and every district territory is yours the instant your GPS touches it. Roads glow. Territories fill. Your map grows with every journey.',
  },
  {
    n: '03',
    title: 'Remember.',
    body: 'Every ride is archived forever. Go back through your history — every road, every territory, every place you\'ve ever been. A library only you can build.',
  },
]

export default function HowItWorks() {
  return (
    <section className="how-wrap" id="how-it-works">
      <div className="how-inner">
        <div className="how-head">
          <p className="how-tag" data-animate>The Experience</p>
          <h2 className="how-h" data-animate data-delay="1">Ride. Claim. Remember.</h2>
        </div>
        <div className="how-grid">
          {STEPS.map((s, i) => (
            <div key={s.n} className="how-step-card" data-animate data-delay={String(i + 1)}>
              <span className="how-step-n">{s.n}</span>
              <h3 className="how-step-title">{s.title}</h3>
              <p className="how-step-body">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
