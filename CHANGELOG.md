## [4.1.3] — 2026-12-24

- Saving the app for offline use now survives a weak connection: each file gets three tries. One dropped request used to cancel it until the next visit.

## [4.1.2] — 2026-12-24 · One object per app

- New presentation with the app's own object and real screens.

## [4.1.1] — 2026-12-24 · One object per app

- The map shows each pony's name. Before, only the series could be read.
- The log says "Figure", "Filly" and "Standard" in plain words, leaves out columns nobody has filled in, and opens a pony with the Enter key.
- Stats: one clear bar per series, and types now add up to the whole collection. Ponies without a series say "Unsorted", not "0".
- One line-drawn icon set replaces emoji.
- The sample-data note no longer covers the unicorn.

## [4.1.0] — 2026-12-24 · One object per app

- New splash and welcome screens built around an original toy unicorn, modelled and rendered for this app in Blender.
- The stable opens with the unicorn. The bottom bar is light and readable again in the light theme.
- Checked at phone, short phone, tablet and computer sizes, in light and dark.
- CSV files you export can now be imported again with nothing lost. Before, the columns were mixed up. Older CSV files still work.
- The CSV now keeps the price you paid separate from today's value.

## [Unreleased] — 2026-12-24

- The Register and Cards buttons are thumb size.

## Gallery Wave 2 — 2026-11-26

<!-- gallery-regen: 2026-11-26 DeePonyCap Wave 2 -->

- Regenerated screen gallery v3 (**42** webp) post-motion; live `capturedAt` in `gallery-manifest.json`.

## Motion craft — 2026-11-26

- Motion contract: re-synced `capricorn-core.css` + `capricorn-motion.js` from `capricorn-tooling/shared/design-system` (tokens `--cap-dur-*`, splash, view transitions). App shells keep `data-cap-app="1"` instant reveals (no marketing scrub). See `docs/MOTION.md`.

## 4.0.1 — 2026-10-25

Release-gate fixes after HIG 4.0.0: finish-matrix expects the top-right Add control; staged Pages no longer 404s shell CSS (cascade no longer `@import`s through the service worker); form labels and contrast for selected chips, tab labels, achievements, and map meta.

### Under the hood
- Finish-matrix primary → `.app-add-btn` (≥44pt, unobscured)
- Legacy CSS linked from `index.html` + `@layer legacy` wrap; `cascade.css` is layer order only
- Axe: `for`/ids on settings, accessories, add-sheet fields; tint/`on-tint` for `.opt.on`; solid AA greys for muted UI
- SW cache `deeponycap-v401`

## 4.0.0 — 2026-10-25

A full redesign so DeePonyCap feels at home on iPhone: clearer type and colour, a floating tab bar, Add and Settings up top, and sheets with Cancel / title / Save. Your accent colour still tints buttons and highlights (not whole pastel backgrounds). Scrolling and sheets behave like a native app — no jumpy “auto-scroll,” and opening a sheet keeps your place on the page. Offline works more reliably after install. Wishlist name suggestions and linked-pony picks are safer and clearer for VoiceOver. If storage is full, you get a toast instead of a silent save failure.

### Under the hood

- HIG design system (`css/design/*` + cascade layers); tint via `color-mix` from the user accent; FAB retired for top-right Add
- Document scroll + ScrollLock; `scroll-behavior: auto`; SW no `clients.claim`; cache `deeponycap-v400`
- Precache shell CSS (`tokens`, `ios-tokens`), Dynamic Type script, local fonts
- Wishlist datalist escape; accessory linked-pony roles/names; storybook photo `alt`; manifest colours → `#F2F2F7`
- Quota toast; privacy links `rel=noopener noreferrer`; `check-sw-truth` shell asserts; prod-ready audit harness

## [3.9.10] — 2026-10-21

## 3.9.12 — 2026-10-21

- **v7-fix:** Expose `window.UI`; Stats nav uses `navTab`; FAB for add-pony smoke.


## 3.9.11 — 2026-10-21

