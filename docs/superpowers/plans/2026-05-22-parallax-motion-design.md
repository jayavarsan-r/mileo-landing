# Parallax & 3D Motion Design Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the existing per-component scroll listeners and `useParallax` hook with a unified GSAP ScrollTrigger system, add CSS 3D depth staging across all 9 sections, and implement the per-section motion design from the spec.

**Architecture:** Single `html { perspective: 1400px }` 3D stage. Each section component manages its own GSAP context (`gsap.context() + ctx.revert()`). A single `pointermove` listener drives two CSS custom properties (`--mx`, `--my`) consumed by any element that needs mouse parallax. ScrollVideoHero gets a full GSAP rewrite; all other sections get targeted enhancements.

**Tech Stack:** React 18, Vite, GSAP 3 (ScrollTrigger plugin), CSS custom properties, SVG animation

> **No test framework exists in this project.** All verification steps are visual: start `npm run dev`, open browser, scroll/interact to confirm behavior. Commands to run are listed in each verification step.

---

## File Map

| Action | File | Responsibility |
|--------|------|----------------|
| Create | `src/hooks/useMouseParallax.js` | Single global mouse tracker; updates `--mx` / `--my` CSS vars |
| Create | `src/lib/motion.js` | Shared GSAP ease name constants |
| Modify | `src/main.jsx` | Register GSAP plugins once |
| Modify | `src/App.jsx` | Call `useMouseParallax()` once |
| Modify | `src/index.css` | Add `html { perspective }`, initial states for GSAP animated elements |
| Modify | `src/pages/LandingPage.jsx` | Replace `useScrollReveal` with GSAP section transitions |
| Rewrite | `src/components/ScrollVideoHero.jsx` | Full GSAP timeline, ticker + phone mockup moved in |
| Modify | `src/components/EditorialBreak.jsx` | GSAP entrance, remove `useParallax` |
| Modify | `src/components/StatsStrip.jsx` | GSAP stagger + gold rule draw |
| Modify | `src/components/DiarySection.jsx` | ScrollTrigger pin, Z-depth chips, remove `useParallax` |
| Modify | `src/components/RoadTypoSection.jsx` | Word-split headline, kenburns video, remove `useParallax` |
| Modify | `src/components/FeatureBento.jsx` | Alternating row entrance, ghost number parallax, image hover tilt |
| Modify | `src/components/HowItWorks.jsx` | Step entrance, ride log line-print, connector line |
| Modify | `src/components/Marquee.jsx` | CSS 3D tilt, speed ramp on enter |
| Modify | `src/components/WaitlistSection.jsx` | Radial glow, word stagger, form entrance |
| Modify | `src/index.css` | Marquee speed ramp class, ticker 3D styles, gold rule styles |
| Delete | `src/lib/useParallax.js` | Replaced by GSAP |
| Delete | `src/components/Hero.jsx` | Unused; ticker + phone moved to ScrollVideoHero |
| Modify | `.gitignore` | Add `.superpowers/` |

---

## Task 1: Install GSAP and register plugins

**Files:**
- Modify: `package.json`
- Modify: `src/main.jsx`

- [ ] **Step 1: Install GSAP**

```bash
cd /Users/jayavarsan/Downloads/TRAVELITT
npm install gsap@^3.12.5
```

Expected output: `added 1 package` — GSAP ships with ScrollTrigger bundled.

- [ ] **Step 2: Register plugins in main.jsx**

Open `src/main.jsx`. Replace the full file content:

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './index.css'
import App from './App.jsx'

gsap.registerPlugin(ScrollTrigger)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

- [ ] **Step 3: Verify dev server starts without errors**

```bash
npm run dev
```

Expected: server starts at `http://localhost:5173`, no console errors, page renders normally.

- [ ] **Step 4: Commit**

```bash
git add package.json package-lock.json src/main.jsx
git commit -m "feat: install GSAP and register ScrollTrigger plugin"
```

---

## Task 2: Create shared utilities

**Files:**
- Create: `src/lib/motion.js`
- Create: `src/hooks/useMouseParallax.js`

- [ ] **Step 1: Create motion.js ease constants**

```js
// src/lib/motion.js
export const ease = {
  smooth: 'power2.out',
  snappy: 'power3.out',
  film:   'cubic-bezier(0.16, 1, 0.3, 1)',
  spring: 'cubic-bezier(0.32, 0.72, 0, 1)',
}
```

- [ ] **Step 2: Create useMouseParallax hook**

```js
// src/hooks/useMouseParallax.js
import { useEffect } from 'react'
import { gsap } from 'gsap'

export function useMouseParallax() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.innerWidth < 768) return

    const root = document.documentElement
    const xTo = gsap.quickTo(root, '--mx', { duration: 0.6, ease: 'power2.out' })
    const yTo = gsap.quickTo(root, '--my', { duration: 0.6, ease: 'power2.out' })

    const onMove = (e) => {
      xTo((e.clientX / window.innerWidth  - 0.5) * 24)
      yTo((e.clientY / window.innerHeight - 0.5) * 16)
    }

    document.addEventListener('pointermove', onMove, { passive: true })
    return () => document.removeEventListener('pointermove', onMove)
  }, [])
}
```

- [ ] **Step 3: Add --mx / --my CSS vars and call hook in App.jsx**

In `src/index.css`, add inside `:root { ... }` (after the existing tokens):

```css
  --mx: 0px;
  --my: 0px;
```

In `src/App.jsx`, add the import and hook call at the top of the `App` component:

```jsx
import { useMouseParallax } from './hooks/useMouseParallax'

export default function App() {
  useMouseParallax()
  // ... rest of App unchanged
}
```

- [ ] **Step 4: Verify**

```bash
npm run dev
```

Open browser → open DevTools console → move mouse → run:
```js
getComputedStyle(document.documentElement).getPropertyValue('--mx')
```
Expected: a value like `"5.2px"` that changes as you move the mouse.

- [ ] **Step 5: Commit**

```bash
git add src/lib/motion.js src/hooks/useMouseParallax.js src/index.css src/App.jsx
git commit -m "feat: add shared motion utilities and global mouse parallax tracker"
```

---

## Task 3: Global CSS 3D stage + section transition system

**Files:**
- Modify: `src/index.css`
- Modify: `src/pages/LandingPage.jsx`

- [ ] **Step 1: Add perspective to html in index.css**

In `src/index.css`, find the `body { ... }` block and add the following **before** it:

```css
html {
  perspective: 1400px;
  perspective-origin: 50% 40%;
}
```

- [ ] **Step 2: Replace useScrollReveal with GSAP section transitions in LandingPage.jsx**

Replace the entire `useScrollReveal` function and its call in `LandingPage.jsx`:

```jsx
import { useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from '../components/Navbar'
import ScrollVideoHero from '../components/ScrollVideoHero'
import EditorialBreak from '../components/EditorialBreak'
import StatsStrip from '../components/StatsStrip'
import DiarySection from '../components/DiarySection'
import RoadTypoSection from '../components/RoadTypoSection'
import FeatureBento from '../components/FeatureBento'
import HowItWorks from '../components/HowItWorks'
import Marquee from '../components/Marquee'
import WaitlistSection from '../components/WaitlistSection'
import WaitlistModal from '../components/WaitlistModal'
import Footer from '../components/Footer'

export default function LandingPage() {
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    const sections = gsap.utils.toArray('[data-section-enter]')
    sections.forEach((el) => {
      gsap.fromTo(
        el,
        { scale: 0.97, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        }
      )
    })
    return () => ScrollTrigger.getAll().forEach((st) => st.kill())
  }, [])

  const openModal  = () => setShowModal(true)
  const closeModal = () => setShowModal(false)

  return (
    <>
      <Navbar onWaitlistClick={openModal} />
      <main>
        <ScrollVideoHero onCTAClick={openModal} />
        <EditorialBreak />
        <div data-section-enter><StatsStrip /></div>
        <div data-section-enter><DiarySection /></div>
        <RoadTypoSection />
        <div data-section-enter><FeatureBento /></div>
        <div data-section-enter><HowItWorks /></div>
        <div data-section-enter><Marquee /></div>
        <div data-section-enter><WaitlistSection /></div>
      </main>
      <Footer />
      {showModal && <WaitlistModal onClose={closeModal} />}
    </>
  )
}
```

