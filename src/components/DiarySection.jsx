import { useParallax } from '../lib/useParallax'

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
        <p className="ds-eyebrow">The only ride journal you'll ever need</p>
        <h2 className="ds-h">
          Every ride<br/>happens<br/><span className="ds-acc">once.</span>
        </h2>
        <p className="ds-sub">
          Record it. Claim it. Revisit it — forever.<br/>
          No two rides are the same. RoadClaim makes sure<br/>
          none of them are forgotten.
        </p>
      </div>

      <div ref={phoneOuter} className="ds-phone-wrap" data-animate data-delay="1">
        <div className="ds-phone-glow" aria-hidden="true"/>
        <div ref={phoneInner} className="ds-phone-inner">
          <div className="ds-phone-frame">
            <video
              src="/video/iphone_map.mp4"
              autoPlay loop muted playsInline
              className="ds-phone-video"
            />
          </div>
        </div>
        <div className="ds-phone-label">Live territory map · auto-recorded</div>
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
