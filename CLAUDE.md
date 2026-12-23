# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Mustgo is a Korean-language marketing landing page for a corporate travel agency that handles both **Outbound** (Korean companies traveling abroad) and **Inbound** (foreign VIPs visiting Korea). The repo is named `mustgo-design-system` because the site doubles as a live styleguide of its own components.

The voice is "Trust-First" (차분·신뢰형) — measured, premium, never sensational. Copy decisions and section structure are spec'd in `MustGo_디자인_프롬프트_v2.md`; consult it before changing user-facing text.

## Commands

```bash
npm install          # first-time setup
npm run dev          # Vite dev server on http://localhost:5173 (host: true → reachable on LAN)
npm run build        # production build to dist/ (vite → inline-css → gen-en-html)
npm run preview      # preview the production build
```

There is no test suite, linter, or formatter configured — don't invent commands for them.
`.prettierignore` exists anyway, to shield `index.html` from an editor's
format-on-save (see "index.html head is single-line on purpose" below).

## Architecture

### Routing

`src/main.jsx` wraps `App` in `<BrowserRouter>`. `src/App.jsx` defines a set of fixed routes in four groups, plus the inbound-content routes it generates from `src/data/attractions.js` (see **Inbound content pages** below). `ScrollToTop` there resets the scroll on every PUSH navigation — React Router keeps the old offset otherwise, and going from the long homepage to a short page lands the visitor near its footer; a `#hash` destination scrolls to that section minus the sticky header's height instead, and POP (back/forward) is left to the browser.

**Marketing** — the only pages meant to be indexed.
- `/` → `HomePage` — Korean marketing site (one scrollable page composed of section components)
- `/en` → `EnHomePage` — English counterpart, assembled from `sections/en/` + `layout/en/` variants plus the `lang`-aware shared components (`Header`, `Contact`, `FloatingCTA`, `HolidayNotice`)
- `/styleguide` → `StyleguidePage` — live catalog of every UI primitive and marketing card, rendered with the real components

**Group & Incentive** — `/group-travel/` → `GroupTravelPage`, the Korean-only detail page behind the home `#group` section (기업 인센티브·단체여행). Copy and facts live in `src/data/groupTravel.js` (owner-confirmed only — read its header before adding a claim); `seoForGroupTravel()` in `src/data/seo.js` builds its head, and `groupTravelRoutes()` feeds the prerenderer and sitemap alongside `contentRoutes()`. It has no English pair, so its `alternates` carry only `ko`: `useSeo` and `prerender.mjs` then **remove** the `hreflang="en"` tag rather than point it at the English home. Its quote buttons link to `/#contact` with router state `{ inquiryType: 'group' }`, which `Contact` reads as its initial selection — the `mustgo:prefill-inquiry` event only works when the form is already mounted.

**BTMS** — `/btms/` → `BtmsPage`, the Korean-only page for MUSTGO BTMS (AI 기업출장 관리시스템, opening 2027-01), summarised by a block inside the home `#corporate` section. It is built exactly like `/group-travel/`: copy and owner-confirmed facts in `src/data/btms.js` (read its header — no Amadeus name, no pricing, no unconfirmed figures), `seoForBtms()` for the head, `btmsRoutes()` for prerender and sitemap, `ko`-only alternates. Its consult buttons open the home form with the Korean-only `btms` inquiry type (router state from `/btms/`, the prefill event from the home block); that type also has a label in `AdminPage` and in `supabase/functions/inquiry-email` — a new inquiry type needs all three plus a function redeploy. Screenshots live in `public/photos/btms/` and are rendered through `ScreenshotFrame`, whose caption must say the figures are examples.

**Payment** — setup notes in `docs/paypal-sandbox-test.md`.
- `/pay` → overseas customers, USD/EUR via PayPal (only the English header links to it)
- `/how-to-pay` → `PayGuidePage`, illustrated guide for overseas customers
- Domestic (KRW) customers have **no payment page**: domestic cards can't be charged through PayPal under 외국환거래법, so the consultant sends a PayApp ((주)유디아이디) payment-request link from the PayApp app — nothing on the site integrates with it, and those payments don't show up in `/admin/payments`. The Toss Payments `/pay-kr` flow and the sample product page were removed on 2026-11-12 when the Toss contract was cancelled; `/pay-kr/*` and `/products/*` redirect to `/` so old links don't land on a blank page. `docs/toss-payments-setup.md`, `supabase/functions/toss-*` and the `payments_kr` table remain for the record.