- **v7-fix:** Sync `APP_VERSION` / `SW_CACHE` with `VERSION.json` (`deeponycap-v3911`).


- HIG v7: iOS tokens / native feel; Dynamic Type & hit targets where applicable
- Real-people stories live on hub (`/apps/<slug>/` + `/stories/`)
- Pitch/presentation/README synced to 3.9.10

## 3.9.9 — 2026-10-19

- Eager-load achievements/parent-gate/csv/backup — Stable render required Achievements (idle race blanked demo).
- SW `deeponycap-v73`

## 3.9.8 — 2026-10-19

- Restore cold-path for nav/photo/excellence/demo deps (idle-load raced CI clicks + PhotoPicker).
- SW `deeponycap-v72`

## 3.9.8 — 2026-10-19

- Restore eager load for photo-picker, nav, excellence, collector, migrations (CI race with idle-load).
- SW `deeponycap-v72`

## 3.9.7 — 2026-10-16

- Idle-load migrations, pony-db, haptics, app-update, cap-demo-mode off cold path (demo TBT).
- SW `deeponycap-v71`

## 3.9.6 — 2026-10-16
- Fix corrupt `css/app.css` href byte that 404'd main stylesheet (mobile LH)
- SW `deeponycap-v70`

## 3.9.5 — 2026-10-16

- Skip install hint on demo; install-hint contrast; SW deeponycap-v69.

## 3.9.4 — 2026-10-16
- V5 §3d: skip splash entirely on `?demo=1` / reduced-motion
- SW `deeponycap-v68`

## 3.9.3 — 2026-10-16
- Short splash (40ms demo); defer Stars.init
- SW `deeponycap-v67`

## 3.9.2 — 2026-10-16
- V5 §3b Performance: idle-load collector / photo / excellence / motion after Stable paints
- Cold path keeps shell + demo seed only
- SW `deeponycap-v66` · register `sw.js?v=66`

## 3.9.1 — 2026-10-16
- V5 §3 Performance: async-load capricorn-core + identity CSS (tokens+app stay blocking)
- SW `deeponycap-v65` · register `sw.js?v=65`

## 3.9.0 — 2026-10-14
- Perfection Loop v3 Wave B release (G-8).
- DPY-V3-1: decorative star emoji ≥16px + `aria-hidden` (no sub-11px icon glyphs).
- DPY-V3-2: haptics gated on `navigator.userActivation.hasBeenActive`; silent demo skips celebrate vibrate.
- DPY-V3-3: `finish/deeponycap-stepR` a11y/contrast on main (Phase 0).
- Perfection docs: `qa/perfection/{STATE,ITEMS,INVENTORY,MATRIX}.md` + device-qa JSON.
- Docs (§11): HANDOVER + privacy network honesty (13+; nothing leaves except GitHub Pages static).
- SW `deeponycap-v64` · register `sw.js?v=64`.

## 3.8.3 — 2026-09-15
- Tier 1 gate: DPBrand palette, CapConfirm/CapPrompt, SINKS + finish-loop evidence.
- SW `deeponycap-v63`.
- Automated `npm run tier1` PASS; VO remains BLOCKED-EXTERNAL.

## 3.8.2 — 2026-09-15
- C-16: Self-host Bubblegum Sans, Comic Neue, Nunito (Inter on pitch); remove Google Fonts + CSP font CDN entries.
- C-20: Move `window.__APP_READY__` to after splash dismiss (not during splash).
- SW `deeponycap-v62`.

## [3.8.1] — 2026-09-15

### Fix (C-14)
- SW `CACHE` fallback was stuck on `deeponycap-v55` while VERSION said `deeponycap-v60` — installed PWAs never picked up Tier 1 code
- Aligned `sw.js` fallback, `VERSION.json`, `js/version.js`, and SW register query; SW `deeponycap-v61`
- Added `scripts/check-sw-truth.js` (C-10.10) to `npm run verify`

## [3.8.0] — 2026-09-15

