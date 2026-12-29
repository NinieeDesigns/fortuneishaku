# fortuneishaku.com

Personal site, essays, and active ventures of **Fortune Yusuf Ishaku** (`fortuneishaku.com`), built with Next.js static export, self-hosted editorial typography (`Newsreader` and `IBM Plex Sans`), and custom interactive reading components.

## Design direction

- **One-line definition of quality:** Reads like an independent founder’s live notebook and moves like a precision instrument built in Uyo.
- **Signature interaction:** `BlurHighlightStatement` — editorial ink-bracketed phrases (`⌜` `⌝`) inspired by ReactBits’ Blur Highlight concept. Hovering, focusing, or tapping any highlighted phrase gently blurs surrounding text and reveals a live marginalia note with context and links.
- **Built-in craft:** Subtle desktop ink cursor (`data-cursor`), keyboard-first Quick Jump menu (`/` or `Ctrl+K` / `⌘K`), interactive venture ledger, long-form reading progress bar, optional Focus Lens mode on essays, live Uyo (WAT) clock, and static `/rss.xml` feed.
- **Zero interruptions:** No trackers, no cookie banners, no popups, no newsletter gates, no gradients.

## Local development

```bash
npm install
npm run dev
```

On Windows PowerShell where script execution is restricted, use `npm.cmd` and `npx.cmd`:

```powershell
npm.cmd install
npm.cmd run dev
```

Production build (outputs static site to `out/`):

```bash
npm run typecheck
npm run build
```

## Updating content without touching layout code

Everything Fortune owns and updates lives inside `src/content/`:

| File | What it controls |
|---|---|
| `src/content/site.ts` | Name, domain, location, coordinates, navigation, and social links (update placeholder handles here). |
| `src/content/essays.ts` | Essays, topics, dates, reading times, pull quotes, and interactive `BlurHighlight` marginalia blocks. Adding an essay automatically updates `/writing`, Quick Jump (`/`), and `/rss.xml`. |
| `src/content/ventures.ts` | Active ventures (`Applift Labs`, `Pouch`, `Power Renting`, `Modools`) and the quiet `Motion Capital` footnote. |
| `src/content/profile.ts` | First-person `/about` statement plus the Community and recognition table (with room to grow). |
| `src/content/now.ts` | Current snapshot for `/now` (following the `nownownow.com` convention). |

### Adding a new essay

1. Open `src/content/essays.ts`.
2. Add a new object at the top of the `essays` array with a unique `slug`, `title`, ISO `date` (`YYYY-MM-DD`), `displayDate`, `topic`, `readingTime`, `summary`, and `blocks`.
3. Run `npm run build` — the page `/writing/<slug>` and the updated `/rss.xml` feed are generated automatically.

## Collaboration workflow

1. Pull the latest changes before editing:
   ```bash
   git pull origin main
   ```
2. Make edits in `src/content/` (or create a feature branch for design/layout work).
3. Verify locally:
   ```bash
   npm run typecheck
   npm run build
   ```
4. Commit and push:
   ```bash
   git add .
   git commit -m "Add essay: ..."
   git push origin main
   ```

## Deployment

Because `next.config.ts` uses `output: 'export'`, the site deploys cleanly as a static site to Vercel, Netlify, Cloudflare Pages, or GitHub Pages using `npm run build` and output directory `out`.