**Legal / support** — `/policy` (English payment & refund), `/privacy` (개인정보처리방침), `/terms` (이용약관), `/checklist` (확인 요청)

**Admin** — `/admin/login`, `/admin` (문의 내역), `/admin/payments` (결제 내역), `/admin/reset-password` (비밀번호 재설정)

**Inbound content pages** — the 방한 VIP 의전 투어 expansion. Not hand-written routes: `App.jsx` builds them from `src/data/attractions.js`, which composes `src/data/cities/<city>.js`.

- `/korea/<city>/` and `/en/korea/<city>/` → `CityPage`, the hub listing that city's attractions
- `/korea/<city>/<slug>/` and `/en/korea/<city>/<slug>/` → `AttractionPage`

Korean lives at the root and English under `/en`, matching the existing `/` and `/en` split, and both languages share one slug so `hreflang` pairs and route generation stay mechanical. The same `contentRoutes()` feeds the router, the prerenderer and the sitemap — **adding a place means adding one entry to the city file and nothing else**. `src/data/seo.js` is the single source for each page's head — title, description, canonical, hreflang, OG and JSON-LD. The page passes that descriptor to `useSeo` for client-side navigation, and `scripts/prerender.mjs` renders the same descriptor into the static HTML at build time, so the two can't drift.

Admin accounts are listed in `ADMIN_EMAILS` (`src/lib/supabase.js`) — the login screen renders a picker over that list and uses the chosen address for both sign-in and the reset mail; `ADMIN_EMAIL` is just the first entry, i.e. the default selection. An address has to exist in **three** places to work: that list, Supabase Authentication → Users, and the email allowlist in the payments RLS policies (`db/payments.sql`, `db/payments_kr.sql`). Miss Supabase and `resetPasswordForEmail` returns success while sending nothing (it hides whether an account exists); miss the RLS allowlist and the account signs in fine but `/admin/payments` renders empty. Passwords live only in Supabase Auth, never in the repo. `/admin/reset-password` is where the recovery mail lands — see `docs/admin-password-reset.md` for the Supabase-side setup it depends on. Supabase strips the `#access_token=…&type=recovery` fragment during `createClient`, so `supabase.js` snapshots it *before* the client is built and hands it over through `takeRecoveryParams()`; `RecoveryRedirect` in `App.jsx` forwards a recovery landing on any other route (a dashboard-sent mail lands on the Site URL, i.e. `/`) to the reset page. Failures on both admin auth screens are rendered through `lib/authErrors.js`, which always prints Supabase's raw `error_code` — collapsing them into one message is what made a 2026-08 lockout take a day to diagnose.

Only `/`, `/en`, `/group-travel/` and the prerendered inbound-content pages carry head metadata in the served HTML — `index.html`, the `dist/en/index.html` the build emits, and whatever `scripts/prerender.mjs` snapshots. Every other page sets its own `document.title` and appends a `<meta name="robots">` from a `useEffect`: `noindex,follow` for payment and legal pages, `noindex,nofollow` for admin and checklist. `/styleguide` has no such effect and is blocked in `public/robots.txt` instead.

When you add a new component, add it to `StyleguidePage.jsx` so designers can review it in isolation. When you add a new page, copy the `useEffect` title + robots pattern from an existing one — there's no head-management library, and a page without it inherits the homepage's title and stays indexable.

### Three-layer component hierarchy

The component folders are not arbitrary — they encode a layering rule:

1. **`components/ui/`** — generic, headless-ish primitives (`Button`, `Card`, `Container`, `Section`, `Fade`, `IconBadge`, `SectionHeading`, `Stat`, `BrandText`, `FormField`). Each accepts variant/tone/size props with a `variants` lookup object inside the file. **Re-export new primitives from `components/ui/index.js`** — that's the public surface that pages and marketing cards import from.
2. **`components/marketing/`** — composed cards built *from* `ui/` primitives (`FeatureCard`, `ServiceCard`, `AudienceCard`, `ImageCard`, `ProcessSteps`, `ContactInfoItem`). These encode marketing-page patterns and should not contain raw Tailwind layout that belongs in a primitive.
3. **`components/sections/`** — full-width page sections (`Hero`, `About`, `Corporate`, `GroupTravel`, `Inbound`, `Contact`). `GroupTravel` (기업 인센티브·단체여행) is Korean-only — `/en` has no `#group`, so its header item carries `langs: ['ko']` and the `group` inquiry type only renders in the Korean form. Each is a self-contained `<section>` with its own copy. The page is just an ordered list of these.

