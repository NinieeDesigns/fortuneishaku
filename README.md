# fortuneishaku.com

Personal portfolio of **Fortune Yusuf Ishaku** — combining editorial scroll choreography (`Lenis` + `GSAP ScrollTrigger`) with a real-time 2D physics falling manifesto (`Matter.js` + `<canvas>`).

## Stack & Motion Architecture

- **Next.js (App Router, static export to `out/`)**
- **Lenis + GSAP ScrollTrigger** (`src/components/SmoothScroll.tsx`) — inertial smooth scrolling synced to `gsap.ticker`.
- **Falling Physics Manifesto** (`src/components/FallingManifesto.tsx`) — pinned `240svh` `<canvas>` powered by `matter-js`: letters stay crisp on entry, drop and collide into a physical pile past scroll threshold, and smoothly tween back to baseline on scroll up.
- **Editorial Sections:**
  1. `HeroSection` — split-character wordmark (`Sofia Sans Condensed` + italic `Newsreader`), italic-safe line masks, Uyo WAT clock, and single-DOM `text-shadow` slot-roll links.
  2. `FallingManifesto` — Matter.js gravity & collision canvas.
  3. `AboutSection` — scrubbed word blur-to-sharp reveal + Fortune’s About statement.
  4. `FeaturedShowcase` — pinned 2.5D multi-plane expansion for Applift Labs.
  5. `ProjectsSection` — scroll odometer (`24–27`), asymmetric 2-column grid, vertical media parallax, and inline brief drawers.
  6. `ExperienceSection` — cool archival paper contrast band (`#F2F5FA`) with `mix-blend-mode: difference` header adaptation and hover preview panel.
  7. `ContactFooter` — direct contact, monumental wordmark, and smooth scroll back to top.

## Swapping Content

Edit **`src/content/portfolio.ts`** to swap placeholder projects, update social URLs, add new experience rows, or revise the falling manifesto lines.

## Local Development

```powershell
npm.cmd install
npm.cmd run dev
npm.cmd run typecheck
npm.cmd run build
```
