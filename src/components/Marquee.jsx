const WORDS = ['Claim', '·', 'Track', '·', 'Own It', '·', 'Every Road', '·', 'Claim', '·', 'Track', '·', 'Own It', '·', 'Every Road', '·']

export default function Marquee() {
  return (
    <div className="marquee-wrap" aria-hidden="true">
      <div className="marquee-track">
        {[...WORDS, ...WORDS].map((w, i) => (
          <span key={i} className={`marquee-item${w === '·' ? ' marquee-sep' : i % 8 < 2 ? ' marquee-hi' : ''}`}>
            {w}
          </span>
        ))}
      </div>
    </div>
  )
}
