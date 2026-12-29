# fortuneishaku.com

Personal site, essays, and active ventures of **Fortune Yusuf Ishaku** (`fortuneishaku.com`).

## V2 architecture — The Uyo Stage & Live Archive

- **Spatial Stage (`/`):** Full-viewport interactive stage with an architectural top tick ruler, left thesis block, right vertical monochrome plate ribbon (expanding on hover/click into an overlapping display showcase), live Uyo WAT clock, and a rolling vertical odometer. Keyboard: `Space` / `ArrowRight` / `ArrowLeft` / `Enter` / `Escape`.
- **Two-stage `BlurHighlight`:** Sharpens prose from `blur(8px)` + `0.30` opacity on entry, sweeps ink highlights left-to-right sequentially, and applies `hoverFocus` dimming to surrounding text and sibling marks. Syncs directly with the stage slits on Home.
- **Bespoke `PlateArt` SVGs:** Eight flat monochrome + ink-blue geometric/halftone editorial plates (`uyo`, `applift`, `writing`, `pouch`, `power`, `modools`, `community`, `motion`) shared between the Home stage, `/projects`, and `/about`.
- **Dual Cool Tone (`Ink` / `Paper`):** Switch between Obsidian Ink dark mode and Cool Archival Paper light mode (persisted in `localStorage` with zero flash). Both meet WCAG 2.2 AA.
- **Opt-in Web Audio sound:** Subtle tactile micro-clicks synthesized via `AudioContext` (off by default, persisted in `localStorage`, disabled under `prefers-reduced-motion`).
- **Archive Map (`Index`) & Quick Jump (`/` or `Ctrl+K`):** Full-site map with session exploration tracking (`Explored X / 11`).

## Updating content (`src/content/`)

| File | Controls |
|---|---|
| `src/content/stage.ts` | Home stage plates, tick ruler, and odometer entries. |
| `src/content/essays.ts` | Essays, topics, quotes, `BlurHighlight` blocks, and `/rss.xml`. |
| `src/content/ventures.ts` | Active builds (`Applift Labs`, `Pouch`, `Power Renting`, `Modools`, `Motion Capital`). |
| `src/content/profile.ts` | `/about` statement and Community & recognition ledger. |
| `src/content/now.ts` | `/now` snapshot. |
| `src/content/site.ts` | Metadata, nav, and social links. |

## Scripts

```powershell
npm.cmd install
npm.cmd run dev
npm.cmd run typecheck
npm.cmd run build
```

Static export writes to `out/`.
