import { useParallax } from '../lib/useParallax'

export default function RoadTypoSection() {
  const [outerRef, innerRef] = useParallax(0.18)

  return (
    <section className="rts-wrap">
      <div ref={outerRef} className="rts-vid-outer">
        <video
          ref={innerRef}
          src="/video/road_typo.mp4"
          className="rts-vid"
          autoPlay loop muted playsInline
        />
      </div>
      <div className="cine-grain" style={{ opacity: 0.08, zIndex: 2 }} aria-hidden="true"/>
      <div className="rts-overlay" aria-hidden="true"/>
      <div className="rts-content" data-animate>
        <span className="rts-tag">Every journey. Documented.</span>
        <h2 className="rts-h">
          Your road.<br/>
          <span className="rts-acc">Your story.</span>
        </h2>
        <p className="rts-sub">
          RoadClaim turns every ride into a permanent chapter<br/>
          in the story of everywhere you've ever been.
        </p>
      </div>
    </section>
  )
}
