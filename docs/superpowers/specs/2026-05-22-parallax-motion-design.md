# Mileo — Parallax & 3D Motion Design Spec
**Date:** 2026-05-22  
**Scope:** Full-page scroll motion system — all 9 sections  
**Approach:** CSS 3D Stage + GSAP ScrollTrigger (Approach A)

---

## 1. Design Principles

- **Scroll is travel, not reading.** Every downward movement should feel like the camera is pushing deeper into a world, not a page moving up.
- **Depth over decoration.** Z-axis separation between layers communicates that these objects exist in the same 3D space. Nothing floats arbitrarily.
- **Cinematic without gaming.** No particle explosions. No physics toys. Every motion has a purpose tied to the emotional beat of its section.
- **Performance first on mobile.** Desktop pushes hard. Mobile falls back gracefully via `prefers-reduced-motion` and explicit mobile breakpoints.

---

## 2. Global Motion System

### 2.1 CSS 3D Stage

```css
html {
  perspective: 1400px;
  perspective-origin: 50% 40%;
}

.section-3d {
  transform-style: preserve-3d;
}
```

One persistent 3D viewport for the entire page. All depth layers read from this single perspective — no per-section perspective hacks.

### 2.2 Depth Layer Hierarchy

| Z Value | Layer Name       | Contents                                      |
|---------|-----------------|-----------------------------------------------|
| Z +120  | CTA Plane        | Primary CTAs, form, critical text             |
| Z +60   | Foreground Objects | Phone mockup, memory chips, stat numbers    |
| Z +20   | Mid-foreground   | Secondary UI, subtext                         |
| Z 0     | World Plane      | Road paths, map grid, glow overlays           |
| Z −80   | Atmosphere       | Topo contours, grain, vignette                |
| Z −180  | Infinite Background | Video backgrounds, sky                     |

### 2.3 GSAP ScrollTrigger Setup

```js
// main.jsx / App.jsx — register once globally
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

// Optional: ScrollSmoother for Apple-style inertia
// Requires wrapping <main> in #smooth-wrapper > #smooth-content
```

- **scrub default:** `1.2` (slight inertia — scroll feels weighted, not mechanical)
- **anticipatePin:** `1` on all pinned sections
- Each section component registers its own ScrollTrigger in a `useEffect` returning cleanup

### 2.4 Mouse Tracking

Single `pointermove` listener on `document`, updating two CSS custom properties:

```js
// src/hooks/useMouseParallax.js
const xTo = gsap.quickTo('--mx', { duration: 0.6, ease: 'power2.out' })
const yTo = gsap.quickTo('--my', { duration: 0.6, ease: 'power2.out' })

document.addEventListener('pointermove', (e) => {
  xTo((e.clientX / window.innerWidth  - 0.5) * 24)  // ±12px range
  yTo((e.clientY / window.innerHeight - 0.5) * 16)  // ±8px range
})
```

Consumed by: hero topo overlay (`translate(var(--mx) var(--my))`), hero phone mockup (`rotateY calc(var(--mx) * 0.25deg)`).

### 2.5 Section Transition System ("world opening up")

Every section enters this way — feels like the camera pushing into the next scene:

```js
// Applied to each section's ScrollTrigger onEnter
gsap.fromTo(section, 
  { scale: 0.97, opacity: 0 },
  { scale: 1.0,  opacity: 1, duration: 0.8, ease: 'power2.out' }
)
```

Outgoing: the previous section subtly scales to `1.03` and fades — not a hard cut, a zoom-through.

### 2.6 Mobile Behaviour

```css
@media (prefers-reduced-motion: reduce) {
  /* All transforms removed. Fade-in only. */
}

@media (max-width: 768px) {
  html { perspective: none; }
  [data-parallax] { transform: none !important; }
  /* ScrollTrigger pins disabled — replaced with normal scroll */
  /* Mouse tracking disabled */
}
```

### 2.7 New Dependencies

