import { useParallax } from '../lib/useParallax'

export default function EditorialBreak() {
  const [outerRef, innerRef] = useParallax(0.20)

  return (
    <section className="eb-wrap">
      {/* Parallax video background replaces gr5.jpeg */}
      <div ref={outerRef} className="eb-vid-outer">
        <video
          ref={innerRef}
          src="/video/car_road.mp4"
          className="eb-vid"
          autoPlay loop muted playsInline
        />
      </div>
      <div className="cine-grain" style={{ opacity: 0.10, zIndex: 2 }} aria-hidden="true"/>
      <div className="eb-overlay" aria-hidden="true"/>
      <div className="eb-content" data-animate>
        <p className="eb-eyebrow">A living travel diary</p>
        <h2 className="eb-h">Every road.<br/>Yours forever.</h2>
        <p className="eb-body">
          Imagine opening the app years from now.<br/>
          Every road you've ever ridden — still glowing on the map.<br/>
          Every territory you crossed — still claimed, still yours.
        </p>
        <div className="eb-rule"/>
        <p className="eb-footnote">Roads claimed. Territories owned. Memories kept.</p>
      </div>
    </section>
  )
}
