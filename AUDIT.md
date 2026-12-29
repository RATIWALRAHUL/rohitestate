# Production-Readiness Audit

Audited: 2026-12-29, branch `production-ready-audit`, against the live deploy
**https://rohitestate-five.vercel.app/** (confirmed current — matches latest `main` commit).
The custom domain **plotinnavimumbai.com** was NOT used for this audit: it is serving a
~10-day-stale cached response (separate DNS/Vercel-domain-alias problem, not a code issue —
see CRIT-2 below).

**Tooling limitation (be aware when reading screenshots):** the browser's `resize_page` tool
clamps window width to a ~501–1268px range regardless of the value requested. True 320/360/390px
and 1920px screenshots were not achievable; "mobile" shots below are ~501px wide and "desktop"
~1268px wide. CSS breakpoints below 501px were checked by reading the stylesheets directly
instead of pixel screenshots. This should be re-verified with a real device or a browser tool
without this clamp before sign-off.

Screenshots: `audit/screenshots/`. Lighthouse reports: `audit/*-lighthouse.{json,html}`.

---

## Top issues, highest severity first

### Critical

- **CRIT-1 — Hero LCP image is not actually prioritized.** `HeroSlider` renders all 3 slide
  images and shows the active one via CSS opacity; measured via performance trace (mobile,
  Slow 4G, 4x CPU), the LCP image's network request wasn't *sent* until **2,156 ms** into the
  load, and Lighthouse's own check confirms **`fetchpriority=high` is missing** from the LCP
  request despite `priority` presumably being intended on the active slide.
  File: `src/components/home/HeroSlider.tsx`. LCP measured at **2,977 ms** (home) and
  **3,134 ms** (property detail) on throttled mobile — both over the 2.5s target.
  Fix: make sure `priority` is unconditionally on the index-0 `<Image>` (the one SSR'd as
  visible) and that it isn't being lost by whatever client-state swap drives slide visibility.

- **CRIT-2 — Canonical URL, sitemap.xml and robots.txt all point at a broken domain.**
  `SITE_URL` (`src/lib/seo.ts`) resolves to `https://www.plotinnavimumbai.com`, which is
  currently serving a stale cached page (confirmed: response `age` header in the tens of
  thousands of seconds, old headline, old content). Every canonical tag, the sitemap, and
  robots.txt all reference this broken domain. If Google (or any crawler) follows these URLs
  right now, it's indexing a broken/stale site. This needs the custom-domain alias fixed in
  Vercel first; once fixed, re-verify `SITE_URL` resolves correctly. If the domain can't be
  fixed soon, temporarily pointing `NEXT_PUBLIC_SITE_URL` at the `.vercel.app` URL is a
  stopgap worth considering — flag this choice to the user rather than silently deciding it.

### High

- **HIGH-1 — No `<main>` landmark on any page.** Every Lighthouse run (home, contact,
  property detail; mobile and desktop) failed `landmark-one-main`. Likely fix: wrap each
  page's primary content in a single `<main>` element — probably easiest done once in
  `src/app/layout.tsx` around `{children}`, but check whether `SmartHeader`/`SiteFooter`
  are rendered per-page inside that region (they should stay outside `<main>`).
  Affects: accessibility score on every page (95–98/100 currently, capped by this).