`components/layout/` (`Header`, `Footer`, `FloatingCTA`) is the chrome that wraps the page outside `<main>`.

### Design tokens are duplicated by design

Brand colors, fonts, and spacing live in **two synced sources**:
- `tailwind.config.js` — for `className`-driven styling (the default path)
- `src/design/tokens.js` — for JS contexts (hero image array, programmatic styles, the styleguide swatches)

When you change a brand color, **update both files**. The `tokens.js` header explicitly calls this out.

`src/design/cn.js` is a tiny home-grown classnames helper — don't add `clsx` or `classnames` as a dependency.

### Variant prop convention

Primitives expose styling via named lookup objects, not arbitrary class strings. Example from `Button.jsx`:

```js
const variants = { primary: '…', blue: '…', outlineLight: '…', ghost: '…' }
const sizes    = { sm: '…', md: '…', lg: '…', pill: '…' }
```

When extending a primitive, add a new key to the lookup object rather than introducing a one-off `className` override at the call site. `Section.tone`, `Card.variant`, `IconBadge.tone` follow the same pattern.

### Animation is CSS-driven, not JS-driven

Two custom animations are wired up in `src/index.css` and triggered by JS:

- **`.ds-fade` + `useFadeIn` hook** — IntersectionObserver flips an `is-visible` class. Wrap any element that should fade in on scroll with `<Fade>`; pass a `delay` (seconds) for staggered reveals.
- **`.ds-hero-bg` + `@keyframes heroCrossfade`** — the hero background is a stack of 4 absolutely-positioned divs from `heroImages` in `tokens.js`, each with an `animationDelay` of `idx * heroStepSeconds`. The 32s cycle and 8s step in JS must stay in sync with the keyframe timing in CSS. If you change image count or duration, update `heroCycleSeconds`/`heroStepSeconds` and the CSS keyframe together.

`useCounter` (in `hooks/`) animates the "숫자로 보는 MustGo" stat counters with rAF.

### Smooth-scroll anchor navigation

`Header.jsx` intercepts `#`-prefixed nav clicks and scrolls with an offset equal to the header's own `offsetHeight`, so anchored sections aren't hidden under the sticky header. Section IDs (`#about`, `#corporate`, `#group`, `#inbound`, `#contact`) must match what `Header` and the hero CTAs link to.

### Analytics (Google tag)

`src/lib/analytics.js` loads GA4 and, optionally, Google Ads conversion tracking from `main.jsx`, after the `load` event so it doesn't delay the first paint. The IDs (`VITE_GA_ID`, `VITE_GOOGLE_ADS_ID`, `VITE_GOOGLE_ADS_LEAD_LABEL`) are public and live in `.env.production`; with all three empty nothing loads. SPA page views come from GA4's enhanced-measurement history tracking — don't also send `page_view` by hand or every navigation counts twice. `Contact` fires `generate_lead` with the inquiry type only, never the name, phone or email. Sessions that start on `/admin` aren't tracked. Sections 1, 2, 5, 10 and 13 of `PrivacyPage` disclose the tag: change what it collects and the policy changes with it.

### Brand wordmark

Always render the "Mustgo" name through `<BrandText />` — the M is `text-brand-green` and the g is `text-brand-blue`. Don't hardcode the styled spans inline.

### `index.html` head is single-line on purpose — don't reformat

Naver's ADVoost (애드부스트) search-ad diagnostic parses HTML **line by line**. A `<meta>` tag whose `content="…"` sits on a different line from its `name="…"` reads to that parser as *absent*, and a pretty-printed JSON-LD block reads as "no structured data" — even though the markup is valid and browsers handle it fine. A 2026-08 diagnostic graded the site **C** for exactly this, with every tag present and correct.

So in `index.html`:

