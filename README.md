# Lumière Aesthetics

> Refined. Radiant. You.

Ultra-premium aesthetics clinic website built with Next.js 14, Tailwind CSS, GSAP, and Lenis smooth scroll.

---

## Stack

- **Next.js 14** — App Router
- **Tailwind CSS** — Utility styling + custom brand tokens
- **GSAP + ScrollTrigger** — All scroll animations
- **Lenis** — Smooth scroll
- **@splinetool/react-spline** — 3D Spline scenes (hero orb + contact robot)
- **react-compare-slider** — Before/after image slider

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Build for production

```bash
npm run build
npm start
```

---

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Project
3. Select your repo → Deploy
4. Done — zero config needed

---

## Project Structure

```
lumiere-aesthetics/
├── app/
│   ├── globals.css        # Brand CSS, grain overlay, cursor, animations
│   ├── layout.tsx         # Root layout with fonts + metadata
│   └── page.tsx           # Main page — all sections composed here
├── components/
│   ├── CustomCursor.tsx   # Rose gold dot + ring cursor with lerp
│   ├── LenisProvider.tsx  # Smooth scroll + GSAP ticker integration
│   ├── PageLoader.tsx     # Black overlay → Lumière wordmark → reveal
│   ├── Navigation.tsx     # Fixed nav, glassmorphism on scroll, mobile menu
│   ├── HeroSection.tsx    # Hero with Spline orb + GSAP word reveal
│   ├── MarqueeStrip.tsx   # Infinite scrolling press mentions
│   ├── TreatmentsSection.tsx  # 6-card grid with scroll reveal
│   ├── BeforeAfterSection.tsx # Draggable before/after sliders
│   ├── EditorialQuote.tsx     # Full-width quote with word-by-word reveal
│   ├── AboutSection.tsx       # Split layout + stat counters
│   ├── ProcessSection.tsx     # 4-step process with connector line
│   ├── ReviewsSection.tsx     # Glassmorphism review cards
│   ├── ContactSection.tsx     # Spline robot + form + Google Maps
│   ├── BookingCTA.tsx         # Video background CTA
│   └── Footer.tsx             # 3-column footer with watermark
├── public/                # Static assets
├── tailwind.config.ts     # Brand colour tokens + font families
├── next.config.mjs        # Image domains config
└── package.json
```

---

## Brand Tokens

| Token | Value |
|---|---|
| `--off-white` | `#F5F0EB` |
| `--charcoal` | `#1C1C1E` |
| `--rose-gold` | `#C9956C` |
| `--rose-gold-light` | `#E8C5A0` |

---

## Notes

- Custom cursor hides the system cursor site-wide
- All GSAP ScrollTrigger animations use `toggleActions: "play none none reverse"`
- Spline embeds are loaded with `ssr: false` to avoid hydration issues
- Before/after sliders use `react-compare-slider` for reliability
- Google Maps embed is filtered to greyscale to match brand
- Unsplash images are served with `?auto=format` for optimised delivery
