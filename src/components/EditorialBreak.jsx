export default function EditorialBreak() {
  return (
    <section className="eb-wrap">
      <div className="eb-bg" aria-hidden="true"/>
      <div className="cine-grain" style={{ opacity: 0.11, zIndex: 2 }} aria-hidden="true"/>
      <div className="eb-overlay" aria-hidden="true"/>
      <div className="eb-content" data-animate>
        <p className="eb-eyebrow">A library of your India</p>
        <h2 className="eb-h">Every ride.<br/>Documented.</h2>
        <p className="eb-body">
          Imagine going back through every road you've ever ridden.<br/>
          Every territory you crossed. Every place you were.<br/>
          All of it — yours, forever.
        </p>
        <div className="eb-rule"/>
        <p className="eb-footnote">Roads claimed. Districts owned. Memories kept.</p>
      </div>
    </section>
  )
}
