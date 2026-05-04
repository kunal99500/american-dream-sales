# American Dream — Interactive Sales Deck

> A world-class, fully interactive browser-based sales tool for **American Dream** (East Rutherford, NJ) — the most ambitious retail and entertainment destination ever built on American soil.

Built for the interview project brief: replace the fragmented, manual pitch process (YouTube + PDFs + verbal narration) with a single, cinematic, self-contained experience that drives leasing, sponsorship, and event bookings.

---

## 🚀 Quick Start

```bash
npm install
npm run dev
# → http://localhost:3000
```

**Production build:**
```bash
npm run build
npm start
```

**Deploy to Vercel (60 seconds):**
```bash
npm i -g vercel
vercel --prod
```

---

## 🎯 What This Is

This is **not a slide deck**. It is a purpose-built interactive sales tool designed to:

| Goal | How |
|---|---|
| Retail leasing | Tabbed leasing paths + dedicated Leasing Paths module |
| Sponsorship deals | Tier cards + Sponsorship deep-dive with audience data |
| Event bookings | Events section + Venue Deep-Dive with tech specs |
| Immediate emotional buy-in | WebGL particle hero + cinematic loader + split-text animation |
| Self-guided exploration | Non-linear drawer nav + persistent module dock |

**Primary audiences:** Prospective tenants · Brand sponsors · Event producers · Agency decision-makers

---

## 🏗 Architecture

```
app/
├── layout.tsx                  # Metadata, OG tags, Twitter cards, font preconnect
├── page.tsx                    # Root — composes all sections + lazy loads modules
├── not-found.tsx               # Custom 404 page
├── globals.css                 # Full design system: tokens, animations, cursor, grain
│
├── components/
│   ├── Navigation.tsx          # Fixed nav bar + non-linear slide-out drawer
│   ├── Cursor.tsx              # Custom lagging cursor (dot + ring, rAF loop)
│   ├── Loader.tsx              # Cinematic % loader before content reveal
│   ├── ModuleLauncher.tsx      # Persistent bottom dock → opens Phase 2 modules
│   ├── HeroSection.tsx         # WebGL particle field + YouTube video + split-text
│   ├── WhySection.tsx          # Data orb + spinning SVG rings + 3D tilt cards
│   ├── RetailSection.tsx       # Double marquee + tabbed leasing paths
│   ├── LuxurySection.tsx       # Editorial layout + luxury tenant grid
│   ├── DiningSection.tsx       # Hover-row concept list + F&B stats
│   ├── AttractionsSection.tsx  # 6 attraction cards with animated reveal
│   ├── EventsSection.tsx       # Scroll-triggered video bg + 4 event type cards
│   ├── SponsorshipSection.tsx  # Audience data grid + 3 tier cards
│   ├── ContactSection.tsx      # Lead capture form + 24hr response commitment
│   ├── Footer.tsx              # Minimal links + coordinates
│   ├── hooks.ts                # useInView + useAnimatedCounter
│   └── useBreakpoint.ts        # Responsive breakpoint hook
│
└── modules/                    # Phase 2 — Deep-dive sub-modules (modal overlays)
    ├── VenueModule.tsx         # Performing Arts Stage · Expo Center · Ice Rink
    ├── LeaseModule.tsx         # Leasing paths with availability table + process
    ├── ROIModule.tsx           # Interactive ROI calculator with live bar chart
    └── SponsorModule.tsx       # Audience analytics · Activation cases · Media reach
```

---

## ✨ Technical Highlights

### WebGL Particle System (HeroSection.tsx)
Raw WebGL (no library) — 1,800 gold particles with custom GLSL vertex + fragment shaders. Particles breathe via alpha oscillation, drift in Brownian motion, and **physically repel from the mouse cursor** in real time via distance-based displacement in the vertex shader.

### Cinematic Loader
Multi-step animated percentage counter (non-linear easing between breakpoints). Entire experience fades in only after loading sequence completes.

### Split-Text Animation
`AMERICAN` explodes character-by-character with 3D `rotateX` perspective flip. `DREAM` uses CSS pseudo-element glitch with cyan and gold ghost layers firing on randomized intervals.

### Data Orb (WhySection)
SVG rings rotating in opposite directions, radial glow with pulsing box-shadow animation, satellite stat nodes positioned at calculated angles, and animated counter hooks (count up from 0 on IntersectionObserver entry).