- [ ] **Step 3: Verify section transitions**

```bash
npm run dev
```

Scroll down slowly. Each wrapped section (StatsStrip, DiarySection, etc.) should scale up from 0.97 and fade in as it enters the viewport from below. The effect is subtle — a "world opening" feel, not a dramatic zoom.

- [ ] **Step 4: Commit**

```bash
git add src/index.css src/pages/LandingPage.jsx
git commit -m "feat: add CSS 3D stage perspective and GSAP section transition system"
```

---

## Task 4: ScrollVideoHero — full GSAP rewrite + ticker + phone mockup

**Files:**
- Rewrite: `src/components/ScrollVideoHero.jsx`
- Modify: `src/index.css` (ticker 3D styles)

This is the most complex task. The strategy:
1. Move `ActivityTicker` + `PhoneMockup` from `Hero.jsx` into `ScrollVideoHero.jsx`
2. Remove all `progress` state and computed inline styles
3. GSAP context drives every visual animation
4. Video currentTime seeking is separate from the visual timeline (uses `onUpdate`)

- [ ] **Step 1: Add initial CSS states and ticker 3D styles to index.css**

Find the section in `src/index.css` after `/* ===== GLOBAL KEYFRAMES =====` and add:

```css
/* ===== CINE INITIAL STATES (GSAP sets final values) ===== */
.cine-stat-l,
.cine-stat-r,
.cine-stmt,
.cine-final-beat,
.cine-exit-overlay,
.cine-final-sub { opacity: 0; }

.cine-corner { opacity: 0; }

/* ===== TICKER 3D ===== */
.hero-ticker-3d {
  perspective: 400px;
  perspective-origin: 50% 100%;
}
.hero-ticker-3d .hero-ticker {
  transform: rotateX(-8deg);
  transform-style: preserve-3d;
}
```

- [ ] **Step 2: Rewrite ScrollVideoHero.jsx**

Replace the entire file:

