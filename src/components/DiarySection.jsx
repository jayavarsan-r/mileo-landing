import { useParallax } from '../lib/useParallax'

const CHIPS = [
  {
    date: 'APR 14, 2022 · 6:43 AM',
    route: 'Coorg Circuit',
    sub: '247 km · part of your story forever',
  },
  {
    date: 'YOUR LONGEST JOURNEY',
    route: '847 km',
    sub: 'Still your personal best',
  },
  {
    date: 'FIRST EXPLORED ROAD ↗',
    route: 'Your milestone',
    sub: 'The moment your world started opening up',
  },
]

const CLAIMS = [
  { n: '01', label: 'Record',  desc: 'Every road, every place — captured automatically as you move through your world.' },
  { n: '02', label: 'Discover', desc: 'New places light up the moment you arrive. Part of your map forever.' },
  { n: '03', label: 'Relive', desc: 'Go back to any journey, any road, any memory — anytime.' },
]

export default function DiarySection() {
  const [stageRef, phoneRef] = useParallax(-0.08)

  return (
    <section className="ds-wrap">
      <div className="ds-bg-glow" aria-hidden="true"/>

      <div className="ds-headline" data-animate>
        <p className="ds-eyebrow">Your explored life, preserved</p>
        <h2 className="ds-h">
          You'll forget.<br/><span className="ds-acc">Mileo won't.</span>
        </h2>
        <p className="ds-sub">
          Every road you've ever travelled — the exact route, the exact moment,<br/>
          the exact time. Captured automatically. Yours to relive, forever.<br/>
          Even the journeys you've already forgotten.
        </p>
      </div>

      {/* ── Stage: chips (left) + phone (right) ── */}
      <div ref={stageRef} className="ds-stage" data-animate data-delay="1">

        {/* Left: stacked memory chips */}
        <div className="ds-chips-col">
          {CHIPS.map((c, i) => (
            <div key={i} className="ds-chip-card" style={{ animationDelay: `${i * 0.18 + 0.12}s` }}>
              <span className="ds-chip-date">{c.date}</span>
              <span className="ds-chip-route">{c.route}</span>
              <span className="ds-chip-sub">{c.sub}</span>
            </div>
          ))}
        </div>

        {/* Right: phone */}
        <div className="ds-phone-col">
          <div className="ds-phone-glow" aria-hidden="true"/>
          <div ref={phoneRef} className="ds-phone-frame">
            <video
              src="/video/iphone_map.mp4"
              autoPlay loop muted playsInline
              className="ds-phone-video"
            />
            <div className="ds-phone-fade" aria-hidden="true"/>
          </div>
          <p className="ds-phone-label">Every ride. Saved forever.</p>
        </div>

      </div>

      {/* ── Claims ── */}
      <div className="ds-claims" data-animate data-delay="2">
        {CLAIMS.map(c => (
          <div key={c.n} className="ds-claim">
            <span className="ds-claim-n">{c.n}</span>
            <span className="ds-claim-label">{c.label}</span>
            <span className="ds-claim-desc">{c.desc}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
