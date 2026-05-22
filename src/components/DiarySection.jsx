import { useParallax } from '../lib/useParallax'

const CHIPS = [
  {
    date: 'APR 14, 2022 · 6:43 AM',
    route: 'Coorg Circuit',
    sub: '247 km · yours forever',
    cls: 'chip-tl', delay: 0.15,
  },
  {
    date: 'FIRST CLAIMED ROAD ↗',
    route: 'Your milestone',
    sub: 'The moment you went gold',
    cls: 'chip-tr', delay: 0.30,
  },
  {
    date: 'YOUR LONGEST RIDE',
    route: '847 km non-stop',
    sub: 'Still your record',
    cls: 'chip-bl', delay: 0.50,
  },
]

const CLAIMS = [
  { label: 'Record',  desc: 'Every road, every boundary — captured automatically as you ride.' },
  { label: 'Claim',   desc: 'Territories glow gold the moment you cross them. Yours forever.' },
  { label: 'Revisit', desc: "Go back to any ride, any road, any moment — anytime." },
]

export default function DiarySection() {
  const [phoneOuter, phoneInner] = useParallax(-0.12)

  return (
    <section className="ds-wrap">
      <div className="ds-bg-glow" aria-hidden="true"/>

      <div className="ds-headline" data-animate>
        <p className="ds-eyebrow">Your riding life, preserved</p>
        <h2 className="ds-h">
          You'll forget.<br/>RoadClaim<br/><span className="ds-acc">won't.</span>
        </h2>
        <p className="ds-sub">
          Every road you've ever ridden — the exact route, the exact moment,<br/>
          the exact time. Captured automatically. Yours to relive, forever.<br/>
          Even the rides you've already forgotten.
        </p>
      </div>

      {/* ── iPhone + memory chips ── */}
      <div ref={phoneOuter} className="ds-phone-wrap" data-animate data-delay="1">
        <div className="ds-phone-glow" aria-hidden="true"/>

        {CHIPS.map(c => (
          <div
            key={c.cls}
            className={`ds-chip ${c.cls}`}
            style={{ animationDelay: `${c.delay}s` }}
          >
            <span className="ds-chip-date">{c.date}</span>
            <span className="ds-chip-route">{c.route}</span>
            <span className="ds-chip-sub">{c.sub}</span>
          </div>
        ))}

        <div ref={phoneInner} className="ds-phone-inner">
          <div className="ds-phone-frame">
            <video
              src="/video/iphone_map.mp4"
              autoPlay loop muted playsInline
              className="ds-phone-video"
            />
          </div>
        </div>
        <div className="ds-phone-label">Every ride. Saved forever.</div>
      </div>

      <div className="ds-claims" data-animate data-delay="2">
        {CLAIMS.map(c => (
          <div key={c.label} className="ds-claim">
            <span className="ds-claim-label">{c.label}</span>
            <span className="ds-claim-desc">{c.desc}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