```json
"gsap": "^3.12.x",
"@gsap/ScrollTrigger": "included in gsap"
```

~50kb gzipped total. Remove `src/lib/useParallax.js` (replaced by GSAP). All per-component `scroll` event listeners removed.

### 2.8 Shared Utilities

**`src/hooks/useScrollTrigger.js`** — wraps `ScrollTrigger.create()` with automatic cleanup on unmount.  
**`src/hooks/useMouseParallax.js`** — initialises the single global mouse tracker (called once in `App.jsx`).  
**`src/lib/motion.js`** — exports shared GSAP ease presets matching existing CSS tokens (`--spring`, `--emphasis`, `--film`).

---

## 3. Section Design

### 3.1 ScrollVideoHero *(migrate to GSAP, was custom scroll tracker)*

**Emotion:** "I am entering something. This is mine."  
**Scroll behaviour:** PIN 820vh (unchanged), GSAP scrub replaces manual RAF  
**Wow: 9/10 · Complexity: 8/10**

#### Depth layers

| Layer | Z | Effect |
|-------|---|--------|
| Video + gr2 poster | −180 | Grayscale→contrast push. Scale 1.0→1.10 over full pin. Parallax 0.06x. |
| Topo overlay | −80 | Mouse-tracked: `translate(mx×0.4, my×0.3)`. Breathes with pointer. |
| Film grain | −80 | Opacity 0.06→0.24 on scroll. |
| Corner labels | +20 | Fade 0→1 at progress 0.02, fade out at 0.72. |
| Beat stats (B1, B2) | +60 | Enter from Z−60→0 (depth approach) + X slide. Exit back to Z−60. |
| Beat 3 statement | +60 | Word-split stagger: each word Y+20→0, 30ms apart. |
| Beat 4 ROADCLAIM | +60 | Scale 0.88→5.2 (existing). Scale origin tracks cursor position. |
| Phone mockup | +60 | Mouse-tracked: `rotateY(mx×3deg) rotateX(my×−2deg)`. |
| Activity ticker | +40 | `perspective: 400px` wrapper. Ticker at `rotateX(−8deg)` — floating signage in 3D. Message transitions: `rotateX` flip (card-flip feel). |
| CTA button | +120 | Fades in at progress 0.92. |

#### GSAP implementation notes

- Replace `const targetRef = useRef(0)` + manual RAF with `ScrollTrigger.create({ scrub: 1.5, pin: true, end: "+=820vh" })`
- Video `currentTime` scrubbing: `gsap.to(video, { currentTime: video.duration, ease: 'none', scrollTrigger: { ... } })`
- Beat timelines: sub-timelines added to main scrubbed timeline at specific progress positions
- Mouse tracking: `useMouseParallax()` called in `ScrollVideoHero`, reads CSS vars

---

### 3.2 EditorialBreak *(enhance)*

**Emotion:** "Wait. This is my life they're talking about."  
**Scroll behaviour:** Normal scroll, no pin  
**Wow: 7/10 · Complexity: 4/10**

| Layer | Z | Effect |
|-------|---|--------|
| Car road video | −180 | Scale 1.12→1.0 kenburns as section scrolls into view. Parallax 0.15x (existing, migrated to GSAP). |
| Grain | −80 | Opacity 0.10 (unchanged). |
| Overlay gradient | −40 | **NEW:** shifts from `bottom→transparent` to side-vignette while section is in viewport. |
| Eyebrow | +60 | Fades in first, X−20→0. |
| Headline lines | +60 | **NEW:** line-by-line stagger Y+40→0, 80ms between lines. |
| Divider rule | +20 | **NEW:** `scaleX 0→1`, `transformOrigin: right`, draws right→left after headline. |
| Footnote | +20 | Fades last, 160ms after rule. |

---

### 3.3 StatsStrip *(enhance)*

**Emotion:** "The scale is real. This isn't a small thing."  
**Scroll behaviour:** Normal scroll, onEnter once  
**Wow: 6/10 · Complexity: 3/10**

