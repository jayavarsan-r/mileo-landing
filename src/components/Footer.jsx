export default function Footer() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="footer-wrap">
      <div className="footer-top">
        <div>
          <div className="footer-logo">Mileo</div>
          <p className="footer-by">
            Built by an explorer, for explorers.<br />
            Launching 2025.
          </p>
        </div>

        <div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
            <div>
              <div className="footer-col-head">App</div>
              <ul className="footer-links">
                <li><a href="#features" onClick={e => { e.preventDefault(); go('features') }}>Explore</a></li>
                <li><a href="#how-it-works" onClick={e => { e.preventDefault(); go('how-it-works') }}>How It Works</a></li>
                <li><a href="#routes" onClick={e => { e.preventDefault(); go('routes') }}>Routes</a></li>
                <li><a href="#waitlist" onClick={e => { e.preventDefault(); go('waitlist') }}>Early Access</a></li>
              </ul>
            </div>
            <div>
              <div className="footer-col-head">Legal</div>
              <ul className="footer-links">
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div>
          <div className="footer-col-head">Follow the journey</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <a href="https://www.reddit.com/r/indianbikes/" target="_blank" rel="noopener noreferrer" className="footer-social-link">r/indianbikes</a>
            <a href="#" className="footer-social-link">LinkedIn</a>
          </div>
        </div>
      </div>

      <p className="footer-legal">
        Mileo is not affiliated with any mapping service or vehicle brand.
        All journey data is GPS-verified and stored securely on your device.
      </p>
    </footer>
  )
}