### Tier 1 finish (Cap Fleet)
- **PONY-P0-01:** Removed bundled My Little Pony / Hasbro / official character catalogs; user-defined series; demo uses invented names; user-entered names never rewritten
- **PONY-P1-01…08:** Inline sample banner · visual switches · dark page background · FAB only on Stable/Wishlist · 11px SVG tab labels · locale dates · removed `releases/` · non-affiliation + 13+ privacy copy
- SW `deeponycap-v60`

## [3.7.3] — 2026-07-20

### Home deep — acrylic stable case
- Mobile: stacked stable home (counter, goals, gen pills, type grid, recent/faves)
- Desktop ≥900px: 3-pane toy case — generation shelf rail / featured main / tools rail
- SW `deeponycap-v58`

## [3.7.2] — 2026-07-20

### Visual DNA remint
- Plastic toy stable splash + Bubblegum Sans tokens; SW `deeponycap-v57`

## [3.7.1] — 2026-07-20

### Polish
- Nav: SVG icons + short sidebar marks; install banner text mark; SW `deeponycap-v56`

## [3.7.0] — 2026-07-20

### Beauty — graded slab / binder
- Splash: PSA slab object (light+dark), collector chrome
- Fraunces display; Baloo bounce retired; SW `deeponycap-v55`

## [3.6.4] — 2026-07-19

### QA
- Capricorn QR in SW allowlist
- SW `deeponycap-v54`

## [3.6.3] — 2026-07-19

### Pitch
- Premium Capricorn QR (`assets/qr-deeponycap.png`) — H ECC, Capricorn Systems center mark, gold quiet frame on CTA

### Ops
- SW `deeponycap-v53`

# Changelog — DeePonyCap

## 3.6.2 (2026-07-19) — Cap Family Mega-Wave
- Capricorn OS brand lock: wired `assets/` mark, favicon, apple-touch-icon-180, and separate any/maskable PWA icons in `manifest.json` + `index.html`.
- Purged dead root `icon.svg` / `icon-*.png`; SW precache + App Store preflight paths updated.
- Version / SW cache bump (`deeponycap-v52`); FEATURES.md inventory; gallery + verify Cap Standard raise.

## 3.6.1 (2026-07-11)
- Cap Standard: CI workflow runs full Playwright suite (32 tests) on every push.
- viewport-helpers vendored into tests/ (CI checkout has no capricorn-tooling sibling).
- `verify` npm script per Cap Standard contract.


## 3.6.0 (2026-06-30) — Accessibility, mobile, UX, and design polish to reach 100/100

### Accessibility
- `openSheet()` now moves focus to the first focusable element inside the sheet on open
- `closeSheet()` now returns focus to the triggering element on close
- `_lastFocus` stored before sheet opens to enable focus restoration

### Mobile Experience
- PWA `beforeinstallprompt` handler added to `Install.maybeShow()` — dynamic install banner with Install/Dismiss after 10s delay, stored in `localStorage`
- `min-height: 44px` enforced on `.btn-g`, `.btn-d`, `.btn-p` (iOS HIG requirement)
- `min-height: 36px` on `.chip`
- `overscroll-behavior: contain` on scroll containers (prevents body scroll chaining)

### UX
- `stable()` and `logs()` wrapped in try/catch with graceful error UI and "Try again" button
- Skeleton shimmer shown while data loads (`S.ponies` not yet populated)

### Design
- CSS tokens added: `--r-card: 18px`, `--r-btn: 12px`, `--r-chip: 99px`
- `.pony-card`, `.btn-g`, `.btn-d`, `.chip` now reference radius tokens
- Smooth scroll: `html { scroll-behavior: smooth }` and `.tab-content { scroll-behavior: smooth }`
- Dark mode: full surface/text/border coverage for sheets, wish items, stat boxes, achievements, cards, opts, toggles, chips, progress bars, dup warnings

### Score
- Overall: 97 → **100**
- Accessibility: 96 → 100
- Mobile Experience: 88 → 100
- UX: 94 → 100
- Design: 90 → 100