- Each stat item: `fromTo(y: 30→0, opacity: 0→1)`, stagger 120ms
- Count-up animation starts on enter (existing logic, kept as-is)
- **NEW:** Gold GPS trace — a 1px `#D4C84A` horizontal rule spanning the section width. `scaleX 0→1`, `transformOrigin: left`, `duration: 1.2s`. A `box-shadow` glow moves with the leading edge via a `::after` pseudo-element. Feels like a road being claimed in real time.

---

### 3.4 DiarySection *(enhance — add ScrollTrigger pin)*

**Emotion:** "This is already happening. My journeys are being kept right now."  
**Scroll behaviour:** PIN 150vh  
**Wow: 8/10 · Complexity: 6/10**

#### Depth layers

| Layer | Z | Effect |
|-------|---|--------|
| Background glow | −80 | Radial gradient expands from 30%→60% radius during pin. Opacity 0→0.6. Feels like the map lighting up. |
| Phone frame | +60 | Enters Y+80→0, `rotateY(8deg→0)` over first 40% of pin. At rest: `phoneFloat` keyframe (existing). |
| Chip (chip-tl) | +20 | Enters from left (X−60→0), after phone settles, 0ms delay. |
| Chip (chip-tr) | +40 | Enters from right (X+60→0), 150ms after chip-tl. |
| Chip (chip-bl) | +60 | Enters from below (Y+40→0), 300ms after chip-tl. |
| Claims row | +20 | Stagger fade-in after all chips visible, 80ms apart. |

The three chips at Z+20, Z+40, Z+60 create genuine 3D depth — they're not decorations, they're different distances from the camera.

---

### 3.5 RoadTypoSection *(enhance)*

**Emotion:** "This is personal. This is the story of everywhere I've ever been."  
**Scroll behaviour:** Normal scroll  
**Wow: 7/10 · Complexity: 4/10**

| Layer | Z | Effect |
|-------|---|--------|
| Road typo video | −180 | Scale 1.12→1.0 kenburns (same language as EditorialBreak). Brightness 0.7→0.55 on scroll-through. Parallax 0.18x (existing, migrated). |
| Tag eyebrow | +20 | X−20→0, opacity 0→1 on enter. |
| Headline words | +60 | Word-split spans. "Your" "world." — Y+20→0, stagger 40ms/word. "Your" "story." — 80ms delay after first line settles. Gold colour (`#D4C84A`) applied on enter, not as initial CSS — appears to emerge. |

**Implementation note:** Word splitting is done manually in JSX (no SplitText dependency) — wrap each word in a `<span className="word">` with `display: inline-block; overflow: hidden`.

---

### 3.6 FeatureBento *(enhance)*

**Emotion:** "The product is real and complete. I can see exactly what I'm getting."  
**Scroll behaviour:** Normal scroll, per-row triggers  
**Wow: 7/10 · Complexity: 5/10**

| Element | Effect |
|---------|--------|
| Ghost row numbers (01/02/03) | Z−20, opacity 0.05, parallax 0.30x — slower than content, creates depth |
| Row 01 (Journeys) | Enters X−60→0. Image from X+60→0. Trigger: top 75% viewport |
| Row 02 (Exploration) | Enters X+60→0. Image from X−60→0 (swapped). Trigger: top 75% |
| Row 03 (Memories) | Enters X−60→0. ∞ symbol scale 0.7→1.0. Trigger: top 75% |
| Feature images | Inner parallax 0.85x (image lags frame = depth). On hover: `rotateX(±5deg) rotateY(±8deg)` tracked to cursor within `.bf-img-frame` via GSAP `quickTo` |

---

### 3.7 HowItWorks *(enhance — light/cream section)*

**Emotion:** "It's effortless. I can picture doing this on my next ride."  
**Scroll behaviour:** Normal scroll, onEnter once  
**Wow: 6/10 · Complexity: 4/10**

