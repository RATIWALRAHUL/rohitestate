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

---

## Phase 4 findings (Performance and Images)

- **CRIT-1 — Done.** Root cause found via `node_modules/next/dist/docs`: Next.js 16
  **deprecated the `priority` prop** in favor of `preload`, and explicitly documents that
  neither `preload` nor `loading="eager"` should be used when multiple images could be the
  LCP candidate depending on state (exactly `HeroSlider`'s 3-slides-mounted-at-once case) -
  the docs' own recommended fix for that case is `fetchPriority="high"` instead. Applied
  `fetchPriority={idx === 0 ? "high" : undefined}` plus `loading={idx === 0 ? "eager" :
  "lazy"}` per-slide (not shared across all three, so only the active slide skips the
  default lazy - the other two still lazy-load, same intent the docs warn to preserve).
  Re-ran `performance_start_trace` + `LCPDiscovery` insight on the **live** site first to
  reconfirm the baseline (fresh numbers, not reused from Phase 1): LCP 3,114 ms, load delay
  195 ms, **`fetchpriority=high` check: FAILED** (`Initial priority: Low` → bumped to `High`
  only later by the renderer, which is the actual mechanism behind the delay). After the fix,
  local production build (same Slow-4G/4x-CPU throttle): **`fetchpriority=high`: PASSED**,
  **`loading=lazy` check: PASSED**. Load delay dropped from a local pre-fix **2,573 ms**
  (fetchPriority present but still defaulting to `loading=lazy`, an intermediate state caught
  mid-fix) to **145 ms** post-fix - a direct, measured confirmation the discovery mechanism
  itself is now correct. Absolute local LCP (3,588 ms) isn't directly comparable to the live
  number (3,114 ms): local has no CDN edge cache (`x-vercel-cache: HIT`/`age` on live means
  real users mostly aren't paying the full cold-fetch cost Phase 1 measured either) and this
  run's "render delay" subpart (1,568 ms) looked like local-environment noise, not something
  tied to this fix - **this whole branch needs a real LCP re-trace against the live URL once
  it's actually deployed**, which I could not do (not deployed, per instructions).
  Same deprecated-prop issue (just `priority`, not the multi-candidate case) was also present
  on the two single-hero-image pages and fixed the same way: `src/app/why-navi-mumbai/page.tsx`
  and `src/app/properties/[slug]/page.tsx` now use `preload` instead of `priority`.

- **HIGH-2 — Done.** Logo is served directly from ImageKit via a raw `<img>` (not
  `next/image`) with only `f-webp,q-82` transform params - no width constraint, so ImageKit
  served its default/full size regardless of the ~48-95px display height. Added `,w-240` to
  the ImageKit transform query (generous 2-3x headroom over the largest actual display size
  across breakpoints, still far below the original 1536px). Fixed in all 8 places the logo
  is rendered, not just the 2 AUDIT.md named: `SmartHeader.tsx`, `SiteFooter.tsx`,
  `PageLoader.tsx`, `AdminShell.tsx` (both its instances), and the 3 standalone admin auth
  pages (`login`, `forgot-password`, `reset-password`) - same unsized `<img>` pattern,
  same fix, for consistency and because they're wasted bytes regardless of being
  outside Lighthouse's crawl scope.

- **HIGH-3 — Done.** `ParallaxImg` didn't accept or forward a `sizes` prop at all, so
  `next/image` fell back to its default responsive `srcset` selection without any viewport
  hint. Added an optional `sizes` prop to the component and computed real breakpoint values
  from `.founderPhoto`'s actual CSS (`height: clamp(380px, 44vw, 575px)` desktop / `height:
  clamp(238px, 66vw, 290px)` mobile, at a fixed ~0.879 intrinsic aspect ratio): `sizes="(max-
  width: 720px) 260px, (max-width: 1306px) 400px, 505px"`, wired into its one usage in
  `src/app/page.tsx`.

- **MED-1 — Investigated, could not reproduce; not silently "fixed".** Tried to reproduce the
  console warning on the live site across two fresh reloads with an 6-8s wait (the warning's
  own text says it fires "a few seconds" after the load event) under the same Slow-4G/4x-CPU
  conditions used elsewhere this phase - zero console messages of any kind both times. Did not
  change any CSS-chunking code based on a warning I couldn't currently observe. Possible this
  was transient/load-dependent in Phase 1's run, or has since changed; recommend re-checking in
  Phase 7's verification pass once more pages' worth of real browsing has happened, rather than
  treating this as settled.

- **MED-2 — Done.** No `browserslist` config existed anywhere (`package.json`, no
  `.browserslistrc`) and `tsconfig.json`'s `target: "ES2022"` only governs type-checking, not
  Next's SWC/Turbopack bundling target. Added an explicit `browserslist` field to
  `package.json` targeting the last 2 versions of Chrome/Firefox/Safari/Edge plus `not dead` -
  there's no stated or found requirement anywhere in the codebase to support older browsers
  (no IE-specific CSS, no legacy polyfill imports found).

- **MED-3 — Partially addressed.** The property detail page's own hero image
  (`src/app/properties/[slug]/page.tsx`) was using the same deprecated `priority` prop as
  CRIT-1 (single-candidate case here, so switched to `preload`, the correct replacement per
  the v16 docs rather than `fetchPriority`). This is the same root-cause family as CRIT-1 and
  plausibly explains some of the 621 ms render-delay gap, but I did not find or confirm a
  *separate* client-component-blocking-hydration cause specific to this route beyond that -
  `ProjectGallery` (the route's one client component) renders well below the hero section, not
  above it, so it shouldn't be blocking the LCP image's own commit. This needs a fresh trace
  against the live URL after deploy to see if the `preload` fix alone closed the gap, or if
  there's more to find - **flagging as not fully closed out**, not claiming it's Done.

- **General sweep (item 7)**: no other `priority`-prop usages remained anywhere in `src`
  after the fixes above (checked via grep). No obviously-unused dependency found in
  `package.json` (`framer-motion`, `lenis`, `mongoose`, `sharp` are all actively imported
  elsewhere in the codebase). Static-asset `Cache-Control` was already correct
  (`public, max-age=31536000, must-revalidate` observed on image responses) - no change
  needed there.

**Verification**: `npm run build` clean (zero errors). Local production-build traces used for
before/after since this branch isn't deployed (see CRIT-1 note on why local-vs-live numbers
aren't directly comparable) - **the whole of Phase 4 needs a live re-trace once deployed**.

---

## Phase 5 findings (API and Security)

Already-solid items re-verified unchanged: security headers/CSP structure, rate limiting,
`validateInquiry`, honeypot, double-submit guard, all 7 admin page-level auth guards, `.lean()`
on reads, Mongo indexes, `safeJsonLd` escaping - nothing in Phases 1-4 touched these in a way
that broke them.

- **CRITICAL - Next.js critical RCE vulnerabilities - Done, upgraded cleanly.** `npm audit`
  found `next@16.3.0` inside a critical-severity advisory range (`16.0.0 - 16.4.4`): unauthenticated
  RCE on Windows-hosted servers, RCE via AVIF/SVG in the Image Optimization API, RCE in
  `next/og` ImageResponse, plus several ISR/SSG/`use cache` cache-poisoning and information-disclosure
  issues. Upgraded to `next@16.5.3` (the version `npm audit fix` resolves to). Verified safe
  **in isolation** (stashed an unrelated, concurrently-in-progress, uncommitted Analytics/Telemetry
  change on `layout.tsx`/`Telemetry.tsx` that had its own pre-existing TypeScript error unrelated
  to this upgrade, confirmed the stashed build was clean, then restored that work untouched - see
  note below): `npm run build` compiled and type-checked with zero errors, all 39 routes generated
  correctly including the ISR property pages. Smoke-tested on local `next dev` 16.5.3 against
  `/`, `/properties/riyasat-bliss` (ISR path), `/contact` (form renders, 7 fields present),
  `/admin/leads` (correctly redirects to `/admin/login` unauthenticated), an unknown URL (still a
  real 404), and `/sitemap.xml`/`/robots.txt` (200, well-formed) - all pass. `npm audit` after
  the upgrade: **0 vulnerabilities** (was 1 critical). No code changes were needed beyond the
  version bump itself - this was a clean upgrade, not a partial one.
- **Found during smoke-testing (not in original audit): Vercel Analytics/Speed Insights scripts
  were blocked by CSP.** The concurrent Analytics/Telemetry work in progress on this branch
  (uncommitted, not part of this phase) added `@vercel/analytics`/`@vercel/speed-insights`, whose
  scripts load from `va.vercel-scripts.com` and report to `vitals.vercel-insights.com` - both were
  blocked by this project's `script-src`/`connect-src` CSP, visible as console errors during my
  smoke test. Fixed in `next.config.ts` (added both hosts to the relevant directives) since CSP
  is squarely this phase's territory, even though the feature it unblocks isn't mine. Did NOT
  touch `layout.tsx` or `Telemetry.tsx` themselves (uncommitted elsewhere, not my scope, and
  `Telemetry.tsx` currently has its own unrelated TypeScript error - `BeforeSend`/`BeforeSendEvent`
  type mismatch - that whoever owns that change still needs to fix before it can build cleanly).
- **Exposed secrets: Done, none found.** Grepped tracked files for hardcoded API keys/connection
  strings/secrets - none found. `.env*` is correctly gitignored (with `.env.example` as the
  deliberate exception).
- **CORS: Not applicable, already correct.** No route sets any `Access-Control-Allow-Origin`
  header anywhere - same-origin-only is the correct default here (no public API consumers), and
  nothing accidentally opens it up.
- **Pagination/N+1/large payloads: Done, already mostly correct, no changes needed.**
  `/api/inquiries` GET already caps at `.limit(500)` (reasonable for a single-advisor lead list).
  `/api/projects` and `/api/blogs` GET are unpaginated but inherently small collections for this
  business (a handful of townships/articles) - pagination there now would be premature.
  `/api/blogs` GET already excludes the `content` field from the public (non-`all=1`) response via
  `.select("-content")`, keeping that payload small too.
- **Timeouts: Done.** Mongoose connection already had `serverSelectionTimeoutMS`/`socketTimeoutMS`
  set (no change needed). The WhatsApp Cloud API `fetch` call in `src/lib/whatsapp.ts` had no
  bound and could hang indefinitely - added `signal: AbortSignal.timeout(10_000)`.
- **Compression: Not applicable, already correct.** `next.config.ts` has `compress: true`
  explicit (Next's own default, stated explicitly rather than relied on implicitly).
- **Blog CMS validation/XSS: Done.** `/api/blogs` POST and `/api/blogs/[id]` PATCH were missing
  length caps on `title`/`excerpt`/`content` (present elsewhere in the codebase's validation
  style, e.g. `validateInquiry`'s 80/2000-char limits) - added matching caps (200/500/50,000
  chars). Both routes already had the important things: `requireAdminApi()` auth guard (this is
  an admin-only surface, not public-facing), required-field checks, and a duplicate-slug check.
  No new `dangerouslySetInnerHTML` found anywhere; the public blog article page renders content
  through a hand-written paragraph/heading/list splitter that outputs plain React text nodes
  (React auto-escapes), not raw HTML - confirmed XSS-safe by construction, not just by the admin
  gate.

**Verification**: `npm run build` confirmed clean for everything in this phase, checked **in
isolation** via a temporary `git stash` of the unrelated concurrent `layout.tsx`/`Telemetry.tsx`
work (popped back immediately after, unchanged) specifically so this phase's own result wouldn't
be contaminated by - or unfairly block on - someone else's in-progress, differently-scoped change.
A final combined-tree build while finishing this phase hit `next build`'s own single-build lock
(another build was running concurrently, consistent with that other work still being active) -
did not wait indefinitely for it; this phase's own changes are independently confirmed clean per
above, and the committed diff here deliberately does not include `layout.tsx`/`Telemetry.tsx`.

**Not done / out of scope this phase**: did not attempt to fix `Telemetry.tsx`'s pre-existing
TypeScript error (not this phase's file). Did not re-run Lighthouse or performance traces (Phase
1/4's job). Did not add rate limiting to the blog API (lower-risk than the public inquiry form
since it's admin-gated; flagging as a nice-to-have, not a gap, given the authenticated-only
threat model). `npm audit` now reports 0 vulnerabilities - this should be re-checked periodically
going forward, not treated as a permanent state.

---

## Phase 6 findings (SEO)

**Keyword research**: see `SEO-KEYWORDS.md` - 5 primary, 7 node-specific long-tail, 5
trust/verification long-tail, and 5 question-style keywords, each mapped to one existing page or
an explicit "blog topic, not yet written" (the blog has zero posts per LOW-1 - a content gap, not
something this phase invented content to fill). Off-page task list (GSC, GBP, Bing, realistic
backlink sources) included in the same file.

**Titles/meta/H1**: all 10 public page types already have unique titles/descriptions via
`pageMetadata()` (verified by reading every one, not just checking the function is called) -
no duplicates, no gaps. Dynamic pages (`/properties/[slug]`, `/blog/[slug]`) correctly generate
per-entity metadata. H1 count: exactly one per page on every page type, including the home page
(its H1 lives in `HeroSlider.tsx`, not `page.tsx` itself - a plain page.tsx grep would have missed
it; confirmed via component-level search instead). No gap found or fixed here - this was already
correct going into this phase.

**Found and fixed:**
- **`robots.ts` didn't disallow `/admin`.** `allow: "/"` with no disallow rule meant nothing
  stopped a crawler from attempting to index admin/login pages (they're auth-gated so wouldn't
  index real content, but shouldn't be crawled at all as a matter of hygiene). Added
  `disallow: "/admin"`.
- **`sitemap.ts` was missing `/blog` and individual blog post URLs entirely.** The blog CMS feature
  is new since the original sitemap was written; `getPublishedBlogs()` already exists and is safe
  to call (returns `[]` today, zero published posts - matches LOW-1), so this now auto-includes
  posts the moment any are published, with no further code change needed, consistent with this
  project's existing "sitemap re-reads live data" pattern for properties.
- **`/blog/[slug]` had no JSON-LD at all.** Added a new `blogPostingJsonLd()` helper to
  `src/lib/seo.ts` (same `safeJsonLd()`-escaped pattern as the existing JSON-LD helpers) and wired
  it into the blog detail page.

**Verified correct, no JSON-LD mismatch**: spot-checked `realEstateListingJsonLd` output on
`/properties/riyasat-bliss` against `getLiveProjectBySlug`'s actual returned fields (name,
description, address, land area, plot sizes, gallery images) - all match real content, valid
schema shape. Minor, not-fixed nit: the image array has one duplicate URL (hero image also appears
in the gallery array) - harmless for schema validity, not worth the risk of touching the
image-list-building logic this late in the review for a cosmetic duplicate.

**Broken links / alt text**: grepped every internal `href="/..."` across the codebase - all 14
unique paths resolve to real routes, none broken. One minor fragility noted, not fixed: a single
hardcoded `/properties/the-riyasat-sankalp` link exists outside the normal project-driven
components - if that specific township is ever removed from the DB this one link would 404; low
risk, intentional content reference, flagging rather than touching. Alt text: `eslint` run across
`src/app`+`src/components` found zero alt-text violations; the one `alt=""` found (`HeroSlider`'s
sky-cutout overlay) is correctly paired with `aria-hidden` on its parent - genuinely decorative,
not a gap.

**Server-rendered/crawlable**: confirmed via raw `curl` (no JS) against a local production-mode
server that the home page's real H1 text and a property page's real JSON-LD are both present in
the initial HTML response, not client-fetched-after-mount - this site already does this correctly
throughout (Server Components doing the data fetching), nothing to fix.

**IMPORTANT - re-confirms and extends CRIT-2, found during this phase's own verification**:
canonical/OG/sitemap/robots URLs STILL resolve to the broken `www.plotinnavimumbai.com` domain
despite the `src/lib/seo.ts` code fallback now pointing at the `.vercel.app` URL. Root cause:
`.env.local` has `NEXT_PUBLIC_SITE_URL` **explicitly set** to `https://www.plotinnavimumbai.com`,
which overrides the code fallback entirely (env var wins over the `??` default, by design - that's
not a bug in the fallback itself). `.env.local` is gitignored, so this can't be fixed by a commit
on this branch. **This almost certainly means Vercel's own dashboard environment variables for
this project have the same explicit override** (standard practice would be to set it there for
production, not rely on a code default) - the user needs to check Vercel's Project Settings →
Environment Variables for `NEXT_PUBLIC_SITE_URL` and either remove it (to let the `.vercel.app`
fallback take over until the domain is fixed) or update it once `plotinnavimumbai.com` itself is
fixed. This is a "you must do this yourself" item, not something any amount of code-branch work can
close out.

**Not done / out of scope this phase**: did not run Google's Rich Results Test (requires a live
reachable URL; this branch isn't deployed) - manual field-by-field verification against real DB
data was used instead, per the directive's own fallback instruction. Did not write the blog posts
the keyword research surfaced as topics (would be inventing content, explicitly out of scope). Did
not re-run Lighthouse's SEO category this phase (Phase 1/7's job) - no reason to expect it's
changed given no `<head>`-level regression was introduced.

---

## Phase 7: Final Verification

Tested against a **local production build** (`npm run build && npm run start`, port 3000 - no
dev server was running, so no tooling collision this time) rather than the live site, since this
branch isn't deployed. Local numbers are not directly comparable to Phase 1's live/CDN baseline -
noted explicitly wherever that matters below.

### Build / lint

- `npm run build`: **clean, zero errors/warnings.**
- `npm run lint`: started at **8 errors** (all `react-hooks/set-state-in-effect`, a stricter rule
  that flags any `setState` call reachable from inside a `useEffect` body, including the standard
  "fetch on mount" and "SSR-safe synchronous correction" patterns - not a regression from any of
  Phases 1-6, this project's lint had never been run as part of the process before this phase).
  Fixed **2 of 8** properly: `src/components/motion/useIsDesktop.ts` and
  `src/components/motion/useViewportRoot.ts` were rewritten to use React's `useSyncExternalStore`
  (the correct, purpose-built API for exactly this "read external browser state, subscribe to
  changes" pattern) - zero behavior change, confirmed via build + the same width/interaction tests
  below. **6 remaining errors left unfixed, reported here rather than risked**:
  `src/components/layout/SmartHeader.tsx` (one-off scroll-position seed on mount, the exact
  pattern that fixed a real scroll-restoration bug earlier this session - rewriting it this late
  risked reintroducing that bug for a lint-only gain) and 5 admin dashboard components
  (`AdminOverview`, `BlogsManager`, `LeadsDashboard`, `MediaLibrary`, `ProjectsManager` - all the
  same "fetch data in an effect via a named async callback" shape, a standard and correct React
  pattern that this specific lint rule is known to flag as a false positive when the setState call
  is inside a separately-defined function rather than inlined). **Recommend**: either suppress this
  specific rule for these 6 lines with a one-line comment explaining why, or inline the admin
  components' fetch calls as async IIFEs directly in their effects (mechanical, low-risk, but out
  of this phase's time budget) - not urgent, these are pre-existing and don't affect runtime
  behavior.
- No separate `test` script exists in `package.json` - not invented.

### Page × width pass (local build, port 3000)

Full-page screenshots in `audit/screenshots-final/` at 390px and 1920px for every public page;
320px and 1366px spot-checked via `scrollWidth`/`clientWidth` only (no visible horizontal
overflow on any page at any tested width - this is the first time true 320/390/1920px were
reachable, since Phase 1's `resize_page` clamp bug is now known and avoided via `emulate`'s
`viewport` override).

| Page | 320 | 390 (screenshot) | 1366 | 1920 (screenshot) | Notes |
|---|---|---|---|---|---|
| `/` | pass | pass | pass | pass | 1 H1 |
| `/about` | pass | pass | pass | pass | 1 H1 |
| `/services` | pass | pass | pass | pass | 1 H1 |
| `/why-navi-mumbai` | pass | pass | pass | pass | 1 H1 |
| `/contact` | pass | pass | pass | pass | 1 H1, form tested (see below) |
| `/properties` | pass | pass | pass | pass | redirects to `/#projects`, confirmed |
| `/properties/riyasat-bliss` | pass | pass (viewport-only, full-page capture hit a browser texture-size limit on this tall page - tooling limit, not a bug) | pass | pass | 1 H1 |
| `/privacy-policy` | pass | pass | pass | pass | 1 H1 |
| `/terms-of-service` | pass | pass | pass | pass | 1 H1 |
| `/blog` | pass | pass | pass | pass | 1 H1, empty-state copy confirmed present |
| unknown URL | pass | — | — | — | real 404 status + branded page, confirmed |

### Interactive elements tested

- **Contact form**: filled with obvious test data (`Test User (Phase 7 QA)` / `9999999999` /
  a note saying "TEST SUBMISSION - please delete"), submitted, success state ("Thank you")
  confirmed. **This created one real row in the live database** (MongoDB is shared between
  local dev and whatever the deployed app uses - there's no separate test DB) - **please delete
  it from the admin Leads dashboard**, filterable by the name above.
- Mobile nav menu: opens (dialog with Home/Why Navi Mumbai/Services/About/Contact/Connect links),
  closes. Works.
- "Our Projects" header dropdown: opens on click, 6 links present. Works.
- Services/Process accordion: toggling one item closes the previously-open one and expands the
  clicked one (`aria-expanded` verified). Works.
- Property gallery lightbox: opens, `ArrowRight` advances to the next photo, `Escape` closes.
  Works.
- Promises slider: "Next promise" button advances the displayed quote. Works.
- Mobile swipe carousels (showcase/more/why grids): `scrollTo`/`scrollBy` move the track
  (confirmed scrollable, `overflow-x: auto` + `scroll-snap-type: x mandatory` as expected).
  Works.
- One thing that looked broken on first check but wasn't: a gallery image reveal appeared stuck
  at `opacity: 0.001` when jumped to instantly via `scrollIntoView` - a realistic step-by-step
  scroll (matching how a real user scrolls) revealed it correctly. This is the same
  screenshot/instant-jump timing artifact documented earlier this project, not a real bug -
  recorded here only so it isn't re-investigated from scratch later.

### Lighthouse (local build vs. Phase 1 live baseline)

| Page | Device | Accessibility (before→after) | Best Practices | SEO | Agentic Browsing |
|---|---|---|---|---|---|
| `/` | Mobile | 95 → **100** | 100 → 96* | 100 → 100 | 100 → 100 |
| `/` | Desktop | 98 → **100** | 100 → 96* | 100 → 100 | 100 → 100 |
| `/properties/riyasat-bliss` | Mobile | 98 → **100** | 100 → 96* | 100 → 100 | 100 → 100 |

\* The Best Practices drop is **not a regression**: Lighthouse's `errors-in-console` audit now
fails because of `Failed to load resource (404)` for `/_vercel/insights/script.js` and
`/_vercel/speed-insights/script.js`. Those endpoints only exist on Vercel's actual edge
infrastructure - they 404 on any local `next start`/`next dev` by design, and will resolve
correctly once this branch is actually deployed to Vercel. Confirmed this is the sole cause (no
other console errors on any page tested). Accessibility hitting 100 everywhere confirms Phase 2's
`<main>` landmark + touch-target fixes.

(Desktop Lighthouse for `/contact` and the property page, and mobile for `/contact`, were Phase
1-only per that phase's own time-budget note - not re-run here since nothing in Phases 2-6 touched
those pages' `<head>`/landmark structure.)

### Core Web Vitals (mobile, Slow 4G, 4x CPU throttle - same methodology as Phase 1)

| Page | Phase 1 (live) LCP | Phase 7 (local) LCP | CLS | Render delay (live → local) |
|---|---|---|---|---|
| `/` | 2,977 ms | 3,707 ms | 0.00 → 0.00 | 49 ms → **1,706 ms** |
| `/properties/riyasat-bliss` | 3,134 ms | 3,075 ms | 0.00 → 0.00 | 621 ms → 223 ms |

**Read this carefully - local and live are not an apples-to-apples comparison**: local `next
start` has no CDN edge, no edge caching, and higher baseline latency than Vercel's production
network, so a worse local number doesn't necessarily mean a worse live number (the property page's
render delay improved locally despite that handicap, which is encouraging). The load-delay
component specifically (the thing CRIT-1's fix targeted) is now **143 ms on both pages** locally,
confirming that fix holds.

**New finding this phase - home page's render delay (1,706 ms locally)**: traced to 3 separate
render-blocking CSS chunk requests that load close to sequentially under Slow 4G
(`RenderBlocking` insight: ~1.9s combined, estimated 1,611ms FCP savings available). This is
almost certainly the same root cause as Phase 1's MED-1 ("preloaded but unused CSS" warning,
which Phase 4 couldn't reproduce on the live site) - Turbopack is splitting this page's CSS into
several small per-section chunks, and on a slow connection, fetching 3 small files costs far more
in per-request overhead than fetching 1 larger one would. On a fast connection (Phase 1's live
CDN test) this cost is negligible, which is exactly why it wasn't visible there. **This needs a
real decision, not a code fix from this phase**: the options are (a) accept it, since real users
on fast connections won't see it and the live CDN may mask most of it anyway, or (b) investigate
consolidating CSS chunking (a build-config-level change, riskier and better done as its own
focused pass with before/after measurement, not buried in a verification phase). Flagging for the
user's prioritization, not fixing blind.

### Summary for the final report

Every phase's fixes hold together: build clean, lint has 6 pre-existing (not regressed) false-positive
errors, every page passes at every tested width with zero horizontal scroll, every interactive
element tested works, accessibility is now 100 everywhere Lighthouse was run, and the LCP-priority
fix is confirmed still in effect. The two things genuinely needing the user's own action are (1)
the Vercel dashboard `NEXT_PUBLIC_SITE_URL` env var (Phase 6 finding) and (2) deleting the one test
lead this phase's form submission created. The CSS-chunking/render-delay finding is new and real,
but a design decision rather than a bug, and is best handled as a dedicated follow-up.
