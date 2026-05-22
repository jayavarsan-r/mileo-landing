const FEATURES = [
  {
    n: '01',
    name: 'Journeys',
    stat: 'every road. remembered.',
    desc: 'GPS matched to real road geometry. Every segment you travel glows on your personal map — exact, not approximate. Your routes become your story.',
    img: '/images/gr5.jpeg',
  },
  {
    n: '02',
    name: 'Exploration',
    stat: 'uncover every place',
    desc: 'Every district, neighbourhood, and hidden corner you visit gets added to your progression map. 3,500+ places worldwide waiting to be discovered. Watch your explored world grow with every journey.',
    img: '/images/gr2.jpg',
  },
  {
    n: '03',
    name: 'Memories',
    stat: 'your exploration diary',
    desc: 'Every journey automatically archived. Roads, places, distance, time — all of it. Scroll back through years of adventures. A story only you could have lived.',
    img: null,
  },
]

export default function FeatureBento() {
  return (
    <section className="bf-wrap" id="features">
      <div className="bf-inner">
        <p className="bf-kicker" data-animate>What Mileo does</p>
        <div className="bf-rows">
          {FEATURES.map((f, i) => (
            <div key={f.n} className="bf-row" data-animate data-delay={String(i + 1)}>
              <span className="bf-n">{f.n}</span>
              <h2 className="bf-name">{f.name}</h2>
              <div className="bf-body">
                <span className="bf-stat">{f.stat}</span>
                <p className="bf-desc">{f.desc}</p>
              </div>
              {f.img ? (
                <div className="bf-img-frame">
                  <img src={f.img} className="bf-img" alt="" aria-hidden="true"/>
                </div>
              ) : (
                <div className="bf-img-placeholder">
                  <span className="bf-infinity">∞</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