```jsx
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { trackClick } from '../lib/supabase'

// ── Ticker ────────────────────────────────────────────────────────────────────
const TICKER_MESSAGES = [
  'Arjun uncovered 23 new streets this weekend',
  "Priya just crossed 42% of Chennai explored",
  'Meera rediscovered a ride from 2022',
  'Rahul unlocked a hidden route near Munnar',
  'Kavin explored 312 km this month',
  'Someone just uncovered a new district in Kerala',
  'A new memory was added to Coorg Circuit',
  'Ravi completed his first exploration streak',
]

function ActivityTicker() {
  const [index, setIndex]   = useState(0)
  const [phase, setPhase]   = useState('idle') // idle | out | in

  useEffect(() => {
    const interval = setInterval(() => {
      // flip out
      setPhase('out')
      setTimeout(() => {
        setIndex(i => (i + 1) % TICKER_MESSAGES.length)
        setPhase('in')
        setTimeout(() => setPhase('idle'), 350)
      }, 350)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const style = {
    opacity:   phase === 'out' ? 0 : 1,
    transform: phase === 'out'
      ? 'rotateX(15deg)'
      : phase === 'in'
        ? 'rotateX(-15deg)'
        : 'rotateX(0deg)',
    transition: 'opacity 0.35s ease, transform 0.35s ease',
  }

  return (
    <div className="hero-ticker">
      <span className="ticker-dot" />
      <span className="ticker-text" style={style}>
        {TICKER_MESSAGES[index]}
      </span>
    </div>
  )
}

// ── Phone Mockup ──────────────────────────────────────────────────────────────
function PhoneMockup() {
  return (
    <div className="hero-phone-wrap">
      <div className="phone-mockup">
        <div className="phone-notch" />
        <div className="phone-screen">
          <svg
            className="phone-map-svg"
            viewBox="0 0 260 420"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="260" height="420" fill="#0f1a2b" />
            {[60, 120, 180, 240, 300, 360].map(y => (
              <line key={`h${y}`} x1="0" y1={y} x2="260" y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            ))}
            {[50, 100, 150, 200].map(x => (
              <line key={`v${x}`} x1={x} y1="0" x2={x} y2="420" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            ))}
            <path d="M 0,128 Q 80,112 130,105 Q 180,98 260,92" stroke="rgba(255,255,255,0.10)" strokeWidth="1.5" fill="none" />
            <path d="M 0,55 Q 65,50 130,48 Q 195,46 260,52" stroke="rgba(255,255,255,0.10)" strokeWidth="1.5" fill="none" />
            <polygon className="map-poly" points="65,55 115,48 128,88 95,102 60,88"  fill="rgba(255,79,44,0)" stroke="rgba(255,79,44,0.85)" strokeWidth="0.8" />
            <polygon className="map-poly" points="115,48 158,43 170,80 140,92 128,88" fill="rgba(255,79,44,0)" stroke="rgba(255,79,44,0.85)" strokeWidth="0.8" />
            <polygon className="map-poly" points="60,88 95,102 105,142 72,155 50,128" fill="rgba(255,79,44,0)" stroke="rgba(255,79,44,0.85)" strokeWidth="0.8" />
            <polygon className="map-poly" points="95,102 128,88 140,92 145,132 115,148 100,135" fill="rgba(255,79,44,0)" stroke="rgba(255,79,44,0.85)" strokeWidth="0.8" />
            <polygon className="map-poly" points="140,92 170,80 178,118 152,132 140,118" fill="rgba(255,79,44,0)" stroke="rgba(255,79,44,0.85)" strokeWidth="0.8" />
            <polygon className="map-poly" points="38,38 72,32 72,55 48,68 30,55"   fill="rgba(255,79,44,0)" stroke="rgba(255,79,44,0.85)" strokeWidth="0.8" />
            <polygon className="map-poly" points="38,55 72,55 65,88 40,95 28,75"   fill="rgba(255,79,44,0)" stroke="rgba(255,79,44,0.85)" strokeWidth="0.8" />
            <polygon className="map-poly" points="105,142 140,132 148,168 115,178 100,162" fill="rgba(255,79,44,0)" stroke="rgba(255,79,44,0.85)" strokeWidth="0.8" />
            <circle cx="128" cy="88" r="5" fill="#FF4F2C">
              <animate attributeName="r" values="5;8;5" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="1;0.4;1" dur="2s" repeatCount="indefinite" />
            </circle>
            <circle cx="128" cy="88" r="3" fill="#FF4F2C" />
          </svg>
        </div>
        <div className="phone-stats-bar">
          <div className="phone-stat">
            <span className="phone-stat-value">68%</span>
            <span className="phone-stat-label">of Chennai</span>
          </div>
          <div className="phone-stat-divider" />
          <div className="phone-stat">
            <span className="phone-stat-value">412</span>
            <span className="phone-stat-label">roads</span>
          </div>
          <div className="phone-stat-divider" />
          <div className="phone-stat">
            <span className="phone-stat-value">14</span>
            <span className="phone-stat-label">this month</span>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function ScrollVideoHero({ onCTAClick }) {
  const containerRef = useRef(null)
  const videoRef     = useRef(null)
  const progressRef  = useRef(null)
  const [videoReady, setVideoReady] = useState(false)

  useEffect(() => {
    const v = videoRef.current; if (!v) return
    const mark = () => setVideoReady(true)
    v.addEventListener('loadeddata', mark)
    v.addEventListener('canplay', mark)
    return () => { v.removeEventListener('loadeddata', mark); v.removeEventListener('canplay', mark) }
  }, [])

  useEffect(() => {
    const container = containerRef.current
    const video     = videoRef.current
    if (!container || !video) return

    const isMobile    = window.innerWidth < 768
    const noMotion    = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // ── Video seeking (always, regardless of motion preference) ──
    const seekST = ScrollTrigger.create({
      trigger:  container,
      start:    'top top',
      end:      '+=820%',
      scrub:    true,
      onUpdate: (self) => {
        if (progressRef.current) {
          progressRef.current.style.width = `${self.progress * 100}%`
        }
        if (video.readyState >= 2 && video.duration) {
          video.currentTime = self.progress * video.duration
        }
      },
    })

    if (noMotion || isMobile) return () => seekST.kill()

    const ctx = gsap.context(() => {
      // ── Main scrubbed visual timeline ──────────────────────────
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger:      container,
          start:        'top top',
          end:          '+=820%',
          scrub:        1.5,
          pin:          '.cine-sticky',
          anticipatePin: 1,
        },
      })

      // Video scale + filter
      tl.fromTo(video,
        { scale: 1.0, filter: 'grayscale(1) brightness(0.90) contrast(1.08)' },
        { scale: 1.10, filter: 'grayscale(1) brightness(0.55) contrast(1.50)', ease: 'none', duration: 1 },
        0
      )

      // Grain intensifies
      tl.fromTo('.cine-grain', { opacity: 0.06 }, { opacity: 0.24, ease: 'none', duration: 1 }, 0)

      // Vignette extra (0.55 → 1.0)
      tl.fromTo('.cine-vignette', { '--vx': 0 }, { '--vx': 0.55, ease: 'none', duration: 0.45 }, 0.55)

      // gr2 poster
      tl.fromTo('.cine-img-flash:not(.cine-img-yellow)',
        { opacity: 0.20 }, { opacity: 0.06, ease: 'none', duration: 1 }, 0)
      tl.fromTo('.cine-img-yellow',
        { opacity: 0 }, { opacity: 0.58, ease: 'none', duration: 1 }, 0)

      // Corner labels in → out
      tl.fromTo('.cine-corner', { opacity: 0 }, { opacity: 1, duration: 0.05 }, 0.02)
      tl.to('.cine-corner', { opacity: 0, duration: 0.11 }, 0.72)

      // Phone mockup mouse tracking (CSS var driven, always on)
      tl.set('.hero-phone-wrap', {
        transformStyle: 'preserve-3d',
        rotateY: 'calc(var(--mx) * 0.25deg)',
        rotateX: 'calc(var(--my) * -0.15deg)',
      }, 0)

      // Map polygon fill-opacity light-up (0.05 → 0.5 staggered)
      tl.fromTo('.map-poly',
        { attr: { fill: 'rgba(255,79,44,0)' } },
        { attr: { fill: 'rgba(255,79,44,0.50)' }, stagger: 0.01, duration: 0.12 },
        0.05
      )

      // Beat 1 in (0.08) / out (0.33)
      tl.fromTo('.cine-stat-l', { opacity: 0, x: -52 }, { opacity: 1, x: 0, duration: 0.09 }, 0.08)
      tl.to('.cine-stat-l', { opacity: 0, x: -52, duration: 0.09 }, 0.33)

      // Beat 2 in (0.38) / out (0.57)
      tl.fromTo('.cine-stat-r', { opacity: 0, x: 52 }, { opacity: 1, x: 0, duration: 0.08 }, 0.38)
      tl.to('.cine-stat-r', { opacity: 0, x: 52, duration: 0.09 }, 0.57)

      // Beat 3 in (0.62) — word stagger — out (0.76)
      tl.fromTo('.cine-stmt', { opacity: 0 }, { opacity: 1, duration: 0.01 }, 0.62)
      tl.fromTo('.cine-stmt-word',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, stagger: 0.008, duration: 0.07 },
        0.62
      )
      tl.to('.cine-stmt', { opacity: 0, y: -20, duration: 0.06 }, 0.76)

      // Beat 4 in (0.80) + scale (0.80 → 1.0)
      tl.fromTo('.cine-final-beat', { opacity: 0, scale: 0.88 }, { opacity: 1, duration: 0.07 }, 0.80)
      tl.to('.cine-final-beat', { scale: 5.2, ease: 'none', duration: 0.20 }, 0.80)

      // CTA (0.92)
      tl.fromTo('.cine-final-sub', { opacity: 0 }, { opacity: 1, duration: 0.06 }, 0.92)

      // Exit overlay (0.93)
      tl.fromTo('.cine-exit-overlay', { opacity: 0 }, { opacity: 1, ease: 'none', duration: 0.07 }, 0.93)

      // Topo mouse tracking
      gsap.to('.hero-topo', {
        x: 'var(--mx)',
        y: 'var(--my)',
        duration: 0,
        // real-time via CSS vars — no GSAP tween needed, set via onMove
      })

    }, container)

    return () => { ctx.revert(); seekST.kill() }
  }, [videoReady])

  return (
    <div ref={containerRef} style={{ height: '820vh', position: 'relative' }}>
      <div className="cine-sticky">

        <video ref={videoRef} className="cine-video" src="/video/video.mp4"
          muted playsInline preload="auto" tabIndex={-1}
        />
        {!videoReady && <div className="cine-fallback" />}

        <img src="/images/gr2.jpg" className="cine-img-flash"         style={{ opacity: 0.20 }} alt="" aria-hidden="true" />
        <img src="/images/gr2.jpg" className="cine-img-flash cine-img-yellow" style={{ opacity: 0 }}    alt="" aria-hidden="true" />

        <div className="cine-grain"   style={{ opacity: 0.06 }} aria-hidden="true" />
        <div className="cine-vignette" style={{ '--vx': 0 }}    aria-hidden="true" />

        <div className="cine-corner cine-tl">
          <span className="cine-logo">ROADCLAIM</span>
          <span className="cine-logo-dot" />
        </div>
        <div className="cine-corner cine-tr">GPS TRACKED</div>
        <div className="cine-corner cine-bl">
          <span>WORLDWIDE</span><span>BETA LAUNCH 2025</span>
        </div>
        <div className="cine-corner cine-br">
          <span>2025</span><span>BETA</span>
        </div>

        {/* Beat 1 */}
        <div className="cine-beat cine-stat-l">
          <span className="cine-big-num">847</span>
          <span className="cine-unit-acc">KM DOCUMENTED</span>
          <span className="cine-unit-dim">ACROSS 23 RIDES · OVER 3 YEARS</span>
        </div>

        {/* Beat 2 */}
        <div className="cine-beat cine-stat-r">
          <span className="cine-big-num">09</span>
          <span className="cine-unit-acc">TERRITORIES</span>
          <span className="cine-unit-dim">ROADS + DISTRICTS CLAIMED</span>
        </div>

        {/* Beat 3 — word-split spans */}
        <div className="cine-beat cine-stmt">
          <span className="cine-stmt-l">
            {'EVERY ROAD.'.split(' ').map(w => (
              <span key={w} className="cine-stmt-word" style={{ display: 'inline-block', marginRight: '0.2em' }}>{w}</span>
            ))}
          </span>
          <span className="cine-stmt-l cine-acc-text">
            {'EVERY TERRITORY.'.split(' ').map(w => (
              <span key={w} className="cine-stmt-word" style={{ display: 'inline-block', marginRight: '0.2em' }}>{w}</span>
            ))}
          </span>
          <span className="cine-stmt-l" style={{ fontSize: 'clamp(28px,4vw,58px)', opacity: 0.72 }}>
            {'FOREVER YOURS.'.split(' ').map(w => (
              <span key={w} className="cine-stmt-word" style={{ display: 'inline-block', marginRight: '0.2em' }}>{w}</span>
            ))}
          </span>
          <span className="cine-stmt-sub">Document every ride. Claim what you cross. Keep it all.</span>
        </div>

        {/* Beat 4 */}
        <div className="cine-beat cine-final-beat">
          <span className="cine-final-l">ROAD</span>
          <span className="cine-final-l cine-acc-text">CLAIM</span>
          <div className="cine-final-sub">
            <p>Your territory. Your identity. Your road.</p>
            <button className="cine-cta-btn"
              onClick={() => { trackClick('scroll_hero_cta'); onCTAClick?.() }}>
              Claim your territory →
            </button>
          </div>
        </div>

        <div className="cine-exit-overlay" aria-hidden="true" />

        {/* Phone mockup — Z+60 foreground layer */}
        <div className="hero-phone-wrap" style={{ position: 'absolute', right: '8%', top: '50%', transform: 'translateY(-50%) translateZ(60px)' }}>
          <PhoneMockup />
        </div>

        {/* Activity ticker — 3D floating signage */}
        <div className="hero-ticker-3d" style={{ position: 'absolute', bottom: '80px', left: '50%', transform: 'translateX(-50%) translateZ(40px)' }}>
          <ActivityTicker />
        </div>

        {/* Topo parallax — mouse tracked via CSS vars */}
        <div className="hero-topo" style={{ transform: 'translate(var(--mx), var(--my))' }} />

        {/* Progress bar */}
        <div className="cine-bar" aria-hidden="true">
          <div ref={progressRef} className="cine-bar-fill" style={{ width: '0%' }} />
        </div>

      </div>
    </div>
  )
}
```

