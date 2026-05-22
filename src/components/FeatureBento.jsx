const FEATURES = [
  {
    n: '01',
    name: 'Roads',
    stat: 'every road. yours.',
    desc: 'GPS matched to real road geometry. Every segment you ride glows permanently on your map — exact, not approximate. Your routes become your identity.',
    img: '/images/gr5.jpeg',
  },
  {
    n: '02',
    name: 'Territories',
    stat: 'claim every boundary',
    desc: 'Cross a district boundary and it\'s claimed instantly — forever. 3,500+ territories worldwide waiting to be owned. Watch your empire grow with every ride.',
    img: '/images/gr2.jpg',
  },
  {
    n: '03',
    name: 'Diary',
    stat: 'your travel diary',
    desc: 'Every journey automatically archived. Roads, territories, distance, time — all of it. Scroll back through years of rides. A record only you could have built.',
    img: null,
  },
]

export default function FeatureBento() {
  return (
    <section className="bf-wrap" id="features">
      <div className="bf-inner">
        <p className="bf-kicker" data-animate>What RoadClaim does</p>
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
