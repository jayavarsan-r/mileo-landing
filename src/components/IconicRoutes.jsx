const ROUTES = [
  { name: 'East Coast Road', dist: '160 km', diff: 'easy' },
  { name: 'Yercaud Loop', dist: '94 km', diff: 'moderate' },
  { name: 'Kodaikanal Loop', dist: '210 km', diff: 'moderate' },
  { name: 'Coorg Circuit', dist: '340 km', diff: 'moderate' },
  { name: 'Ooty via Pykara', dist: '280 km', diff: 'moderate' },
  { name: 'Chikkamagaluru Trail', dist: '420 km', diff: 'challenging' },
  { name: 'Sakleshpur Ghat', dist: '180 km', diff: 'challenging' },
  { name: 'Agumbe Ghat', dist: '140 km', diff: 'challenging' },
  { name: 'Nandi Hills Loop', dist: '110 km', diff: 'easy' },
  { name: 'Skandagiri Dawn', dist: '90 km', diff: 'easy' },
]

export default function IconicRoutes() {
  return (
    <section className="routes-wrap" id="routes">
      <div className="routes-inner">
        <div className="routes-head">
          <p className="routes-tag" data-animate>Iconic Routes</p>
          <h2 className="routes-h" data-animate data-delay="1">
            Every road. Every territory. Every circuit.
          </h2>
        </div>
        <div className="routes-strip">
          {ROUTES.map((r) => (
            <div key={r.name} className="route-tile">
              <div className="route-tile-name">{r.name}</div>
              <div className="route-tile-dist">{r.dist}</div>
              <div className={`route-tile-diff diff-${r.diff}`}>
                {r.diff.charAt(0).toUpperCase() + r.diff.slice(1)}
              </div>
              <div className="route-tile-bar" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