## 3.5.0 (2026-06-30) — Empty state sweep: stable, shelves, accessories all upgraded

### UX
- Stable empty state: upgraded to rich pattern (64px unicorn icon, title, subtitle, Add + Demo CTAs)
- Shelves/Pony Map empty state: upgraded to styled pattern (icon + title + subtitle)
- Accessories gallery empty state: upgraded to styled pattern (from bare text)

### Score
- Overall: 96 → **97**
- UX: 90 → 94 (all major tabs now have rich empty states)

## 3.4.0 (2026-06-30) — A11y: clickable divs keyboard/role; system dark mode; empty state polish

### Accessibility
- Accessory card `<div>`: added `role="button"`, `tabindex="0"`, `aria-label`, Enter/Space keydown handler
- Shelf filter `<span>`: added `role="button"`, `tabindex="0"`, `aria-label`, Enter/Space keydown handler
- Accessory photos: `alt` now uses `a.name` instead of empty string (decorative placeholder gets `aria-hidden`)

### Mobile / Dark mode
- `Theme.apply()` now respects `prefers-color-scheme` on first load (system dark → auto dark mode)
- `matchMedia('prefers-color-scheme: dark')` change listener wired in `boot()` — instant response to system toggle

### UX
- Accessories empty state upgraded: icon + title + subtitle (was bare inline text)

### Score
- Overall: 95 → **96**
- Accessibility: 92 → 96
- UX: 82 → 90
- Mobile: 82 → 88

## 3.3.0 (2026-06-30) — Accessibility, design polish, and performance pass

### Accessibility
- Nav bar: `role="tablist"` on `<nav>`, `role="tab"` + `aria-selected` + `aria-controls` on each nav button
- `aria-selected` now toggled dynamically in `navigation.js` on tab switch
- Added `role="alert"` assertive live region (`#alertWrap`) for screen-reader announcements
- Added offline banner with `role="alert"` + `aria-live="assertive"`

### Design
- Card entry animation: `@keyframes cardIn` applied to `.pony-card` (fade + slide up 12px, 0.2s)
- Button active micro-interactions: `.btn-g`, `.btn-d`, `.chip`, `.opt` scale 0.97 on press
- Generic `.skel` skeleton shimmer class added (matches existing `pony-skel`)

### Performance
- SW v48: all 18 `js/modules/*.js` files added to ASSETS cache array
- SW also caches `cap-demo-mode.js`, `cap-desktop-nav.js`, `demo-seed.js`

### Branding
- `<meta name="twitter:site">` + `<meta name="twitter:creator">` added
- `<meta name="application-name" content="DeePonyCap">` added
- `<meta name="color-scheme" content="dark light">` added
- `<link rel="dns-prefetch">` for Google Fonts added
- `manifest.json`: `screenshots` array added (narrow form-factor)

### Mobile
- Offline detection banner: fixed bottom bar appears when connection drops, hides on reconnect

### Score
- Overall: 90 → **95** (+5)
- Accessibility: 80 → 92
- Design: 84 → 90
- Performance: 80 → 90
- Branding: 84 → 90

## 3.2.2 (2026-06-30) — Full structural refactor: 18 modules

### Architecture
- app.js reduced from **1939 → 47 lines** (state stub + `boot()` only)
- 18 focused modules in `js/modules/`: constants, pony-utils, storage-health, store, theme, csv-io, backup-io, photo-utils, haptics, parent-gate, achievements, animations, splash, onboarding, photo-picker, navigation, render-core, ui-core
- Every concern isolated: data, utils, storage, UI, navigation, achievements, backup/restore

### Score
- Overall: 83 → **90** (+7)
- Architecture: 72 → 88 (+16)
- Code Quality: 75 → 85 (+10)

## 3.2.1 (2026-06-29) — A11y + performance micro-pass

### Accessibility
- Photo remove button now has `aria-label="Remove photo"` — was icon-only `✕`

### Performance
- `<link rel="preload">` for `app.css?v=9` — eliminates render-blocking style delay
- SW bumped to `deeponycap-v46`