### 3D Tilt Cards
`mousemove` tracks cursor position within card bounds → maps to `perspective(600px) rotateX() rotateY()` → specular highlight moves with cursor. All GPU-accelerated.

### Scroll-Triggered Video
YouTube embed fades in as background when the Events section enters the viewport (IntersectionObserver). Desaturated and dimmed to serve as cinematic texture, not distraction.

### ROI Calculator
Live slider-driven projection model. Animated number transitions use `requestAnimationFrame` with cubic ease. Bar chart updates in real time with CSS `width` transitions.

---

## 🤖 AI Integration (15% Evaluation Criterion)

This project used AI tools throughout the build:

| Usage | Tool | Output |
|---|---|---|
| Content strategy | Claude | All property copy, stats framing, CTA language |
| Visual design direction | Claude | Design system tokens, color palette rationale |
| GLSL shader logic | Claude | Vertex shader mouse-repulsion physics |
| Data modeling | Claude | ROI calculator formulas, audience segment data |
| Component architecture | Claude | Module system design, hook abstractions |
| SEO & metadata | Claude | OG tags, Twitter cards, keyword strategy |

**For production deployment:** AI-generated visuals (Midjourney/DALL-E) would replace placeholder SVG floor plans and supplement the YouTube video embeds with property-specific renderings. The modular component architecture makes asset swapping a single-line change per component.

---

## 🎨 Design System

```css
/* Color Tokens */
--void:        #00000a    /* Base background */
--gold:        #d4a843    /* Primary accent */
--gold-bright: #f0c850    /* Gold highlight */
--gold-dim:    #7a5e20    /* Gold shadow */
--cream:       #f2ede4    /* Primary text */
--mist:        #a8a09a    /* Secondary text */
--electric:    #4af0ff    /* Accent (pop-up, teal) */

/* Typography */
Cormorant Garamond — Display headlines (luxury, editorial weight)
Syne              — Body + UI (modern, geometric)
Syne Mono         — Labels, stats, section numbers (precision)
```

---

## 📱 Responsive Behavior

| Breakpoint | Behavior |
|---|---|
| `< 480px` | Mobile — stacked layout, smaller CTA buttons |
| `< 768px` | Tablet portrait — single-column grids, hidden side elements |
| `< 1024px` | Tablet landscape — adapted two-column where possible |
| `≥ 1024px` | Desktop — full layout with all decorative elements |

`prefers-reduced-motion` respected — all animations disabled for accessibility.

---

## 📦 Phase 2 Modules (Built)

All accessible via the **bottom dock** (click "Explore Deep-Dive Modules"):

| Module | Contents |
|---|---|
| **Venue Deep-Dive** | Performance Stage + Expo Center + Ice Rink — tech specs, SVG floor plans, use cases, booking CTA |
| **Leasing Paths** | Flagship · Luxury · Pop-Up · F&B — full process flow, requirements, live availability table |
| **ROI Calculator** | Live slider model → projected revenue, rent cost, sales/sqft, break-even, bar chart |
| **Sponsorship Data** | Audience age/psychographic breakdown, 4 real activation case studies, 6-channel media reach |

---

## 🚢 Deployment

### Vercel (Recommended)
```bash
npm i -g vercel && vercel --prod
```

### Netlify
```bash
npm run build
npx netlify-cli deploy --dir=.next --prod
```

### GitHub → Auto-deploy
```bash
git init && git add . && git commit -m "feat: american dream sales deck v3"
git remote add origin https://github.com/YOUR/repo.git
git push -u origin main
# Connect repo at vercel.com/new — deploys on every push
```

---

## ⚡ Performance

- **Dynamic imports** with `ssr: false` for all client-heavy components (WebGL, cursor, modules)
- **IntersectionObserver** prevents off-screen animations from running
- **Passive scroll listeners** everywhere
- **Image formats**: AVIF → WebP → fallback (next.config.ts)
- **CSS optimization**: `experimental.optimizeCss: true`
- **Compression**: enabled in Next.js config
- **Cache headers**: immutable assets via `vercel.json`

---

## 📁 Key Files Reference

| File | Purpose |
|---|---|
| `vercel.json` | Cache headers, security headers, build config |
| `next.config.ts` | Image optimization, compression, CSS minification |
| `app/globals.css` | Complete design system — 37 animation rules |
| `app/modules/` | All Phase 2 deep-dive sub-modules |

---

*Built with Next.js 15 · Tailwind CSS · Framer Motion · WebGL · Cormorant Garamond + Syne*