- **HIGH-2 — Unoptimized logo image: 40.6 kB wasted.** `ImageDelivery` insight: the site
  logo is requested at its full ImageKit-hosted size (1536×1024) but displayed at 95×63.
  This is the one image class the prior optimization pass explicitly skipped ("logos... out
  of scope") — the audit shows it has a real, measurable cost. Likely in
  `src/components/layout/SmartHeader.tsx` / `SiteFooter.tsx` — route the logo through
  `next/image` or request a correctly-sized ImageKit transform URL instead of the raw asset.

- **HIGH-3 — Founder photo oversized for its display size: 30.3 kB wasted.**
  Same insight, `src/components/motion/ParallaxImg.tsx` / its usage in `src/app/page.tsx`:
  requested at 864×983 effective source, displayed at 339×386. The `sizes` prop passed to
  this component likely needs tightening to match actual rendered width at common viewports.

- **HIGH-4** *(mobile only)* — **Hero slide-indicator dots fail touch-target size.**
  Lighthouse `target-size`: dots are 7×7px (should be ≥24×24px), with as little as 6px of
  clickable space to the nearest neighbor. File: `src/components/home/MobileAutoCarousel.tsx`
  — same class of fix already applied elsewhere this project (padding + background-clip, used
  on `HeroSlider`'s own desktop dots) should be reused here.

### Medium

- **MED-1 — Site-wide "preloaded but not used" CSS warning**, seen in console on every page
  tested (home, about; same chunk names recur). Next.js is preloading CSS chunks that aren't
  used on first paint. Worth investigating whether this is caused by a shared layout importing
  CSS modules for client components that only mount conditionally (accordion/lightbox/admin
  components bundled into a shared chunk). Low user-visible impact today, but it's wasted
  bandwidth and a sign the CSS chunking could be tightened.

- **MED-2 — ~14.1 kB of legacy/transpiled JavaScript** flagged by the `LegacyJavaScript`
  insight on both pages traced. Worth checking `package.json`'s/`tsconfig`'s target and
  whether `.browserslistrc` (or lack of one) is forcing broader transpilation than needed for
  this site's real audience.

- **MED-3 — LCP "render delay" on property detail page is 621 ms** (vs 49 ms on home) —
  the gap between the image finishing download and the paint actually happening. Worth a
  look at whether a client component higher up the tree is blocking hydration/paint on that
  route specifically (it's the one route using ISR + `cache()` from the recent performance
  pass — confirm that isn't introducing an extra render pass).

### Low

- **LOW-1 — Blog has zero published posts** ("Articles coming soon" placeholder on `/blog`).
  Not a bug — this is a genuine content gap, not a code fix. Flagging only so it's not
  mistaken for broken content when `/blog` is checked later. `src/app/blog/page.tsx`.
- **LOW-2** — Accessibility score is 98 (desktop) due solely to HIGH-1 above; once that's
  fixed, expect 100 on desktop and close to it on mobile (pending HIGH-4 too).

---

## What's already solid (don't re-touch)

- Security headers present and correct on the live deployment: CSP, X-Frame-Options: DENY,
  X-Content-Type-Options: nosniff, Referrer-Policy, HSTS (with preload) — all confirmed via
  response headers on the live site, not just in local config.
- `/admin/leads` (and presumably sibling admin routes) correctly redirect to `/admin/login`
  when unauthenticated — did not attempt to log in, per instructions.
- Unknown-slug property pages and a random unknown URL both correctly return **real HTTP 404**
  status (confirmed via console network status, not just visual "not found" content).
- `/properties` correctly redirects to `/#projects`.
- Mongo models already have sensible compound indexes (`Project`, `Inquiry`, `BlogPost`).
- API read paths already use `.lean()` (`src/lib/projects.ts`, `src/app/api/projects/route.ts`,
  `src/app/api/inquiries/route.ts`); write/mutation routes have try/catch and real status codes.
- Admin page-level auth guards are present on all 7 protected admin pages (verified by
  grep — `requireAdmin`/`redirect` present on `page.tsx`, `projects`, `media`, `leads`,
  `settings`, `pages`, `blogs`); the 3 unauthenticated admin pages (login, forgot-password,
  reset-password) correctly have no guard.
- No horizontal scroll detected at any achievable width (~501px through ~1268px) on any of
  the 10 public pages tested.
- AVIF delivery confirmed working (`content-type: image/avif` on the hero image response).
- CLS is 0.00 on both traced pages — no layout-shift problem today.

---

## Lighthouse scores

| Page | Device | Accessibility | Best Practices | SEO | Agentic Browsing |
|---|---|---|---|---|---|
| `/` | Mobile | 95 | 100 | 100 | 100 |
| `/` | Desktop | 98 | 100 | 100 | 100 |
| `/contact` | Mobile | 98 | 100 | 100 | 100 |
| `/properties/riyasat-bliss` | Mobile | 98 | 100 | 100 | 100 |

(Performance category requires the separate trace tool, not the Lighthouse category score —
see Core Web Vitals below instead. Desktop lighthouse not run for `/contact` and the property
page — ran out of time this phase; mobile is the higher-priority target per the brief.)

## Core Web Vitals (mobile, Slow 4G, 4x CPU throttle — simulates a real low/mid-range phone)

| Page | LCP | CLS | TTFB | LCP load duration | LCP render delay |
|---|---|---|---|---|---|
| `/` | 2,977 ms | 0.00 | 566 ms | 2,256 ms | 49 ms |
| `/properties/riyasat-bliss` | 3,134 ms | 0.00 | 578 ms | 1,783 ms | 621 ms |

Target is LCP < 2,500 ms — both pages are over by ~500–600ms, almost entirely attributable to
CRIT-1 (image not actually high-priority) plus the two oversized-image findings (HIGH-2/3).
INP wasn't separately measurable from a cold-load trace (needs a real interaction during the
trace) — not measured this phase, flagging as unaudited rather than guessing.

## Console / network errors found

- No `4xx`/`5xx` application errors on any of the 10 pages tested beyond the deliberate 404 check.
- Recurring "preloaded but not used" CSS warnings — see MED-1.
- No other console errors on `/`, `/about`, `/services`, `/why-navi-mumbai`, `/contact`,
  `/properties/riyasat-bliss`, `/privacy-policy`, `/terms-of-service`, `/blog`.

## Pages/widths NOT fully audited this phase (honest accounting)

- True 320/360/390/1920px screenshots — blocked by the resize-tool clamp noted at the top.
  Re-verify responsive behavior at true small/large widths with a real device or different
  tooling before final sign-off.
- Full 7-width screenshot pass was only done for `/`. Other pages got ~501px + ~1268px only,
  per the brief's own prioritization ("prioritize `/` for the deepest pass").
- Desktop Lighthouse not run for `/contact` and the property detail page (mobile only, to
  manage time budget — mobile is the stated priority).
- `/blog/[slug]` (individual post page) not checked — no published posts exist to visit.
- Did not attempt any admin-authenticated page (no real credentials; out of scope per brief).
- Did not review every line of every component — focused reading on routes, data access,
  and anything the live-site checks surfaced as worth tracing back to a file.
- Dependency vulnerability scan (`npm audit` or similar) not run this phase — recommend
  running it explicitly in Phase 5.

---

## Phase 2 additional findings (not in the original Phase 1 pass)

- **HIGH — scroll-reveal cards could stay permanently invisible inside the mobile
  swipe carousels.** The true-viewport re-check (using `emulate`'s viewport override,
  which does bypass the `resize_page` clamp noted above — confirmed working) found that
  `Reveal`/`ClipReveal` cards in `showcaseGrid`, `moreGrid` and `whyGrid` use
  `whileInView` with the default viewport root (the page). Inside a horizontally
  `overflow-x: auto` container, a card can be vertically in view while still
  horizontally scrolled offscreen (or vice versa during a fast swipe); this reproduced
  as cards 3-4 of the "Why Navi Mumbai" row staying at `opacity: 0.001` forever after
  being scrolled into view both ways, on the *live* site, not just a local test.
  Fixed: `Reveal`/`ClipReveal` now accept an optional `viewportRootSelector` (a CSS
  selector string, not a ref, since the pages composing these grids are Server
  Components) resolved client-side via a new `useViewportRoot` hook, and wired to the
  three swipeable grids in `src/app/page.tsx`. Verified fixed locally with the same
  repro steps (step-scroll + horizontal scroll + dwell). Could not re-verify against
  the live deploy since this phase's commits aren't deployed yet.
- **Low — `BlogsManager` loading state was plain text, not the `Skeleton` component**
  used by the other 3 admin screens since the earlier pass (it's newer than that work).
  Brought in line for consistency.

---

## Phase 3 additional findings (Animation and Polish)

Most of this phase's checklist was already built in an earlier animation pass this project
(shared `tokens.ts`, `MotionConfig reducedMotion="user"`, noscript `[data-anim]` fallback, a
blanket `@media (prefers-reduced-motion: reduce)` CSS rule, page transitions deliberately
removed per explicit prior instruction). This phase verified that system live and closed two
real gaps it found:

- **Auto-advancing carousels ignored `prefers-reduced-motion`.** `HeroSlider.tsx`,
  `MobileAutoCarousel.tsx` and `PromisesSlider.tsx` each auto-advance on a `setInterval`; the
  carousel's used `scrollTo({ behavior: "smooth" })`, whose `behavior` argument overrides the
  page's CSS `scroll-behavior` reduced-motion rule entirely — so reduced-motion users still got
  continuously auto-moving content. Fixed by checking
  `matchMedia("(prefers-reduced-motion: reduce)")` in each effect and skipping the auto-advance
  (manual swipe/dots/drag still work). Verified live on the Vercel deploy with the `emulate`
  tool's `prefersReducedMotion: "reduce"` option that whileInView-driven reveals already snap
  instantly instead of animating (confirmed opacity reaches 1 within ~120ms of entering view,
  well under the normal 600ms reveal duration).
- **No `:focus-visible` parity for keyboard users on hover-polished elements.** Native default
  focus outlines were intact (no `outline: none` reset anywhere), but none of the custom hover
  affordances (card lift, image zoom, arrow slide, accordion row highlight, gallery
  close/nav button hover) had an equivalent for keyboard focus — mouse users got richer feedback
  than keyboard users on the same interactive elements. Added `:focus-visible` mirroring the
  existing `:hover` rule (same transform values, no new visual language) plus a visible outline
  ring, to: `.pill`/`.pill-arrow`/`.pill-dark` (globals.css — covers the shared `Pill` component
  used ~28 places and any other element reusing these classes), `.projectCard`/`.moreCard` and
  their image/footer children (Home.module.css), `.row` (ServicesAccordion), `.card .img` /
  `.closeBtn` / `.navBtn` (ProjectGallery lightbox).
- **No-layout-shift audit**: one pre-existing, deliberate exception found beyond the
  already-documented accordion height-morph — the slide-indicator dots (`HeroSlider`,
  `MobileAutoCarousel`, admin `Auth.module.css`) animate `width` directly (circle → pill) rather
  than `transform`. Left as-is: Lighthouse/Phase 1 measured CLS at 0.00 on every traced page, the
  element is tiny and self-contained (doesn't push surrounding layout beyond its own flex-gap
  neighbors), and rewriting a width-grow as a non-distorting `transform: scale` would need
  compensating the border-radius/padding touch-target trick for arguably no real-world benefit.
  Flagging the judgment call rather than silently leaving it undocumented.
- Page-transition/loading-screen behavior: confirmed `PageTransition` component is still absent
  (correctly removed per earlier explicit instruction) and `layout.tsx` renders `{children}`
  directly inside `SmoothScroll` with no wrapper that could reintroduce a blocking transition;
  existing route `loading.tsx` files are genuine Suspense fallbacks, not artificial pacing.
- Hover-timing consistency: Phase 2's new touch-target CSS on `MobileAutoCarousel`'s dots
  (`0.25s ease` for width/background) matches the pre-existing sibling pattern already used by
  `HeroSlider`'s own dots — no drift introduced.

**Not done this phase**: did not re-run Lighthouse (that's Phase 1/7's job, scores here are
already capped mainly by HIGH-1/HIGH-4 which Phase 2 fixed); did not manually tab through every
page with a real keyboard in a live browser session (verified via CSS reasoning + the existing
working `:hover` rules being mirrored exactly, not reinvented); did not audit admin-only pages'
animations (out of scope — public site is the priority, admin already has some focus handling).