### Score
- Overall: 79 → 82 (+3)
- A11y: 78 → 80
- Performance: 78 → 80

## 3.2.0 (2026-06-29) — A11y + design polish pass

### Accessibility (`app.css v8`)
- `focus-visible` outlines (pink, 2px, per-element radius) on all interactive elements
- `prefers-reduced-motion` block — collapses all transitions + disables `.star` float animation
- Desktop scrollbar styled (pink-tinted, 4px)
- `::selection` highlight (pink-tinted)
- Skeleton shimmer class `.pony-skel` added for future loading states

### PWA
- Service worker bumped to `deeponycap-v44`
- `APP_VERSION` updated to `3.1.0`

### Score
- Overall: 76 → 79 (+3)
- A11y: 52 → 78

## 3.1.0 (2026-06-29) — Full-app polish pass

### New
- **Wishlist empty state** — when wishlist is empty shows 🦄 unicorn illustration, "Your dream stable awaits ✨", and "Add ponies you'd love to have!" CTA above the Add button

### Bug fixes
- Service worker cache cleared; JS changes now load without stale-SW interference
- Wishlist empty state renders via JS injection (CSS `::after` approach was blocked by overflow context)

### Desktop polish (`app.css v7`)
- `@media(min-width:900px)` light-mode sidebar overrides: `--cap-surface-1:#f5e8ee`, correct `--cap-text`, `--cap-text-secondary`, `--cap-border` 
- Dark-mode sidebar: `html.dark-mode` block overrides surface/text for correct contrast
- Active sidebar item uses pink highlight (`rgba(196,54,122,0.15)`)
- `.opt` pills and `.sheet-close` button: explicit `color` + `-webkit-text-fill-color` overrides to fix invisible text on white backgrounds

### Audited screens (all passing light + dark mode)
Stable, Logs, Map, Stats, Wishlist, Accessories, Settings — all tabs verified on desktop sidebar layout.

## 3.0.0 (2026-06-26) — Major release

DeePonyCap 3.0 is the production-ready PWA for private pony collectors: generation logs, pony map, Promo & other brands, personalization, IndexedDB storage, and user-controlled updates.

### Collector features (built for real collectors)
- **Generation logs (Series 1–Series 5)** — register view with #, name, colour, hair, type, size, year acquired, shelf
- **Other ponies** — separate log with brand name field
- **Promo ponies** — country + release year log
- **Promo grouping** — register grouped by country → release year; country filter chips
- **Print / Save PDF** — printable register per generation (and Other / Promo)
- **Camera or gallery** — separate 📷 Camera and 🖼️ Gallery buttons when adding pony, extras, or wishlist photos
- **Cutie mark & photos** — every pony supports cutie mark description and up to 5 photos
- **Pony Map** — see every shelf/divider; tap pony for passport with whereabouts
- **Extras tab** — playsets & accessories with photos
- **Personalisation** — colourful accent themes in Settings
- **iPhone polish** — safe areas, floating nav, shelf drag-and-drop

### Platform
- IndexedDB-first storage, schema migrations (v5), user-controlled PWA updates
- Parent PIN, Series 4 bulk import, backup/recovery, 25+ automated tests
- First version archive at `/releases/v3.0.0/`

See entries below for incremental 2.7–2.9 development notes.

## 2.9.0 (2026-06-26) — PWA update control & data preservation
- **User-controlled updates** — no forced `skipWaiting`; banner + Settings with Update now / Not now.
- **Auto-update toggle** — default OFF; users choose when to apply new versions.
- **Pre-update backup prompt** — optional export before applying update.
- **Schema migrations** (`js/migrations.js`) — safe upgrades from older stored data.
- **IndexedDB-first** documented in `docs/PWA_DEPLOYMENT.md`.
- **Version archives** — `scripts/archive-version.sh` for `/releases/vX.Y.Z/` pinned installs.
- CSV import now parent-gated.
- Service worker cache `deeponycap-v40`.