- every `<meta>` / `<link>` stays on **one line**, however long it gets
- the `<script type="application/ld+json">` block stays **minified onto one line**
- **no render-blocking `<link rel="stylesheet">`** — Google Fonts ships as a `rel="preload"` that JS promotes to a stylesheet on load

Wrapping those tags drops the grade back to C with nothing visibly broken. Edit the JSON-LD through `docs/structured-data.json` (the readable source of truth), then run `node scripts/sync-jsonld.mjs` to minify it back into `index.html`.

### Build pipeline

`npm run build` is six steps; every post-step fails loudly rather than ship something subtly wrong.

1. `vite build` → `dist/`
2. `scripts/inline-css.mjs` — inlines Vite's CSS bundle into `dist/index.html` as a `<style>` block, so the page ships with no render-blocking stylesheet
3. `scripts/gen-en-html.mjs` — writes `dist/en/index.html`, a copy of the built index with English `<head>` metadata, so social scrapers (which don't run JS) see English OG tags at `/en`
4. `vite build --ssr src/entry-server.jsx --outDir dist-ssr` — a Node build of the same app, used only by the next step
5. `scripts/prerender.mjs` — renders each content route through `react-dom/server`, swaps the `<head>` of the built `dist/index.html` for that route's metadata, and writes `dist/<route>/index.html`; then it saves the empty template as `dist/app-shell.html` and fills the `<div id="root">` of `dist/index.html` with the rendered home page, head untouched
6. `scripts/gen-sitemap.mjs` — writes `dist/sitemap.xml` from the same route list (there is no `public/sitemap.xml` any more)

Step 5 used to drive headless Chrome through puppeteer. It worked locally and **failed every deploy** — Vercel's build container would not launch Chrome, which took the whole build down with it (2026-10-15). Rendering React in Node has no such dependency, so don't reintroduce a browser into the build. `src/entry-server.jsx` also forces every `.ds-fade` to `is-visible`, because server rendering never runs the IntersectionObserver effect and the body copy would otherwise ship at `opacity: 0`. puppeteer stays a devDependency for the two **manual** scripts (`render-og-image.mjs`, `make-thumbs.mjs`), which never run in CI.

The home page is prerendered too (2026-12-01): before that its HTML carried no body text, so Naver's ad review — which doesn't run JS — saw none of the keywords. Because `dist/index.html` now holds the home body, the SPA fallback in `vercel.json` points at `/app-shell.html` instead; pointing it back at `/index.html` would serve the home body to `/privacy`, `/admin`, `/pay` and every other client-rendered route. The client still re-renders with `createRoot` rather than hydrating, so `src/main.jsx` holds `.ds-fade` visible (`.ds-prerendered` in `index.css`) until React has drawn and the on-screen fades are marked visible — without it the first screen of every prerendered page blinks. `useCounter` starts at its target during SSR so the static HTML doesn't read "0+".

`scripts/make-thumbs.mjs` is **not** part of the build. Run it by hand after adding photos — it writes 800px card versions into `public/photos/attractions/thumbs/` (the 1620px originals are four times what a card needs, and fifteen of them is 5.8 MB on one page).

Step 3 runs after step 2 so `/en` inherits the inlined CSS. `EN.title` there must stay **15–45 characters** (the diagnostic checks title length) and match `document.title` in `src/pages/EnHomePage.jsx`, which re-applies it once React Router mounts.

## Korean / English mixing

The `<main>` of `HomePage`, `CityPage` and `AttractionPage` carries `break-keep` (`word-break: keep-all`) so Korean wraps between words, not mid-word — give a new page's `<main>` the same. Don't pair it with `text-justify` on Korean paragraphs — keep-all leaves justify only word gaps to stretch, and on a phone the spaces balloon. Where a paragraph's line breaks are chosen by hand (About, GroupTravel), each sentence is its own `block` span and breaks *inside* a sentence are `<br className="hidden sm:inline" />`, so a phone reflows the sentence instead of stranding one word on a line.

Body copy is Korean; marketing taglines and labels mix in English. Two font families are loaded from Google Fonts via `index.html` and exposed as Tailwind utilities: `font-sans` (Noto Sans KR, the default) and `font-eng` (Inter). Apply `font-eng` to English-only runs of text.
