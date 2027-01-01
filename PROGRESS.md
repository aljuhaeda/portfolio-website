# portfolio-website — Progress

## Status
Deployed, production. Live at [aljuhaeda.com](https://aljuhaeda.com)
(custom domain added 2026-08-15; `portfolioaljuhaeda.vercel.app` still
resolves as the underlying Vercel deployment URL).

**Current design since 2027-01-01: the rain street** (plain JavaScript in `public/site/`,
one static HTML page per address). Entries below dated before that describe earlier designs.

## Done
- **Two apps added to /work (2027-01-01).** OSIS e-vote and cileupTrip, below the street's eight projects, with a picture
  and a link to their public code. They have no building on the street: there is no claim to check on them.
- **CV PDFs match the site's figures (2027-01-01).** BreastInsight version 2 (85% malignant recall,
  77% accuracy, 5-fold cross-validation) and IndoBERT 88 to 90% over two runs, both languages.
- **Rain street replaces the "Recompiled" design (2027-01-01).** Zul picked it out of four first
  screens. The signs show what was claimed, the puddles what was found; visitors can repaint the
  signs, take a guided walk (1x, 1.5x, 2x), widen the BankruptWatch umbrella, and end at a warung
  with contact buttons and a bill of all eight claims.
  - Real addresses (`/work/bankruptwatch`), old ones redirect, unknown ones are a 404.
  - Each address has its own title, link preview and plain text for search engines, old browsers
    and visitors without scripts. The weather goes through `/weather`, cached for 15 minutes.
  - No React in the browser; gray-matter, lenis, next-mdx-remote and sharp removed.
  - Figures follow each project's repo, with proof links pinned to a commit. New since the old
    site: BreastInsight version 2 (77%).
  - Close-out: an Opus reviewer found four wrong or loose claims (Sport 84.3 was 85.2; the cause of
    BreastInsight's 87%; "live model" 13%; "had it reviewed"), a 404 that drew real pages, and a
    lost scroll position. All fixed. Own tests found the Contact menu dead on project pages.
- Full content rebuild from the Once UI "Magic Portfolio" template: real
  bio, socials, education, skills sourced from the user's own GitHub
  profile README (not invented).
- Fabricated "Work Experience" section removed rather than faked.
- 7 real project case studies (MDX) with real screenshots, replacing the
  3 template placeholders.
- De-branding: real favicon, real OG share image (was a screenshot of the
  template's fake persona page — this shipped on every social preview),
  package renamed, emerald/gold color identity, orphaned template assets
  deleted.
- Structural fixes: homepage no longer double-renders the full project
  list, featured-project badge set correctly, hero block centered,
  location display decoupled from the header's live-clock timezone value.
- Dead code removed: `/api/authenticate` and `/api/check-auth` routes
  (leftover from template's unused password protection).
- Lint fixed: missing `eslint-config-next` dependency added, 4 real
  `react/no-unescaped-entities` errors fixed.
- 5 real deploy-time bugs found and fixed (not caught by local build):
  1. Untracked empty blog-posts directory crashed the production build.
  2. Edge Function size limit on Vercel free tier (OG image route).
  3. Missing `width`/`height` on OG image crashed Satori rendering.
  4. High-severity CVE in `next-mdx-remote@5.0.0` (CVSS 8.8) — upgraded
     to 6.0.0.
  5. Vercel's own automated CVE-fix PR (Next.js bump to 15.3.8) merged
     in properly rather than overwritten.
- Verified live on the real production domain: homepage, About page,
  `/og` endpoint, timezone-dependent clock.
- 0 open GitHub issues as of 2026-07-23.
- Replaced the MusliMalang and salatwebapp case studies with one for
  MuslimAll (2026-07-23), after both underlying repos were archived in
  its favor. `images: []` used honestly rather than reusing a mismatched
  screenshot from either predecessor (their designs differ from
  MuslimAll's). Down to 6 case studies at that point.
- Added the missing BreastInsight case study (2026-07-29) — a real,
  finished ML repo that had zero mention in the portfolio despite every
  other active repo having a write-up. Back up to 7 case studies.
- Fixed stale numbers on the KlasifikasiSentimenTwitter case study
  (2026-07-31): the summary/overview cited an old "32%/14% recall,
  JISMAN Journal (Nov 2024)" framing that no longer matched the repo's
  own corrected numbers and citation — updated to 18%/83% (vs. 14%/84%)
  and the JISMAN Vol. 1 No. 2, Dec 2024 citation, per that repo's own
  `PROGRESS.md`. A reminder that case-study MDX can drift stale when its
  source repo's own numbers get corrected later.
- Brand-consistency pass (2026-11-17). Supersedes the 2026-07-31 and
  2026-08-30 entries on the hate-speech numbers and the citation.
  - Citation is now "Vol. 1, No. 2, pp. 31–38, December 2024", per the
    journal's article page (jismandiri.com/index.php/jisman/article/view/48,
    published 2024-12-31), which matches Garuda. The PDF's running header
    ("Vol. 1, Issue. 1, Pag. 34-38, July 2024") is the outlier.
  - KlasifikasiSentimenTwitter card and case study: the "84 → 83%
    deliberate trade" framing is gone. Now: leak-free re-fit, accuracy
    never beats the always-hate baseline, hate recall 0.9492 /
    precision 0.8500, non-hate recall 0.1316 (all from `ERRATA.md`).
  - Hero headline "I check the number before the demo." (EN + ID), same
    line in the OG image title; section label "Audited" / "Diaudit"
    (anchor `#reworks` unchanged); hero button "Read the audits"; CTA
    "Open to data & ML roles". The loader text still says "reworks".
  - Next 16.4.4 → 16.4.6 (GHSA-mfr8-8qww-v76h). `npm audit` still lists
    7 moderate, all in the eslint toolchain (dev only).
  - Close-out: Opus reviewer (no blockers; caught the stale OG title and
    an unqualified baseline claim, both fixed), secrets scan clear,
    `eslint` 0, `next build` 16/16, `node --test` 3/3. Not checked: the
    new headline's line breaks in a real browser or on a phone.

## In progress
- 2027-01-01 (live, headers seen on the real URL): security headers in `next.config.ts` (X-Frame-Options DENY, nosniff, Referrer-Policy `same-origin`), seen with `curl -I` on a local production build.
- Nothing currently active.

## Done (continued)
- **Full from-scratch rebuild — "Recompiled" — shipped 2026-08-30.**
  Merged `rework` → `main` (`b368d8a`, `--no-ff`), pushed, Vercel
  auto-deployed. Drops the Once UI template (129 components) entirely.
  - Stack: Next 16 / React 19 / Turbopack / `next-mdx-remote`. `npm audit`
    now **0 vulnerabilities** (the 3 CVEs bundled in Next 15's node_modules
    are gone in 16). Hand-built design system (`tokens.css` + CSS Modules),
    Instrument Serif + Newsreader + JetBrains Mono via `next/font`.
  - Direction: editorial/typographic, warm paper + proof-red, rising hero,
    `0 → 57` odometer (BankruptWatch recall), reworks/also-shipped buckets,
    click-to-expand project rows, first-visit loader sweep, left timeline
    rail, hire band, custom cursor (fine-pointer only). Two comps live as
    artifacts; "Recompiled" (the dark/max cut, then lightened + centered)
    was chosen. Design spec + implementation plan under
    `docs/superpowers/specs/2026-08-30-portfolio-recompiled-*`.
  - i18n: EN default (deviation from CLAUDE.md's ID-default standing rule,
    decided for hiring reach), ID toggle. Cookie-driven so SSR is correct —
    consequence: every page renders dynamically (ƒ), no static/CDN HTML.
    Acceptable for a site this small; `generateStaticParams` on
    `/work/[slug]` kept for slug validation.
  - Corrected numbers on every project sourced from that repo's own
    PROGRESS.md / README git history, verified 2026-08-30. BankruptWatch's
    "92% accuracy" claim confirmed real (README @ `bb3a2c6`); honest figure
    is 56.8% recall / 40.3% precision. Paper citation: only error on the old
    site was the abbreviation (JISMAN → **JISMEDIA**); vol/issue/date were
    right per Garuda. PDF masthead disagrees with Garuda on vol/issue —
    flagged for the owner to confirm with the journal.
  - `/og` rewritten: Node runtime, Instrument Serif **embedded properly**
    this time (was commented out → silent fallback), width/height set,
    `outputFileTracingIncludes` forces the TTF into the Vercel function
    bundle (verified in `route.js.nft.json`).
  - Real favicon moved to `public/favicon.ico` — Turbopack's build-time
    image decoder rejects the RGB-PNG ICO at `app/favicon.ico`.
  - `next build` + `eslint` + `node --test test/smoke.mjs` all green.
  - Close-out sequence run on the branch diff (2026-08-30):
    - `code-reviewer`: 1 major (per-request MDX re-parse → fixed with
      `React.cache`), minors noted; approve.
    - `security-review`: no findings — static content site, no auth/db/forms,
      only user input is `/og?title=` which renders to a raster image.
    - `simplify`: deduped `p.name` / `useReveal` hook, data-drove the project
      link labels (`linkKind`), trimmed the odometer.
    - `verification-before-completion`: fresh run — `eslint` exit 0,
      `next build` exit 0 (16/16 pages), `node --test` 3/3, `npm audit` 0.
  - 2026-08-30 (post-ship): README rewritten for the Next 16 stack;
    JISMEDIA citation finalized to Garuda's format (owner confirmed the
    paper was published — the PDF's "Issue 1, July 2024" masthead is a
    template artefact). Added **Lenis** (`lenis@1.3.x`) inertial smooth
    scroll via `src/components/SmoothScroll.tsx` in the layout — no-ops
    under `prefers-reduced-motion` by default, `anchors: true` for hash
    links. Build/lint/test/audit still green.
  - **Owner-verified 2026-08-30:** checked on a real phone, no issues —
    covers the running motion (Lenis feel, loader, reveals, cursor, 60fps),
    the small viewport, and no header jank. README screenshot done via
    headless Chrome. **Nothing outstanding.**

## Doc-only / content update (2026-08-30)
README refreshed for the Recompiled stack (post owner-verification).
Then two case-study covers recaptured from the live redesigned sites —
`alfa-salam-kost` and `laundrygis` covers still showed the pre-redesign
pages (old serif hero with dead nav items; a bare Leaflet embed) —
1280x720 shots taken from the current live sites. Content-drift fix, no
site code changed.

## Verification log
- 2026-08-30 (post-ship sweep, via headless Chrome —
  `chrome --headless=new --force-prefers-reduced-motion --screenshot`,
  since the claude-in-chrome tool captures blank): `/`, `/about`, `/work`,
  `/work/bankruptwatch-*` all render correctly on desktop — About shows the
  full JISMEDIA citation + Garuda/PDF links, Work lists the 6 reworks,
  the project page renders the cover + `−/+` delta + MDX prose + links.
  **Found + fixed a mobile bug (<640px):** the hero's eyebrow / headline /
  caption clipped the viewport — the centered flex column wasn't
  constraining child width. Fixed with an `.inner` wrapper + rem-based
  max-widths + a `<=40rem` block (`0203351`). Verified clean at 480px
  (headless min viewport); owner then confirmed on a real phone — no issues.
- 2026-08-30: **Recompiled rebuild — live-verified on `aljuhaeda.com`
  after the Vercel deploy.** `/`, `/about`, `/work`,
  `/work/bankruptwatch-*` all 200. `/sitemap.xml` 200 with single-scheme
  URLs (no `https://https://`). `/robots.txt`, `/favicon.ico` (real ICO),
  `/paper/al-juhaeda-2024-jismedia.pdf` all 200. **`/og?title=…` returns
  `image/png` 200 in production** — the font-embed + `outputFileTracing`
  fix held (this route class shipped broken 3× before). `rc-lang=id`
  cookie switches the homepage to Indonesian live. `npm audit` 0.
  Not verified here (needs a real browser): the running motion, loader
  sweep, scroll reveals, custom cursor, mobile ~375px — owner's pass.
- 2026-07-23: re-verified live production site. Homepage renders
  correctly (live clock, correct featured project, no console errors).
  `/security-review` skill checked (diff-based, N/A — no code changes
  on this branch to review).
- 2026-07-23: after the case-study swap, served locally and confirmed:
  new project page renders correctly, `/work` list shows 6 projects with
  no dangling references to the removed two, and the "Featured project:
  KlasifikasiSentimenTwitter" badge (independently configured, not
  date-sorted) was unaffected. Re-verified live after the Vercel deploy
  completed — the new case study is confirmed live in production.

## Known issues / honest limitations
- Not tested on a real phone or in a genuinely old browser (both only imitated), and the rain
  sound was never checked by ear.
- On a laptop without a graphics card the first screen runs at about 20 frames a second.
- The CV PDFs in `public/cv/` are made by a script (`sync_cv.py`) from masters outside this repo, with the phone
  number removed. Never copy a master in directly: it has the number, and this repo is public.
- The browser checks (Playwright) are not in the repo; `npm test` only covers data, files and
  old addresses.

## Next up
- 2026-10-10, shipped (`704f7ca`, `main` == `origin/main`): (1) project cards show "free hosting: may take ~30 s to wake" (EN/ID) next to Streamlit demo links, `ProjectRow.tsx` + i18n; (2) `.github/workflows/wake-streamlit.yml` runs `.github/scripts/wake_streamlit.py` every 6 h and clicks "Yes, get this app back up!" on the 4 Streamlit demos (audit F4). As of 2026-11-03 `gh run list` shows 83 runs since 2026-10-10 (82 scheduled, 1 manual `workflow_dispatch`), all successful. GitHub pauses scheduled runs after 60 days with no repo activity.
- Candidate: a ninth building, an SQL analysis of real Bogor rain data (the street has no data-analysis project yet).

## Verification log (continued)
- 2026-07-28: added MuslimAll's missing case-study cover screenshot —
  served the app's own `flutter build web` locally, screenshotted its
  Home hub in a real browser, cropped/resized to match the other case
  studies' 1280x720 convention, saved to
  `public/images/projects/muslimall/cover-01.jpg`. Also corrected several
  claims in `muslimall-prayer-companion.mdx` that had drifted out of
  date versus MuslimAll's own `PROGRESS.md`: the old "lantern at night"
  palette description (superseded by the warm-neutral redesign), "audio
  is a coming-soon stub" (real for Al-Fatihah since), the removed
  random-verse mode, and a hardcoded "14 tests" count. Re-verified
  locally: page renders 200, image request 200, no console errors.
- 2026-07-28 (fresh audit): fixed a live bug in `src/app/sitemap.ts` —
  `baseURL` (from `config.js`) already includes `https://`, but
  sitemap.ts prepended a second `https://`, so production's
  `sitemap.xml` was serving `https://https://portfolioaljuhaeda.vercel.app/...`
  URLs (every other file in the codebase uses `baseURL` bare). Fixed all
  3 occurrences; verified via `npm run build` + `next start` that
  `/sitemap.xml` now serves correctly-formed single-scheme URLs.
- 2026-07-29: added the BreastInsight case study MDX (see Done above).
- 2026-07-31: corrected the KlasifikasiSentimenTwitter case study's stale
  recall/accuracy numbers and journal citation date (see Done above),
  found while auditing case studies against their source repos'
  `PROGRESS.md` files.
- 2026-08-11: reviewed commits since last check (README screenshot only)
  — no site code changed, status unaffected.
- 2026-08-15: pointed aljuhaeda.com at the project (item 6 from
  `C:\dev\PROGRESS.md`). `vercel domains add` for the apex + `www`,
  A records `76.76.21.21` added in Cloudflare as DNS-only (not
  proxied — Vercel needs to see its real IP for cert
  issuance/verification), both verified via `vercel domains verify`.
  Updated `config.js`'s `baseURL` from `portfolioaljuhaeda.vercel.app`
  to `aljuhaeda.com`, committed, pushed, redeployed. Live-verified:
  both `aljuhaeda.com` and `www.aljuhaeda.com` resolve and serve the
  site, `sitemap.xml` uses the new domain with no `https://https://`
  double-prepend (the same class of bug fixed 2026-07-28), zero real
  console errors. GitHub repo homepage URL updated to match.
- 2026-08-19: two candidate homepage redesign directions (Linen, Clay)
  were built on a `rework` branch and presented via artifact — neither
  fit. Branch deleted, `main` unchanged, zero commits diverged. See
  `C:\dev\PROGRESS.md` item 9 for the full record.
- 2026-08-19: synced case studies with already-completed deploy work.
  BreastInsight, LaundryGIS, and MuslimAll case studies had never been
  updated after their live deployments landed — `link` frontmatter and
  the Links section on all three pointed at GitHub only, unlike
  BankruptWatch/IndoNewsClassifier/KlasifikasiSentimenTwitter which link
  straight to their live demo. Updated all three to the same pattern
  (`link` → live URL, `[Live demo]` added above `[Source on GitHub]`).
  Added a new 8th case study, `alfa-salam-kost-property-management.mdx`,
  for the alfa-salam-kost site + dashboard — a real deployed product
  that had zero presence in the portfolio. One combined case study for
  both apps (public site + staff dashboard), not two, since they're one
  product sharing a domain family and one Supabase backend.
- 2026-08-19: added a real cover screenshot for the alfa-salam-kost case
  study (`b79f9b9`) — doc-only, no site code changed.
- 2026-08-25: `npm audit` found `next@15.3.8` (direct dep) carrying a
  long list of high-severity CVEs — SSRF via middleware redirects,
  request smuggling in rewrites, cache poisoning, XSS via CSP nonces,
  several DoS vectors — plus `sharp@0.34.1` (libvips CVEs) and several
  transitive findings (picomatch, yaml, js-yaml, nanoid, immutable,
  mdast-util-to-hast). Ran `npm audit fix --force`, which bumped `next`
  to 15.5.23 (stayed on the non-breaking 15.x line) and `sharp` to
  0.35.3, resolving all of those. Verified: `npm run build` succeeds
  (20/20 pages), `npm run lint` has 0 errors. 3 high-severity findings
  remain — postcss/sharp versions bundled inside next's own
  `node_modules` (used internally by its image optimizer) — only
  fixable by the next 16 major bump, not attempted.
- 2026-10-10 (workspace audit): `next@16.3.3` was inside GHSA-vcvr-r3jv-pc5j
  (critical RCE in `next/og` ImageResponse, `>=16.2.0 <16.3.6`), and `/og` is
  public and feeds `?title=` straight into `ImageResponse`. Bumped to 16.3.8
  (`96e803a`), which also clears the image-optimizer SSRF (GHSA-cjq9-62q9-8jv4)
  and the cache-poisoning advisories. Verified: `npm run build` clean (16
  routes); under `next start`, `/og?title=…` returns a 200 PNG and `/` 200.
  **Not live until pushed** (deploy-linked); remaining `npm audit` highs are
  lint-only tooling (`eslint-config-next` chain) plus `sharp`.
- 2026-11-03: (1) `npm audit fix` took Next 16.3.8 -> 16.4.4 (lockfile only, `d1ca88d`; `npm audit --omit=dev` 0 vulnerabilities; was a critical advisory set incl. unauthenticated RCE). (2) KlasifikasiSentimenTwitter case study corrected: label meaning had been inverted (`Positif` = non-hate, `Negatif` = hate against Islam, paper section 2.1 Table 1) and the citation was wrong (now JISMEDIA 1(1), pp. 34-38, July 2024); numbers labelled as the original evaluation plus a note on the leak-free re-audit (`e76a59b`). (3) Work page and home list Shipped before The reworks; headings 'Shipped' / 'Dirilis' (`4447464`). (4) Positioning: `person.role`, hero eyebrow (EN/ID) and site description now say Data & ML instead of AI/ML; rail captions relabelled 'shipped · 2026' / 'reworked · 2026'; description no longer says 'eight machine-learning projects' (4 of 8 are ML) (`97ad42d`). All four pushed; verified live the same day: title 'Data & Machine Learning Engineer', `/work` order, `/`, `/work`, `/about`, `/og` 200, `wake-streamlit` 83+ scheduled runs green. Not done: formal close-out sequence (build, typecheck and live check only; no browser check of scroll-reveal/rail on a real foreground browser).
- 2026-11-06: live check of production (headless Chrome via Playwright, ad hoc script, not committed): `/`, `/work`, `/about` and all 8 case studies, EN + ID, desktop 1440 + mobile 390 = 44 loads, each scrolled through. All 200, `<html lang>` follows the toggle, 0 console errors, 0 failed requests, 0 broken images, no horizontal overflow on mobile, 12 internal links all live. 3 Nov content confirmed live: title 'Data & Machine Learning Engineer', eyebrow 'Data & ML Engineer', Shipped/Dirilis before The reworks/Rework on `/` and `/work`, Klasifikasi case study says Negatif = hate / Positif = non-hate. Odometer settles on 57% (2.6 s first-visit delay is by design). Not covered: motion smoothness and scroll-reveal timing on a real foreground browser or phone. Seen, not changed: in ID mode the project summaries and case-study bodies stay English (MDX is EN-only); on mobile (<52rem) the Work/About/Contact nav links are hidden with no menu. At 390px the only visible internal link on `/` is the logo, and `/work` adds only the 8 project rows, so on a phone `/about` and the `/work` index have no visible link (pre-existing since the 30 Aug rebuild).
- 2026-12-31, committed locally, **not live yet**: six portfolio fixes. Kost line now says room data is placeholder (was "real tenant & finance data"); phone headline 13vw, always larger than the 57% stat; CV download in the hire band (`public/cv/`, EN/ID, exported from Career `Zul_CV_*.docx` with only the phone removed); role "Data Analyst · Junior ML", SQL + Supabase in skills; Work/About/Contact visible on phones as a second header row; IndoNewsClassifier first in Audited. Verified on the production build in headless Chrome, EN + ID, 320 to 1440 px: no overflow, content clears the header; lint 0, build 16/16, tests 3/3, secrets scan clear, Opus review (header covering the hero on short phones: fixed). Not checked: a real phone.
  - Same day: CV masters and web PDFs reworded to "Data Analyst · Junior ML", Kost entry is "room-listing/ops" with no room count, Repo links to the public site repo. Next: a viewable CV section on the site (Zul's idea, look not chosen yet); release waits for Zul.
  - Follow-up: the IndoNewsClassifier case study has no IndoBERT or numbers, and its "least cleanup" text clashes with its own delta; the Kost case study's "no automated test suite" line is outdated.