- [ ] **Step 3: Verify ScrollVideoHero**

```bash
npm run dev
```

1. Page loads — hero video visible, corners visible, phone mockup visible in bottom-right area
2. Move mouse — topo overlay subtly shifts direction of mouse, phone tilts slightly in 3D
3. Scroll slowly — video scrubs, beats appear/disappear at the right scroll positions
4. Progress bar fills from left to right as you scroll through hero
5. At ~80% scroll through hero — "ROADCLAIM" text grows massive and fills screen
6. At bottom of hero — exit overlay fades in, entering the next section
7. Ticker shows in bottom center, rotated in 3D — flips on message change

- [ ] **Step 4: Commit**

```bash
git add src/components/ScrollVideoHero.jsx src/index.css
git commit -m "feat: rewrite ScrollVideoHero with GSAP ScrollTrigger, add ticker + phone mockup"
```

---

## Task 5: EditorialBreak — kenburns + text stagger

**Files:**
- Modify: `src/components/EditorialBreak.jsx`

- [ ] **Step 1: Rewrite EditorialBreak.jsx**

```jsx
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function EditorialBreak() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Kenburns: video scales down as section enters
      gsap.fromTo('.eb-vid',
        { scale: 1.12 },
        {
          scale: 1.0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end:   'bottom top',
            scrub: 1,
          },
        }
      )

      // Overlay gradient shift on viewport entry
      gsap.fromTo('.eb-overlay',
        { opacity: 0.6 },
        {
          opacity: 0.75,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end:   'center center',
            scrub: true,
          },
        }
      )

      // Text: line-by-line stagger
      const lines = gsap.utils.toArray('.eb-content > *')
      gsap.fromTo(lines,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.eb-content',
            start:   'top 80%',
            once:    true,
          },
        }
      )

      // Rule draws right-to-left
      gsap.fromTo('.eb-rule',
        { scaleX: 0, transformOrigin: 'right' },
        {
          scaleX: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.eb-rule',
            start:   'top 85%',
            once:    true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="eb-wrap" ref={sectionRef}>
      <div className="eb-vid-outer">
        <video
          src="/video/car_road.mp4"
          className="eb-vid"
          autoPlay loop muted playsInline
        />
      </div>
      <div className="cine-grain" style={{ opacity: 0.10, zIndex: 2 }} aria-hidden="true" />
      <div className="eb-overlay" aria-hidden="true" />
      <div className="eb-content">
        <p className="eb-eyebrow">A living travel diary</p>
        <h2 className="eb-h">Every road.<br />Yours forever.</h2>
        <p className="eb-body">
          Imagine opening the app years from now.<br />
          Every road you've ever ridden — still glowing on the map.<br />
          Every territory you crossed — still claimed, still yours.
        </p>
        <div className="eb-rule" />
        <p className="eb-footnote">Roads claimed. Territories owned. Memories kept.</p>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Verify**

```bash
npm run dev
```

Scroll to EditorialBreak. Video should start slightly zoomed in and scale out as you arrive. Text lines should stagger in sequentially from bottom. The gold rule should draw from right to left after the text.

- [ ] **Step 3: Commit**

```bash
git add src/components/EditorialBreak.jsx
git commit -m "feat: EditorialBreak kenburns + line stagger + rule draw"
```

---

## Task 6: StatsStrip — entrance stagger + gold GPS trace

**Files:**
- Modify: `src/components/StatsStrip.jsx`
- Modify: `src/index.css`

- [ ] **Step 1: Add gold rule CSS to index.css**

Find the `/* ===== SCROLL TRIGGERS =====` section in `index.css` and add:

```css
/* ===== STATS GOLD TRACE ===== */
.stats-gold-trace {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 1px;
  background: #D4C84A;
  transform-origin: left;
  transform: scaleX(0);
}
.stats-gold-trace::after {
  content: '';
  position: absolute;
  right: 0;
  top: -2px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #D4C84A;
  box-shadow: 0 0 8px #D4C84A, 0 0 16px rgba(212,200,74,0.5);
}
```

- [ ] **Step 2: Rewrite StatsStrip.jsx**

```jsx
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const STATS = [
  { end: 3500, suffix: '+',  label: 'Explorable Places Worldwide',       mono: true },
  { end: 60,   suffix: ' M+', label: 'Kilometres of World to Discover',   mono: true },
  { end: 0,    suffix: '',    label: 'Apps That Map Your Life Like This',  mono: true },
  { display: 'Forever', label: 'Your exploration story is yours',         mono: false },
]

function easeOut(t) { return 1 - Math.pow(1 - t, 3) }

function CountUp({ end, suffix }) {
  const [val, setVal]   = useState(0)
  const startRef = useRef(null)
  const rafRef   = useRef(null)

  useEffect(() => {
    startRef.current = performance.now()
    const tick = (now) => {
      const t = Math.min((now - startRef.current) / 1600, 1)
      setVal(Math.round(easeOut(t) * end))
      if (t < 1) rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [end])

  return <>{val}{suffix}</>
}

export default function StatsStrip() {
  const sectionRef = useRef(null)
  const traceRef   = useRef(null)
  const [go, setGo] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stat items stagger in
      gsap.fromTo('.stat-item',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.6,
          ease: 'power2.out',
          onStart: () => setGo(true),
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once:  true,
          },
        }
      )

      // Gold GPS trace draws left to right
      gsap.fromTo(traceRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once:  true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="stats-wrap" ref={sectionRef} style={{ position: 'relative' }}>
      <div className="stats-row">
        {STATS.map((s, i) => (
          <div key={i} className="stat-item" style={{ opacity: 0 }}>
            <div className={`stat-num${s.mono ? '' : ' white'}`}>
              {s.display ? s.display : go ? <CountUp end={s.end} suffix={s.suffix} /> : `0${s.suffix}`}
            </div>
            <div className="stat-lbl">{s.label}</div>
          </div>
        ))}
      </div>
      <div ref={traceRef} className="stats-gold-trace" />
    </section>
  )
}
```

- [ ] **Step 3: Verify**

```bash
npm run dev
```

Scroll to StatsStrip. Stat items should stagger in from below. A gold 1px line should draw left-to-right across the bottom of the section with a glowing dot at the leading edge.

- [ ] **Step 4: Commit**

```bash
git add src/components/StatsStrip.jsx src/index.css
git commit -m "feat: StatsStrip GSAP entrance stagger + gold GPS trace line"
```

---

## Task 7: DiarySection — ScrollTrigger pin + Z-depth chips

**Files:**
- Modify: `src/components/DiarySection.jsx`
- Modify: `src/index.css`

- [ ] **Step 1: Add Z-depth chip styles to index.css**

Find the DiarySection CSS block in `index.css` (search for `.ds-wrap`) and add after it:

```css
/* Chip Z-depth layers */
.ds-chip.chip-tl { transform: translateZ(20px); }
.ds-chip.chip-tr { transform: translateZ(40px); }
.ds-chip.chip-bl { transform: translateZ(60px); }