- Step 01 ("Ride."): enters X−80→0
- Step 02 ("Discover."): enters Y+30→0, 120ms after Step 01 settles
- Step 03 ("Relive."): enters X+80→0, 240ms after Step 01
- Each step number appears first (opacity 0.06→0.12) — ghost visible before content arrives over it
- Ride log lines: stagger 100ms each, Y+10→0, like a terminal printing records
- Pulse row ("waiting"): glow pulse starts after log lines complete
- **NEW:** Vertical connector line between steps — `::before` pseudo on `.hiw-steps`, `scaleY 0→1`, `transformOrigin: top`, draws downward as section enters

---

### 3.8 Marquee *(enhance)*

**Emotion:** "This is a movement. Other people are already doing this."  
**Scroll behaviour:** Normal, CSS-driven  
**Wow: 7/10 · Complexity: 2/10**

```css
.marquee-wrap {
  perspective: 800px;
}
.marquee-track {
  transform: rotateX(-4deg);
}
```

The `rotateX(-4deg)` tilt gives a "stage sign" feel — text recedes slightly at top, closer at bottom. Costs nothing.

- Section enters: track slides up Y+20→0, opacity 0→1
- Speed ramp: JS adds `.is-fast` on IntersectionObserver enter, changing `animation-duration` from `22s` to `14s`
- Separator dots (·): CSS `@keyframes glow` with `nth-child` offset for staggered gold pulse
- Pure CSS + one small IntersectionObserver — no GSAP needed here

---

### 3.9 WaitlistSection *(enhance)*

**Emotion:** "This is the door. I need to walk through it."  
**Scroll behaviour:** Normal scroll, onEnter once  
**Wow: 8/10 · Complexity: 5/10**

| Element | Effect |
|---------|--------|
| Background radial glow | **NEW:** Expands from center on enter. `radial-gradient` radius 20%→55%, opacity 0→0.7, `rgba(212,200,74,0.08)`. |
| Eyebrow | Fades in first. |
| Headline words | Word-split stagger, Y+20→0, 40ms/word |
| Perk items | Stagger 60ms each, X−15→0 (arrow `→` slides in with text) |
| Form area | Slides up Y+30→0, 200ms delay after last headline word |
| Input border | CSS clip-path border animation, draws clockwise on `:focus-within` |
| Submit button | Scale 0.97→1.0 entrance, gold glow pulse on hover |
| Success state | GSAP from `scale:0.85, opacity:0` → identity, + CSS `@keyframes` radial burst |

---

## 4. Ticker (ActivityTicker) — 3D Treatment

**Important:** `ActivityTicker` currently lives in `Hero.jsx`, but `LandingPage.jsx` uses `ScrollVideoHero` — the ticker is never rendered. As part of this work, move `ActivityTicker` (and the `TICKER_MESSAGES` array) from `Hero.jsx` into `ScrollVideoHero.jsx` and render it inside the `.cine-sticky` container.

Then apply the 3D treatment:

```jsx
// Inside ScrollVideoHero.jsx cine-sticky
<div className="hero-ticker-3d">
  <ActivityTicker />
</div>
```

```css
.hero-ticker-3d {
  perspective: 400px;
  perspective-origin: 50% 100%;
}
.hero-ticker {
  transform: rotateX(-8deg);
}
```

Message transitions change from `opacity + translateY` to a `rotateX` flip:
- Out: `rotateX(0deg) → rotateX(15deg)`, opacity 1→0
- In: `rotateX(-15deg) → rotateX(0deg)`, opacity 0→1

Feels like a physical departures board flipping its display.

`Hero.jsx` can be deleted after the ticker is moved, or kept as a legacy fallback — it is not used by `LandingPage.jsx`.

---

## 5. Map / Glowing Paths System

The SVG maps in `Hero.jsx` (PhoneMockup) and `RoadsRiddenSection.jsx` both use polygon fills and path strokes. Enhancements:

### Phone map (Hero.jsx)
- Claimed district polygons: on scroll progress 0.05, animate `fill-opacity` 0→0.5 with stagger (districts "light up" as video progresses)
- GPS dot: existing SVG animate tags kept — they work and are performant

### RoadsRiddenSection (if re-added to LandingPage)
- Existing `strokeDashoffset` draw animation kept and migrated to GSAP ScrollTrigger trigger
- **NEW:** Add SVG `filter` with `feGlow` on `.road-path` elements — 2px gold glow on the drawn lines
- Road draw sequence: paths stagger 200ms apart (currently simultaneous)

---

## 6. File Changes Overview

### New files
- `src/hooks/useScrollTrigger.js` — ScrollTrigger wrapper with cleanup
- `src/hooks/useMouseParallax.js` — global mouse tracker (init once in App.jsx)
- `src/lib/motion.js` — shared GSAP ease presets

### Modified files
- `src/main.jsx` — register GSAP plugins
- `src/App.jsx` — call `useMouseParallax()` once
- `src/pages/LandingPage.jsx` — remove `useScrollReveal`, add `html { perspective: 1400px }` via useEffect, section transition triggers
- `src/components/ScrollVideoHero.jsx` — full rewrite to GSAP ScrollTrigger
- `src/components/Hero.jsx` — **delete** after moving `ActivityTicker` + `TICKER_MESSAGES` to `ScrollVideoHero.jsx` (it is not referenced in `LandingPage.jsx`)
- `src/components/EditorialBreak.jsx` — GSAP entrance animations, remove useParallax
- `src/components/StatsStrip.jsx` — GSAP stagger, gold rule draw
- `src/components/DiarySection.jsx` — ScrollTrigger pin, Z-depth chips, remove useParallax
- `src/components/RoadTypoSection.jsx` — word-split headline, kenburns, remove useParallax
- `src/components/FeatureBento.jsx` — alternating row entrance, image hover tilt, ghost number parallax
- `src/components/HowItWorks.jsx` — step entrance, ride log print, connector line
- `src/components/Marquee.jsx` — CSS 3D tilt, speed ramp
- `src/components/WaitlistSection.jsx` — glow expand, word stagger, form entrance

### Deleted files
- `src/lib/useParallax.js` — replaced by GSAP ScrollTrigger

### package.json additions
```json
"gsap": "^3.12.5"
```

---

## 7. Implementation Order (recommended)

1. **Install GSAP, set up global register** (`main.jsx`) and `useScrollTrigger` hook
2. **Global stage:** `html { perspective }`, `useMouseParallax`, section transition system
3. **ScrollVideoHero** — highest impact, most complex, do first while system is fresh
4. **DiarySection** — second pin, validate pin behaviour before applying to other sections
5. **EditorialBreak + RoadTypoSection** — same pattern, quick wins
6. **StatsStrip** — gold rule draw is a single addition
7. **FeatureBento** — alternating rows + hover tilt
8. **HowItWorks** — step entrance + ride log print
9. **Marquee** — CSS only, 30 min max
10. **WaitlistSection** — final section, high-emotion, worth time on the glow
11. **Delete `useParallax.js`**, audit for stray scroll listeners

---

## 8. Performance Budget

| Effect | Cost | Notes |
|--------|------|-------|
| CSS 3D transforms | Near-zero | GPU composited, no layout |
| GSAP ScrollTrigger | ~2ms/frame | Uses RAF, passive listeners |
| Mouse tracking quickTo | ~0.5ms/frame | CSS var updates, no layout |
| Video scrubbing | ~1ms/frame | Single currentTime set per RAF |
| SVG path animation | ~1ms/frame | Compositor-friendly |
| **Total estimated** | **~5ms/frame** | Well under 16ms (60fps) budget |

No WebGL added. No canvas. No new image assets. Entire system is CSS transforms + GSAP, which composites entirely on the GPU.