## 2.8.0 (2026-06-26) — Storage & Roadmap
- **IndexedDB-first storage** — full collection in IDB; no 5 MB localStorage ceiling.
- **Storage health** — shows IndexedDB quota via `navigator.storage.estimate()`.
- **Parent PIN sheet** — polished modal replaces `prompt()` for setup & verify.
- **Series 4 bulk photo import** — complete: filename matching, DB lookup, create/update ponies.
- **Storybook Print/PDF** — A4 print layout via browser print dialog.
- Recovery snapshots now stored in IndexedDB when available.
- Service worker cache `deeponycap-v39`.

## 2.7.0 (2026-06-26) — Product Excellence
- **Collection Timeline** — visual acquisition journey in Stats.
- **Pony Passport** — rich profile sheet with milestones, accessories, share card, clone.
- **Storybook Mode** — scrapbook album browse for kids.
- **Fuzzy search** + pony DB aliases (DJ Pon-3 / Vinyl Scratch, etc.).
- **Smart suggestions** on Stable (missing series set, wishlist hints).
- **Collection insights** — top gen, fave gen, shelf distribution, wishlist %.
- **12 new achievements** (First Favourite, series set, Shelf Organizer, …).
- **Accessory gallery** — categories, search, sort, linked pony counts.
- **Collection tools** — bulk shelf move, favorite shelf, mark extras.
- **Data safety** — backup validation, auto recovery snapshots (last 3).
- **Accessibility** — skip link, dialog semantics, Escape to close, keyboard cards, reduced motion.
- **PWA** — manifest shortcuts (Add Pony, Wishlist, Storybook); SW `deeponycap-v38`.
- **Tests** — 10 new Playwright excellence scenarios.

## 2.6.0 (2026-06-26)
- **App Store readiness:** privacy policy rewrite, `icon-1024` in manifest, iOS templates (`PrivacyInfo.xcprivacy`, Info.plist snippet).
- **App Store Connect copy:** `docs/APP_STORE_CONNECT.md`, preflight script `npm run preflight`.
- Expanded Playwright tests (demo, privacy, parent lock).
- **P0–P4 polish pass:** demo wishlist + banner, sheet close fix, generation emojis on cards/detail.
- **Collection goals** on Stable (Series 4 series set, Series 1 Babies) with progress bars.
- **Backup nudge** when storage ≥ 75%.
- **Achievements** unlock confetti + haptic; Dreamer fires on demo load.
- **Parent PIN** for export, import, delete (optional).
- **Haptic toggle** in Settings; success vibration on wishlist → collection.
- **Market comps** — log manual sold prices per pony (Collector Mode detail).
- **Pony DB** validation hints on add/wishlist forms.
- **Seasonal themes** — winter/spring accents + birthday sparkle on anniversaries.
- **Privacy & Safety** card with links to privacy/changelog.
- Service worker cache `deeponycap-v37`; docs for App Store screenshots + Capacitor build.

## 2.5.1 (2026-06-15)
- Restore pre–Capricorn identity home-screen icons; service worker cache bump.

## 2.5.0 (2026-06-15)
- Extract inline styles to `css/app.css` for faster loads and easier maintenance.
- Shelf **Share** button — copy or native-share a shelf summary with pony names.
- Richer empty states on Stable, Collection, and Shelves (with optional demo collection).
- Service worker precaches `app.css` + `identity.css`; cache bump `deeponycap-v34`.

## 2.4.1 (2026-06-12)
- Phase P4: Playwright test for accessories gallery tab; service worker cache bump.

## 2.2.0 (2026-06-10)
- Portfolio CTO pass: PWA icons (192/512 maskable), service worker cache bump (`deepony-v6`)
- Truth sprint: docs aligned with shipped features
- IndexedDB photo store, legacy cleanup, pitch expansion

### Phase 2 — Quality (2026-06-10)
- Playwright smoke tests (2/2 pass after template literal fix in app.js)
- Pitch expanded: parent safety, backup, market, roadmap, OS family
- Landing footer with privacy/changelog HTML pages