.ds-phone-glow-expand {
  background: radial-gradient(circle at 50% 50%, rgba(212,200,74,0.08) 0%, transparent 60%);
  position: absolute;
  inset: -40%;
  pointer-events: none;
  opacity: 0;
}
```

- [ ] **Step 2: Rewrite DiarySection.jsx**

```jsx
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const CHIPS = [
  { date: 'APR 14, 2022 · 6:43 AM', route: 'Coorg Circuit', sub: '247 km · part of your story forever', cls: 'chip-tl', delay: 0 },
  { date: 'FIRST EXPLORED ROAD ↗',  route: 'Your milestone', sub: 'The moment your world started opening up', cls: 'chip-tr', delay: 0.15 },
  { date: 'YOUR LONGEST JOURNEY',   route: '847 km',         sub: 'Still your personal best',               cls: 'chip-bl', delay: 0.30 },
]

const CLAIMS = [
  { label: 'Record',   desc: 'Every road, every place — captured automatically as you move through your world.' },
  { label: 'Discover', desc: 'New places light up the moment you arrive. Part of your map forever.' },
  { label: 'Relive',   desc: "Go back to any journey, any road, any memory — anytime." },
]

export default function DiarySection() {
  const sectionRef  = useRef(null)
  const phoneRef    = useRef(null)
  const glowRef     = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth < 768
      const noMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      // ── Glow expand (always, even on mobile) ──
      gsap.fromTo(glowRef.current,
        { opacity: 0, scale: 0.6 },
        {
          opacity: 1,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end:   'center center',
            scrub: true,
          },
        }
      )

      if (noMotion || isMobile) return

      // ── Pin ──────────────────────────────────────────────────
      ScrollTrigger.create({
        trigger:       sectionRef.current,
        start:         'top top',
        end:           '+=150%',
        pin:           true,
        anticipatePin: 1,
        scrub:         1.2,
        onUpdate: (self) => {
          const p = self.progress

          // Phone entrance: 0 → 0.4
          const phoneY = gsap.utils.interpolate(80, 0, Math.min(p / 0.4, 1))
          const phoneR = gsap.utils.interpolate(8, 0,  Math.min(p / 0.4, 1))
          if (phoneRef.current) {
            gsap.set(phoneRef.current, { y: phoneY, rotateY: phoneR })
          }

          // Chips appear: chip-tl 0.4, chip-tr 0.55, chip-bl 0.70
          const chipTl = sectionRef.current.querySelector('.chip-tl')
          const chipTr = sectionRef.current.querySelector('.chip-tr')
          const chipBl = sectionRef.current.querySelector('.chip-bl')
          if (chipTl) gsap.set(chipTl, { opacity: Math.min(Math.max((p - 0.40) / 0.15, 0), 1), x: gsap.utils.interpolate(-60, 0, Math.min(Math.max((p - 0.40) / 0.15, 0), 1)) })
          if (chipTr) gsap.set(chipTr, { opacity: Math.min(Math.max((p - 0.55) / 0.15, 0), 1), x: gsap.utils.interpolate(60, 0,  Math.min(Math.max((p - 0.55) / 0.15, 0), 1)) })
          if (chipBl) gsap.set(chipBl, { opacity: Math.min(Math.max((p - 0.70) / 0.15, 0), 1), y: gsap.utils.interpolate(40, 0,  Math.min(Math.max((p - 0.70) / 0.15, 0), 1)) })

          // Claims row: appear at 0.85
          const claims = sectionRef.current.querySelectorAll('.ds-claim')
          const claimO = Math.min(Math.max((p - 0.85) / 0.15, 0), 1)
          claims.forEach((c, i) => gsap.set(c, { opacity: claimO, y: gsap.utils.interpolate(20, 0, claimO) }))
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="ds-wrap" ref={sectionRef} style={{ transformStyle: 'preserve-3d' }}>
      <div className="ds-bg-glow" aria-hidden="true" />
      <div ref={glowRef} className="ds-phone-glow-expand" aria-hidden="true" />

      <div className="ds-headline">
        <p className="ds-eyebrow">Your explored life, preserved</p>
        <h2 className="ds-h">
          You'll forget.<br /><span className="ds-acc">Mileo won't.</span>
        </h2>
        <p className="ds-sub">
          Every road you've ever travelled — the exact route, the exact moment,<br />
          the exact time. Captured automatically. Yours to relive, forever.
        </p>
      </div>

      <div className="ds-phone-wrap">
        <div className="ds-phone-glow" aria-hidden="true" />
        {CHIPS.map(c => (
          <div key={c.cls} className={`ds-chip ${c.cls}`} style={{ opacity: 0 }}>
            <span className="ds-chip-date">{c.date}</span>
            <span className="ds-chip-route">{c.route}</span>
            <span className="ds-chip-sub">{c.sub}</span>
          </div>
        ))}
        <div ref={phoneRef} className="ds-phone-inner" style={{ y: 80, rotateY: 8, transformStyle: 'preserve-3d' }}>
          <div className="ds-phone-frame">
            <video src="/video/iphone_map.mp4" autoPlay loop muted playsInline className="ds-phone-video" />
          </div>
        </div>
        <div className="ds-phone-label">Every ride. Saved forever.</div>
      </div>

      <div className="ds-claims">
        {CLAIMS.map(c => (
          <div key={c.label} className="ds-claim" style={{ opacity: 0 }}>
            <span className="ds-claim-label">{c.label}</span>
            <span className="ds-claim-desc">{c.desc}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Verify**

```bash
npm run dev
```

Scroll to DiarySection. Section pins. Phone slides up and de-rotates as you scroll. Chips float in from different directions and depths — they should feel physically closer/farther due to the Z-depth CSS. Claims fade in last.

- [ ] **Step 4: Commit**

```bash
git add src/components/DiarySection.jsx src/index.css
git commit -m "feat: DiarySection ScrollTrigger pin + Z-depth chip entrance"
```

---

## Task 8: RoadTypoSection — word-split headline + kenburns

**Files:**
- Modify: `src/components/RoadTypoSection.jsx`

- [ ] **Step 1: Rewrite RoadTypoSection.jsx**

```jsx
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function RoadTypoSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Kenburns + brightness
      gsap.fromTo('.rts-vid',
        { scale: 1.12, filter: 'brightness(0.7)' },
        {
          scale: 1.0,
          filter: 'brightness(0.55)',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end:   'bottom top',
            scrub: 1,
          },
        }
      )

      // Eyebrow slides in
      gsap.fromTo('.rts-tag',
        { opacity: 0, x: -20 },
        {
          opacity: 1, x: 0, duration: 0.5, ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
        }
      )

      // Word stagger — each .rts-word span
      gsap.fromTo('.rts-word',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.04,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.rts-h',
            start: 'top 80%',
            once:  true,
          },
          onStart: () => {
            // Gold accent words reveal on enter
            document.querySelectorAll('.rts-word--acc').forEach(el => {
              el.style.color = '#D4C84A'
            })
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="rts-wrap" ref={sectionRef}>
      <div className="rts-vid-outer">
        <video src="/video/road_typo.mp4" className="rts-vid" autoPlay loop muted playsInline />
      </div>
      <div className="cine-grain" style={{ opacity: 0.08, zIndex: 2 }} aria-hidden="true" />
      <div className="rts-overlay" aria-hidden="true" />
      <div className="rts-content">
        <span className="rts-tag">Every journey. Remembered.</span>
        <h2 className="rts-h">
          {'Your world.'.split(' ').map((w, i) => (
            <span key={i} className="rts-word" style={{ display: 'inline-block', marginRight: '0.25em', opacity: 0 }}>{w}</span>
          ))}
          <br />
          {'Your story.'.split(' ').map((w, i) => (
            <span key={i} className={`rts-word rts-word--acc`} style={{ display: 'inline-block', marginRight: '0.25em', opacity: 0, color: 'white' }}>{w}</span>
          ))}
        </h2>
        <p className="rts-sub">
          Mileo turns every journey into a permanent chapter<br />
          in the story of everywhere you've ever been.
        </p>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Verify**

```bash
npm run dev
```

Scroll to RoadTypoSection. Video zooms out as you enter. "Your world." words stagger in. "Your" "story." words appear with gold colour.

- [ ] **Step 3: Commit**

```bash
git add src/components/RoadTypoSection.jsx
git commit -m "feat: RoadTypoSection word-split stagger + gold reveal + kenburns"
```

---

## Task 9: FeatureBento — alternating entrance + image hover tilt

**Files:**
- Modify: `src/components/FeatureBento.jsx`

- [ ] **Step 1: Rewrite FeatureBento.jsx**

```jsx
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const FEATURES = [
  { n: '01', name: 'Journeys',    stat: 'every road. remembered.',  desc: 'GPS matched to real road geometry. Every segment you travel glows on your personal map — exact, not approximate. Your routes become your story.', img: '/images/gr5.jpeg' },
  { n: '02', name: 'Exploration', stat: 'uncover every place',      desc: 'Every district, neighbourhood, and hidden corner you visit gets added to your progression map. 3,500+ places worldwide waiting to be discovered. Watch your explored world grow with every journey.', img: '/images/gr2.jpg' },
  { n: '03', name: 'Memories',    stat: 'your exploration diary',   desc: 'Every journey automatically archived. Roads, places, distance, time — all of it. Scroll back through years of adventures. A story only you could have lived.', img: null },
]

export default function FeatureBento() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Alternating row entrance
      gsap.utils.toArray('.bf-row').forEach((row, i) => {
        const dir = i % 2 === 0 ? -60 : 60
        const imgDir = i % 2 === 0 ? 60 : -60

        gsap.fromTo(row,
          { opacity: 0, x: dir },
          {
            opacity: 1, x: 0, duration: 0.7, ease: 'power2.out',
            scrollTrigger: { trigger: row, start: 'top 75%', once: true },
          }
        )

        const imgFrame = row.querySelector('.bf-img-frame, .bf-img-placeholder')
        if (imgFrame) {
          gsap.fromTo(imgFrame,
            { x: imgDir },
            {
              x: 0, duration: 0.7, ease: 'power2.out',
              scrollTrigger: { trigger: row, start: 'top 75%', once: true },
            }
          )
        }
      })

      // Ghost number parallax (slower scroll = depth)
      gsap.utils.toArray('.bf-n').forEach(n => {
        gsap.to(n, {
          y: -60,
          ease: 'none',
          scrollTrigger: {
            trigger: n.closest('.bf-row'),
            start: 'top bottom',
            end:   'bottom top',
            scrub: true,
          },
        })
      })

      // Image inner parallax (lags behind frame = depth)
      gsap.utils.toArray('.bf-img').forEach(img => {
        gsap.to(img, {
          y: 20,
          ease: 'none',
          scrollTrigger: {
            trigger: img.closest('.bf-img-frame'),
            start: 'top bottom',
            end:   'bottom top',
            scrub: true,
          },
        })
      })
    }, sectionRef)

    // Image hover tilt (outside gsap.context to avoid scope issues)
    const frames = sectionRef.current?.querySelectorAll('.bf-img-frame')
    const cleanups = []
    frames?.forEach(frame => {
      const onMove = (e) => {
        const rect = frame.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width  - 0.5
        const y = (e.clientY - rect.top)  / rect.height - 0.5
        gsap.to(frame, { rotateY: x * 16, rotateX: -y * 10, duration: 0.3, ease: 'power2.out', transformPerspective: 600 })
      }
      const onLeave = () => {
        gsap.to(frame, { rotateY: 0, rotateX: 0, duration: 0.5, ease: 'power2.out' })
      }
      frame.addEventListener('mousemove', onMove)
      frame.addEventListener('mouseleave', onLeave)
      cleanups.push(() => { frame.removeEventListener('mousemove', onMove); frame.removeEventListener('mouseleave', onLeave) })
    })

    return () => { ctx.revert(); cleanups.forEach(fn => fn()) }
  }, [])

  return (
    <section className="bf-wrap" id="features" ref={sectionRef}>
      <div className="bf-inner">
        <p className="bf-kicker">What Mileo does</p>
        <div className="bf-rows">
          {FEATURES.map((f, i) => (
            <div key={f.n} className="bf-row" style={{ opacity: 0 }}>
              <span className="bf-n" style={{ position: 'relative', zIndex: 0 }}>{f.n}</span>
              <h2 className="bf-name">{f.name}</h2>
              <div className="bf-body">
                <span className="bf-stat">{f.stat}</span>
                <p className="bf-desc">{f.desc}</p>
              </div>
              {f.img ? (
                <div className="bf-img-frame">
                  <img src={f.img} className="bf-img" alt="" aria-hidden="true" />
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
```

- [ ] **Step 2: Verify**

```bash
npm run dev
```

Scroll to FeatureBento. Rows alternate entering from left/right. The large ghost numbers (01/02/03) scroll at a slower rate than the content — they lag behind slightly. Hover over an image — it should tilt in 3D toward the cursor.

- [ ] **Step 3: Commit**

```bash
git add src/components/FeatureBento.jsx
git commit -m "feat: FeatureBento alternating entrance + ghost parallax + image 3D hover tilt"
```

---

## Task 10: HowItWorks — step entrance + ride log print + connector line

**Files:**
- Modify: `src/components/HowItWorks.jsx`
- Modify: `src/index.css`

- [ ] **Step 1: Add connector line CSS to index.css**

Find `.hiw-steps` in `index.css` and add after its closing brace:

```css
.hiw-steps {
  position: relative;
}
.hiw-steps::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  width: 1px;
  height: 100%;
  background: rgba(8,11,14,0.15);
  transform: scaleY(0);
  transform-origin: top;
}
.hiw-steps.connector-drawn::before {
  transform: scaleY(1);
  transition: transform 0.8s cubic-bezier(0.16,1,0.3,1);
}
```

- [ ] **Step 2: Rewrite HowItWorks.jsx**

```jsx
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const STEPS = [
  { n: '01', title: 'Ride.',     tag: 'Auto-detect · GPS tracking', body: 'Just ride. Mileo detects your speed and starts recording automatically. Phone stays in your pocket — every road mapped, every place discovered.' },
  { n: '02', title: 'Discover.', tag: 'Instant · Permanent',        body: 'The moment you explore a new area, it fills your map with your colour. Roads light up. Districts expand. Watch your explored world grow with every journey.' },
  { n: '03', title: 'Relive.',   tag: 'Forever archived · Auto-built', body: null },
]

const RIDE_LOG = [
  { year: '2022', route: 'Coorg Circuit',  km: '247 km',  when: 'APR 14 · 6:43 AM' },
  { year: '2023', route: 'Nandi Hills',    km: '98 km',   when: 'JAN 07 · 5:12 AM' },
  { year: '——',   route: 'Your next ride', km: '—',       when: 'waiting',           pulse: true },
]

const STEP_ENTRANCE = [
  { x: -80, y: 0 },
  { x: 0,   y: 30 },
  { x: 80,  y: 0 },
]

export default function HowItWorks() {
  const sectionRef  = useRef(null)
  const stepsRef    = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Steps horizontal entrance (staggered)
      const rows = gsap.utils.toArray('.hiw-row')
      rows.forEach((row, i) => {
        gsap.fromTo(row,
          { opacity: 0, x: STEP_ENTRANCE[i].x, y: STEP_ENTRANCE[i].y },
          {
            opacity: 1, x: 0, y: 0,
            duration: 0.7,
            ease: 'power2.out',
            delay: i * 0.12,
            scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', once: true },
          }
        )
      })

      // Connector line draws
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 70%',
        once: true,
        onEnter: () => stepsRef.current?.classList.add('connector-drawn'),
      })

      // Ride log lines print one-by-one (stagger after step 3 enters)
      gsap.fromTo('.hiw-rl-row',
        { opacity: 0, y: 10 },
        {
          opacity: 1, y: 0,
          stagger: 0.10,
          duration: 0.4,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.hiw-ridelog', start: 'top 80%', once: true },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="hiw-wrap" id="how-it-works" ref={sectionRef}>
      <div className="hiw-header">
        <span className="hiw-eyebrow">The experience</span>
        <h2 className="hiw-title">Three things.<br />One ride.</h2>
      </div>

      <div className="hiw-steps" ref={stepsRef}>
        {STEPS.map((s, i) => (
          <div key={s.n} className="hiw-row" style={{ opacity: 0 }}>
            <span className="hiw-n">{s.n}</span>
            <h3 className="hiw-step-title">{s.title}</h3>
            <div className="hiw-step-right">
              <span className="hiw-tag">{s.tag}</span>
              {s.body
                ? <p className="hiw-body">{s.body}</p>
                : (
                  <div className="hiw-ridelog">
                    {RIDE_LOG.map(r => (
                      <div key={r.route} className={`hiw-rl-row${r.pulse ? ' hiw-rl-pulse' : ''}`} style={{ opacity: 0 }}>
                        <span className="hiw-rl-year">{r.year}</span>
                        <div className="hiw-rl-main">
                          <span className="hiw-rl-route">{r.route}</span>
                          <span className="hiw-rl-when">{r.when}</span>
                        </div>
                        <span className="hiw-rl-km">{r.km}</span>
                      </div>
                    ))}
                  </div>
                )
              }
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Verify**

```bash
npm run dev
```

Scroll to HowItWorks. Step 01 slides from left, Step 02 from below, Step 03 from right — staggered 120ms apart. A vertical line draws downward on the left edge of the steps. Ride log rows appear one-by-one like a terminal printing.

- [ ] **Step 4: Commit**

```bash
git add src/components/HowItWorks.jsx src/index.css
git commit -m "feat: HowItWorks step entrance + ride log print + connector line draw"
```

---

## Task 11: Marquee — CSS 3D tilt + speed ramp

**Files:**
- Modify: `src/components/Marquee.jsx`
- Modify: `src/index.css`

- [ ] **Step 1: Update marquee CSS in index.css**

Find `.marquee-wrap` in `index.css` and replace or add these rules:

```css
.marquee-wrap {
  perspective: 800px;
  overflow: hidden;
}
.marquee-track {
  transform: rotateX(-4deg);
  transform-origin: center top;
}
.marquee-wrap.is-entered {
  /* track slides up on enter */
}
.marquee-wrap.is-fast .marquee-track {
  animation-duration: 14s !important;
}
/* Separator dot glow pulses */
.marquee-sep:nth-child(4n+1) { animation: glow 3.0s ease-in-out infinite; }
.marquee-sep:nth-child(4n+2) { animation: glow 3.0s ease-in-out 0.75s infinite; }
.marquee-sep:nth-child(4n+3) { animation: glow 3.0s ease-in-out 1.50s infinite; }
.marquee-sep:nth-child(4n+4) { animation: glow 3.0s ease-in-out 2.25s infinite; }
```

- [ ] **Step 2: Rewrite Marquee.jsx**

```jsx
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const WORDS = ['Claim', '·', 'Track', '·', 'Own It', '·', 'Every Road', '·', 'Claim', '·', 'Track', '·', 'Own It', '·', 'Every Road', '·']

export default function Marquee() {
  const wrapRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return

    // Section slides up on enter
    gsap.fromTo(wrap,
      { opacity: 0, y: 20 },
      {
        opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
        scrollTrigger: { trigger: wrap, start: 'top 85%', once: true },
      }
    )

    // Speed ramp: add class on enter → CSS handles animation-duration change
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        wrap.classList.add('is-fast')
        obs.disconnect()
      }
    }, { threshold: 0.1 })
    obs.observe(wrap)

    return () => obs.disconnect()
  }, [])

  return (
    <div ref={wrapRef} className="marquee-wrap" aria-hidden="true" style={{ opacity: 0 }}>
      <div className="marquee-track">
        {[...WORDS, ...WORDS].map((w, i) => (
          <span
            key={i}
            className={`marquee-item${w === '·' ? ' marquee-sep' : i % 8 < 2 ? ' marquee-hi' : ''}`}
          >
            {w}
          </span>
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 3: Verify**

```bash
npm run dev
```

Scroll to the Marquee. The track should have a slight backward tilt (top of text slightly further away than bottom — billboard perspective). The gold separator dots should pulse with staggered timing. Section slides up on entry.

- [ ] **Step 4: Commit**

```bash
git add src/components/Marquee.jsx src/index.css
git commit -m "feat: Marquee CSS 3D stage tilt + speed ramp + separator glow"
```

---

## Task 12: WaitlistSection — radial glow + word stagger + form entrance

**Files:**
- Modify: `src/components/WaitlistSection.jsx`
- Modify: `src/index.css`

- [ ] **Step 1: Add glow and focus-border CSS to index.css**

Find `.wl2-wrap` in `index.css` and add:

```css
.wl2-glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 50%, rgba(212,200,74,0.08) 0%, transparent 55%);
  opacity: 0;
  pointer-events: none;
  border-radius: inherit;
}

.wl2-form--on .wl2-field {
  border-color: rgba(212,200,74,0.5);
  box-shadow: 0 0 0 1px rgba(212,200,74,0.2);
  transition: border-color 0.4s ease, box-shadow 0.4s ease;
}

/* Success scale-in */
.wl2-claimed {
  transform: scale(0.85);
  opacity: 0;
}
.wl2-claimed.is-visible {
  transform: scale(1);
  opacity: 1;
  transition: transform 0.6s cubic-bezier(0.16,1,0.3,1), opacity 0.4s ease;
}
```

- [ ] **Step 2: Update WaitlistSection.jsx — add refs and GSAP**

Add at the top of the file, after the existing imports:

```jsx
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
```

Add a `sectionRef` and `glowRef` in the component body (after the existing `useState` calls):

```jsx
const sectionRef = useRef(null)
const glowRef    = useRef(null)
```

Add a `useEffect` after the existing state declarations:

```jsx
useEffect(() => {
  if (!sectionRef.current) return
  const ctx = gsap.context(() => {
    // Glow expands on enter
    gsap.fromTo(glowRef.current,
      { opacity: 0 },
      {
        opacity: 1, duration: 1, ease: 'power2.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', once: true },
      }
    )

    // Headline word stagger
    gsap.fromTo('.wl2-word',
      { opacity: 0, y: 20 },
      {
        opacity: 1, y: 0, stagger: 0.04, duration: 0.5, ease: 'power2.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', once: true },
      }
    )

    // Perk items stagger
    gsap.fromTo('.wl2-perk',
      { opacity: 0, x: -15 },
      {
        opacity: 1, x: 0, stagger: 0.06, duration: 0.5, ease: 'power2.out',
        delay: 0.3,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', once: true },
      }
    )

    // Form slides up after headline
    gsap.fromTo('.wl2-right',
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
        delay: 0.5,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', once: true },
      }
    )
  }, sectionRef)

  return () => ctx.revert()
}, [])
```

Wrap the section tag with `ref={sectionRef}` and add `ref={glowRef}` div as first child inside `.wl2-inner`, and wrap headline words in `<span className="wl2-word">` spans:

In the JSX, update the section opening tag:
```jsx
<section className="wl2-wrap" id="waitlist" ref={sectionRef}>
```

Add the glow div as the first child of `.wl2-wrap` (before `.wl2-inner`):
```jsx
<div ref={glowRef} className="wl2-glow" aria-hidden="true" />
```

Update `.wl2-h` to use word spans:
```jsx
<h2 className="wl2-h">
  {'Start'.split('').length > 0 && (
    <>
      {['Start', 'uncovering', 'your'].map(w => (
        <span key={w} className="wl2-word" style={{ display: 'inline-block', marginRight: '0.2em', opacity: 0 }}>{w}</span>
      ))}
      <br />
      <span className="wl2-acc wl2-word" style={{ display: 'inline-block', opacity: 0 }}>world.</span>
    </>
  )}
</h2>
```

For the success state, add `is-visible` class on mount:
```jsx
// Inside the success return block, add useEffect:
useEffect(() => {
  const el = document.querySelector('.wl2-claimed')
  if (el) requestAnimationFrame(() => el.classList.add('is-visible'))
}, [])
```

- [ ] **Step 3: Verify**

```bash
npm run dev
```

Scroll to WaitlistSection. A subtle radial gold glow expands from center. Headline words stagger in, perk items slide from left, form slides up last. Submit an email — success state scales in smoothly.

- [ ] **Step 4: Commit**

```bash
git add src/components/WaitlistSection.jsx src/index.css
git commit -m "feat: WaitlistSection radial glow + word stagger + form entrance"
```

---

## Task 13: Mobile & reduced-motion safety pass

**Files:**
- Modify: `src/index.css`

- [ ] **Step 1: Add mobile and reduced-motion overrides to index.css**

At the bottom of `src/index.css`, add:

```css
/* ===== MOBILE MOTION SAFETY ===== */
@media (max-width: 768px) {
  html {
    perspective: none !important;
  }
  .hero-phone-wrap,
  .ds-chip,
  .hero-topo,
  .bf-n {
    transform: none !important;
  }
  /* Disable inner parallax on images */
  .bf-img {
    transform: none !important;
  }
  /* Marquee tilt off */
  .marquee-track {
    transform: none !important;
  }
  /* Ticker tilt off */
  .hero-ticker-3d .hero-ticker {
    transform: none !important;
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    perspective: none !important;
  }
  *,
  *::before,
  *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
  }
  .cine-grain,
  .hero-topo,
  .ds-chip,
  .rts-word,
  .wl2-word,
  .cine-stmt-word,
  .stat-item,
  .bf-row,
  .hiw-row {
    opacity: 1 !important;
    transform: none !important;
  }
}
```

- [ ] **Step 2: Verify on mobile viewport**

In Chrome DevTools, toggle device toolbar to iPhone 14 Pro (390×844). Scroll through the full page:
- No CSS 3D perspective distortion
- Sections still appear (opacity should be 1 due to no perspective)
- Videos still play
- No JavaScript errors in console

- [ ] **Step 3: Verify reduced-motion**

In Chrome DevTools → Rendering panel → "Emulate CSS media feature prefers-reduced-motion: reduce". Scroll page — all elements should be immediately visible with no animations.

- [ ] **Step 4: Commit**

```bash
git add src/index.css
git commit -m "feat: mobile and prefers-reduced-motion safety overrides"
```

---

## Task 14: Cleanup — delete unused files + update .gitignore

**Files:**
- Delete: `src/lib/useParallax.js`
- Delete: `src/components/Hero.jsx`
- Modify: `.gitignore`

- [ ] **Step 1: Confirm useParallax has no remaining imports**

```bash
grep -r "useParallax" src/
```

Expected: no output (all usages removed in earlier tasks). If any appear, remove those imports and the `const [outerRef, innerRef] = useParallax(...)` calls in those files before deleting.

- [ ] **Step 2: Confirm Hero.jsx has no remaining imports**

```bash
grep -r "from.*Hero'" src/
grep -r "from.*Hero\"" src/
```

Expected: no output.

- [ ] **Step 3: Delete the files**

```bash
rm src/lib/useParallax.js
rm src/components/Hero.jsx
```

- [ ] **Step 4: Add .superpowers to .gitignore**

Open `.gitignore` and add at the end:

```
# Superpowers brainstorm mockups
.superpowers/
```

- [ ] **Step 5: Verify dev server still starts cleanly**

```bash
npm run dev
```

Expected: no import errors, no console errors, full page renders.

- [ ] **Step 6: Run a production build to verify no dead imports**

```bash
npm run build
```

Expected: build completes with no errors. Warnings about bundle size are acceptable.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "chore: delete unused Hero.jsx and useParallax.js, update .gitignore"
```

---

## Self-Review Notes

**Spec coverage check:**

| Spec requirement | Task that covers it |
|-----------------|---------------------|
| GSAP ScrollTrigger backbone | Task 1 |
| `html { perspective: 1400px }` | Task 3 |
| `--mx` / `--my` mouse tracking | Task 2 |
| Section "world opening" transitions | Task 3 |
| ScrollVideoHero full rewrite | Task 4 |
| ActivityTicker moved + 3D flip | Task 4 |
| PhoneMockup added to ScrollVideoHero | Task 4 |
| Map polygon fill-opacity animation | Task 4 |
| Beat stats Z-depth approach | Task 4 |
| Beat 3 word-split stagger | Task 4 |
| EditorialBreak kenburns | Task 5 |
| EditorialBreak line stagger | Task 5 |
| EditorialBreak rule draw | Task 5 |
| StatsStrip entrance stagger | Task 6 |
| Gold GPS trace line | Task 6 |
| DiarySection ScrollTrigger pin | Task 7 |
| DiarySection Z-depth chips | Task 7 |
| DiarySection phone rotateY entrance | Task 7 |
| DiarySection glow expand | Task 7 |
| RoadTypoSection word-split | Task 8 |
| RoadTypoSection gold reveal on enter | Task 8 |
| RoadTypoSection kenburns | Task 8 |
| FeatureBento alternating entrance | Task 9 |
| Ghost number parallax | Task 9 |
| Image inner parallax | Task 9 |
| Image hover 3D tilt | Task 9 |
| HowItWorks step entrance | Task 10 |
| HowItWorks ride log print | Task 10 |
| HowItWorks connector line | Task 10 |
| Marquee CSS 3D tilt | Task 11 |
| Marquee speed ramp | Task 11 |
| WaitlistSection glow | Task 12 |
| WaitlistSection word stagger | Task 12 |
| WaitlistSection form entrance | Task 12 |
| WaitlistSection success scale-in | Task 12 |
| Mobile safety pass | Task 13 |
| `prefers-reduced-motion` safety | Task 13 |
| Delete `useParallax.js` | Task 14 |
| Delete `Hero.jsx` | Task 14 |

**All spec requirements covered.**

**Note on `RoadsRiddenSection`:** The spec says "if re-added to LandingPage". It is not currently in `LandingPage.jsx` and this plan does not add it — that is a separate scope decision outside this motion system work.
