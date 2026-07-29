# Inkwell conversion and audit report

# 1. Source analysis

## Original architecture

The supplied archive is a vanilla multi-page application with no package manifest or build system. It consists of seven HTML entry points, one global stylesheet, route-specific stylesheets, section-specific homepage styles, browser JavaScript, a small set of bundled JPG assets, and design/research notes.

Runtime entry points:

- `index.html` — seven-scene home/product tour plus footer.
- `search.html` — catalogue search, facets, sorting, pagination, suggestions, and story cards.
- `detail.html` — one title, separate manga/anime records, score, status controls, description, themes, and similar-title navigation.
- `auth.html` — login, signup, forgot-password, OAuth, and post-auth return handling.
- `reset-password.html` — password recovery completion.
- `library.html` and `social.html` — navigation-only placeholders in the supplied source.

The original production source is approximately 6,235 lines of HTML, 48,580 lines of CSS, and 33,018 lines of JavaScript, excluding the notes directory.

## Pages and sections

### Home (`index.html`)

1. Sticky global navigation.
2. Hero with a database-driven rotating/tilting story card.
3. “A rating tells you nothing” scrollytelling sequence for quotes, moments, characters, notes, and a long reflection.
4. Search/save/library demonstration with filters, status selection, and rating controls.
5. “Same story. Different souls.” comparison journey with cover rain, two readers, saved layers, and long-form reflections.
6. “Social, on your terms” three-act product demonstration: control, identity, and discovery.
7. FAQ accordion.
8. Final CTA.
9. Multi-column footer.

### Search (`search.html`)

- Intro and combobox-style search field.
- Desktop filter panel and mobile drawer.
- Format, subformat, demographic, genre, tag, and minimum-score filters.
- Custom sort and page-size selects.
- Loading, error, empty, and result states.
- Search suggestions, active-filter chips, pagination, and story-card template.

### Detail (`detail.html`)

- Loading/error states.
- Hero cover, title identity, score, genres, and classification.
- Separate manga/anime status controls.
- Native dialog for status changes.
- Overview and media tabs.
- Story description, themes, and similar-title CTA.

### Authentication

- Login, signup, forgot-password, password-strength, OAuth, and reset-password flows.
- Supabase session handling and safe return URLs.

## Existing functionality

- Supabase catalogue reads from the `manga` table and public cover storage.
- Search normalization, relevance ranking, filters, sorting, pagination, URL-state synchronization, and suggestions.
- Detail normalization that keeps manga and anime records separate.
- Per-format library status stored in `localStorage` on the detail page.
- Supabase email/password, OAuth, password reset, and session return handling.
- Dynamic homepage story data with fallback content where supplied.
- Keyboard-aware FAQ controls, modal behavior, custom selects, and filter drawer behavior.

## Animations and interactions

The home page uses GSAP 3.13, ScrollTrigger, and ScrollToPlugin to coordinate a pinned seven-scene master timeline on large desktop viewports. Each complex scene also exposes or consumes a section-specific timeline API. Native CSS transitions and keyframes handle hover, focus, card movement, glows, shadows, and reduced-motion fallbacks.

Other interactions include:

- Pointer-based hero-card tilt and glare.
- Timed featured-story rotation.
- Scroll-scrubbed quote, moment, character, note, and reflection choreography.
- Cover rain and merge/split transitions.
- Social product-state transitions and simulated application views.
- FAQ single-open accordion with Arrow/Home/End keyboard movement.
- Pointer glow and ripple feedback.
- Search drawer, custom selects, suggestions, active filters, and pagination.
- Detail tabs and a native status dialog.

## Responsive behavior

The CSS contains extensive breakpoints from 370px through wide desktop, plus viewport-height conditions for the pinned journey. The desktop master journey activates only at approximately 1100px wide, 700px tall, and when reduced motion is not requested. Smaller screens fall back to normal document flow. The source also contains `prefers-reduced-motion`, `forced-colors`, higher-contrast, coarse-pointer, and hover-capability handling.

## Assets and fonts

Bundled assets are the Vagabond cover, eight Vagabond moment images, and six character images under `img/section2/`.

Catalogue covers shown in the search, detail, social, and rotating hero screenshots are not bundled; they are resolved from Supabase public storage at runtime.

Typography uses Google-hosted Inter and Newsreader. Icons use the Tabler Icons webfont CDN. GSAP and Supabase are loaded from CDNs in the original project.

## Reusable React component candidates

- Shared site header and footer.
- Home journey shell and each of the seven major scenes.
- Search content and reusable story-card template.
- Detail content, media tabs, status controls, and dialog.
- Auth navigation and auth views.
- Small compatibility helpers for body classes and ordered script loading.

## Client-side boundaries

The static page structures can remain Server Components. Browser-only behavior is isolated to the smallest practical bridge components:

- Ordered loading of the existing high-risk GSAP/Supabase controllers.
- Route-specific body class/data-attribute management.

The preserved controllers remain browser code because they use DOM measurements, `window`, `document`, GSAP, `localStorage`, Supabase, pointer events, observers, and timers.

## Missing or broken references in the supplied source

- `library.html` and `social.html` reference `index.js`, which is not included.
- Several pages link to missing `login.html` and `signup.html` files.
- The notes propose vendored GSAP files, but the vendor directory is absent.
- The two navigation-only placeholder pages contain no product implementation.
- Catalogue/search/detail/social cover imagery depends on a live Supabase project and network access.
- No package manifest, lockfile, test suite, or build configuration was supplied.

The Next.js conversion adds redirects for every legacy `.html` route, maps missing login/signup URLs to `/auth`, and provides transparent placeholder routes for the two pages that contained no implementation. It does not invent a missing library/social backend.

## Source/reference-image comparison

The supplied screenshots appear to be captures of this same source build: typography, color tokens, section order, card geometry, navigation, social V22 states, search catalogue, detail tabs, and status dialog correspond directly to the HTML/CSS/JavaScript. The screenshots show specific runtime states rather than separate page designs.

The screenshots are desktop-only, roughly 1908–1919px wide. Mobile behavior therefore follows the source CSS rather than an independently supplied mobile reference. Dynamic catalogue covers and text depend on the live Supabase data matching the captured state.

---

# 2. Conversion plan

## Routing

| Vanilla entry | Next.js route | Notes |
|---|---|---|
| `index.html` | `/` | Seven-scene product journey |
| `search.html` | `/search` | Query parameters preserved |
| `detail.html?id=…` | `/detail?id=…` | Query parameters preserved |
| `auth.html` | `/auth` | Login/signup/forgot modes |
| `reset-password.html` | `/reset-password` | Supabase recovery completion |
| `library.html` | `/library` | Source was navigation-only; clearly marked preview route |
| `social.html` | `/social` | Source was navigation-only; clearly marked preview route |

`next.config.ts` redirects legacy `.html`, `login.html`, and `signup.html` URLs so existing controller-generated links remain functional.

## Component plan

- `SiteHeader` and route-specific/shared footers.
- `HomeJourney` plus one component per major home scene.
- `SearchPageContent` and `StoryCardTemplate`.
- `DetailPageContent`.
- Auth and reset navigation/content components.
- `BodyClass` for route-specific body selectors.
- `LegacyScriptLoader` as an ordered migration bridge for the original interaction controllers.

## Server/client boundaries

All content and route components are Server Components by default. Only `BodyClass` and `LegacyScriptLoader` use `"use client"`. This keeps the React shell server-renderable while preserving browser-only animation, storage, and Supabase behavior.

## Styling strategy

The original CSS is retained because it is the visual source of truth and contains extensive, tightly coupled animation states. The stylesheet order matches the original page composition. A later audit stage recommends route-level CSS splitting and consolidation, but those changes are intentionally not mixed into the initial fidelity conversion.

## Asset handling

- Bundled JPG files are copied to `public/img/section2/` without alteration.
- Dynamic catalogue covers continue to use Supabase public storage.
- CSS backgrounds remain CSS backgrounds.
- Existing `<img>` behavior is preserved where animation scripts depend on direct element mutation.
- Inter, Newsreader, and Tabler Icons remain externally hosted to avoid substituting visually different fonts/icons.

## Interaction strategy

The exact GSAP and DOM-heavy controllers are preserved behind a narrow compatibility component because rewriting 33,000 lines of tightly sequenced interaction code in the same change would create a high regression risk. Static HTML is converted to typed JSX and split by route/section. The audit documents a staged path to replace the compatibility layer with native React state, hooks, and route-level client components.

Full-page anchors are retained in the shared header so each legacy controller initializes once per route, matching the original multi-page lifecycle.

## Proposed project structure

```text
.eslintrc.json
.gitignore
PROJECT_REPORT.md
README.md
app/auth/page.tsx
app/detail/page.tsx
app/globals.css
app/layout.tsx
app/library/page.tsx
app/page.tsx
app/reset-password/page.tsx
app/search/page.tsx
app/social/page.tsx
components/auth/AuthNav.tsx
components/auth/AuthPageContent.tsx
components/auth/ResetNav.tsx
components/auth/ResetPageContent.tsx
components/detail/DetailPageContent.tsx
components/home/FaqSection.tsx
components/home/FinalCtaSection.tsx
components/home/HeroSection.tsx
components/home/HomeJourney.tsx
components/home/LibraryFlowSection.tsx
components/home/RatingSection.tsx
components/home/SharedStorySection.tsx
components/home/SocialCinemaSection.tsx
components/layout/DetailFooter.tsx
components/layout/SearchFooter.tsx
components/layout/SiteFooter.tsx
components/layout/SiteHeader.tsx
components/legacy/BodyClass.tsx
components/legacy/LegacyScriptLoader.tsx
components/search/SearchPageContent.tsx
components/search/StoryCardTemplate.tsx
docs/audit.md
docs/behavior-mapping.md
docs/conversion-plan.md
docs/project-tree.txt
docs/source-analysis.md
docs/validation-log.txt
docs/validation.md
docs/visual-verification.md
next-env.d.ts
next.config.ts
package.json
public/img/section2/Kanemaki Jisai.jpg
public/img/section2/Kojiro Sasaki.jpg
public/img/section2/Matahachi Honiden.jpg
public/img/section2/Musashi Miyamoto.jpg
public/img/section2/Otsu.jpg
public/img/section2/Takuan Soho.jpg
public/img/section2/vagabond-cover.jpg
public/img/section2/vagabond-moment-1.jpg
public/img/section2/vagabond-moment-2.jpg
public/img/section2/vagabond-moment-3.jpg
public/img/section2/vagabond-moment-4.jpg
public/img/section2/vagabond-moment-5.jpg
public/img/section2/vagabond-moment-6.jpg
public/img/section2/vagabond-moment-7.jpg
public/img/section2/vagabond-moment-8.jpg
public/javaScript/Auth/auth.js
public/javaScript/Auth/reset-password.js
public/javaScript/Auth/supabaseClient.js
public/javaScript/Detail/detail-data.js
public/javaScript/Detail/detail-dom.js
public/javaScript/Detail/detail-library.js
public/javaScript/Detail/detail-render.js
public/javaScript/Detail/detail.js
public/javaScript/Home/changeCardSection1.js
public/javaScript/Home/footer.js
public/javaScript/Home/homeScroll.js
public/javaScript/Home/section-1.js
public/javaScript/Home/section-2.js
public/javaScript/Home/section-3.js
public/javaScript/Home/section-4.js
public/javaScript/Home/section-5.js
public/javaScript/Home/section-6.js
public/javaScript/Home/section-7.js
public/javaScript/Search/search-data.js
public/javaScript/Search/search-render.js
public/javaScript/Search/search-selects.js
public/javaScript/Search/search.js
styles/auth.css
styles/detail-library.css
styles/detail.css
styles/home/footer.css
styles/home/homeScroll.css
styles/home/section-1.css
styles/home/section-2.css
styles/home/section-3.css
styles/home/section-4.css
styles/home/section-5.css
styles/home/section-6.css
styles/home/section-7.css
styles/search.css
styles/style.css
tsconfig.json
types/styles.ts
```

## Conversion sequence completed

1. Inspected all HTML, CSS, JavaScript, assets, external dependencies, and notes.
2. Mapped each screenshot state to the source section/controller that produces it.
3. Converted page markup to JSX without `dangerouslySetInnerHTML`.
4. Split the home page and route content into meaningful components.
5. Added App Router routes, metadata, shared layout, and legacy redirects.
6. Preserved exact CSS ordering and bundled assets.
7. Added the smallest client compatibility boundaries required for the existing controllers.
8. Fixed the malformed first-line comment in the supplied Supabase client, which otherwise failed JavaScript parsing.
9. Ran static syntax, stylesheet, structure, and asset-reference validation.
10. Produced a separate audit rather than mixing risky refactors into the fidelity conversion.

---

# 3. Behavior mapping

| Original behavior | Original location | React/Next.js implementation | New file |
|---|---|---|---|
| Sticky primary navigation | Every HTML page | Shared server-rendered header with route-active state | `components/layout/SiteHeader.tsx` |
| Legacy `.html` navigation | HTML and controller strings | Redirect mapping that preserves query parameters | `next.config.ts` |
| Seven-scene pinned journey | `Home/homeScroll.js` | Same ordered controller loaded after React hydration | `app/page.tsx`, `components/legacy/LegacyScriptLoader.tsx` |
| Hero text/card layout | `index.html` section 1 | JSX section component | `components/home/HeroSection.tsx` |
| Hero card tilt/glare | `Home/section-1.js` | Preserved browser controller | `public/javaScript/Home/section-1.js` |
| Featured story rotation | `Home/changeCardSection1.js` | Preserved Supabase/controller logic | `public/javaScript/Home/changeCardSection1.js` |
| Rating-to-saved-layers sequence | `index.html` section 2, `Home/section-2.js` | JSX scene plus preserved master timeline API | `components/home/RatingSection.tsx`, `public/javaScript/Home/section-2.js` |
| Search/save/library demonstration | `index.html` section 3, `Home/section-3.js` | JSX scene plus preserved demo state/controller | `components/home/LibraryFlowSection.tsx`, `public/javaScript/Home/section-3.js` |
| Two-reader comparison journey | `index.html` section 4, `Home/section-4.js` | JSX scene plus preserved cover/reader timelines | `components/home/SharedStorySection.tsx`, `public/javaScript/Home/section-4.js` |
| Social control/identity/discovery demo | `index.html` section 5, `Home/section-5.js` | JSX source scene plus preserved V22 product-state controller | `components/home/SocialCinemaSection.tsx`, `public/javaScript/Home/section-5.js` |
| FAQ accordion and keyboard controls | `Home/section-6.js` | JSX FAQ plus preserved accessible controller | `components/home/FaqSection.tsx`, `public/javaScript/Home/section-6.js` |
| Final CTA glow/ripple | `Home/section-7.js` | JSX CTA plus preserved pointer/ripple controller | `components/home/FinalCtaSection.tsx`, `public/javaScript/Home/section-7.js` |
| Footer current year/reveal | `Home/footer.js` | Shared JSX footer plus preserved reveal | `components/layout/SiteFooter.tsx`, `public/javaScript/Home/footer.js` |
| Search suggestions and URL state | `Search/search.js` | Route JSX plus ES-module controller | `app/search/page.tsx`, `public/javaScript/Search/search.js` |
| Catalogue normalization/ranking/filtering | `Search/search-data.js` | Preserved module | `public/javaScript/Search/search-data.js` |
| Result-card rendering | `search.html` template, `Search/search-render.js` | JSX `<template>` plus preserved renderer | `components/search/StoryCardTemplate.tsx`, `public/javaScript/Search/search-render.js` |
| Custom selects and filter drawer | `Search/search-selects.js`, `Search/search.js` | Preserved route controller | `public/javaScript/Search/search-selects.js`, `public/javaScript/Search/search.js` |
| Detail loading/normalization | `Detail/detail-data.js`, `Detail/detail.js` | JSX route plus preserved modules | `app/detail/page.tsx`, `public/javaScript/Detail/*` |
| Manga/anime tabs | `Detail/detail-render.js` | Preserved event/render logic against JSX IDs | `components/detail/DetailPageContent.tsx`, `public/javaScript/Detail/detail-render.js` |
| Per-format status dialog/local storage | `Detail/detail-library.js` | Preserved native dialog and storage controller | `public/javaScript/Detail/detail-library.js` |
| Login/signup/forgot/OAuth | `Auth/auth.js` | JSX auth views plus preserved Supabase controller | `app/auth/page.tsx`, `components/auth/*`, `public/javaScript/Auth/auth.js` |
| Password reset completion | `Auth/reset-password.js` | JSX reset form plus preserved controller | `app/reset-password/page.tsx`, `public/javaScript/Auth/reset-password.js` |
| Route-specific body selectors | HTML body classes | Small client effect with cleanup | `components/legacy/BodyClass.tsx` |

---

# 4. Visual verification

## Reference coverage

All 34 supplied desktop screenshots were treated as visual requirements. They map to these source states:

- Hero and rotating story card.
- Section 2 heading, quote grid, expanded moments, collapsing moments, characters, notes, and full reflection.
- Section 3 empty and populated library states.
- Section 4 intro, floating covers, two-card convergence, shared-story card, reader quote comparison, moment comparison, long reflection modal, and focused thought view.
- Section 5 public/private sharing, profile identity, following activity, and theme search.
- FAQ, final CTA, and footer.
- Search all-results, filtered-results, lower result grid, and pagination.
- Detail hero, status dialog, format overview, anime tab, story copy, and themes.

## Why the conversion matches

- The exact semantic structure, IDs, class names, data attributes, text, and DOM ordering were retained in JSX.
- The exact CSS files and order were retained.
- The exact GSAP/Supabase controllers were retained and loaded in their original required order.
- Bundled images were copied byte-for-byte.
- Dynamic covers continue to resolve through the same Supabase bucket logic.
- The sticky navigation, desktop master timeline, z-index layers, glows, gradients, shadows, borders, radii, spacing, and active states therefore use the same source rules as the captures.

An automated ID-parity check found no missing IDs across the home, search, detail, auth, and reset page conversions. Local script, CSS, ES-module import, and bundled-image references also resolve.

## Responsive coverage

No mobile screenshot was supplied. The conversion preserves the original media queries rather than inventing a new mobile design. The source includes normal-flow fallbacks below the desktop journey threshold, mobile filter-drawer rules, smaller typography/card layouts, coarse-pointer behavior, and reduced-motion alternatives.

## Verification limitation

A production Next.js browser render could not be launched in this environment because the configured npm registry returned 404 for required packages. Visual parity is therefore grounded in exact DOM/CSS/controller preservation and structural validation, not a fresh compiled screenshot diff. Dynamic Supabase/CDN content also requires network access at runtime.

---

# 5. Complete codebase audit

## Executive summary

**Current architecture:** Next.js App Router and TypeScript page composition, with Server Components for static markup and two small Client Components that preserve the original browser controllers. Seven routes are present. Search, detail, auth, and the home journey still depend on 22 legacy JavaScript modules under `public/javaScript/`.

**Main styling approach:** one global CSS entry imports 48,569 lines of original global, route, and scene CSS. Inter/Newsreader and Tabler Icons remain CDN-hosted.

**Main sources of unnecessary complexity:** appended generations of section CSS, runtime DOM reconstruction that duplicates JSX, repeated Supabase configuration/normalization, globally loaded route CSS, oversized static components, and the temporary legacy-controller bridge.

**Estimated reduction opportunity:** approximately 18,000–29,000 runtime source lines after a careful three-stage refactor. The largest opportunity is Section 5 CSS/JavaScript and duplicated search/detail data utilities. This estimate excludes generated build output and does not assume code golf.

**Highest-risk areas:** the seven-scene GSAP master timeline, Section 4/5 state choreography, detail data normalization, auth/session redirects, and any change that alters DOM IDs/classes consumed by legacy controllers.

## Findings

| Priority | File or area | Finding | Evidence | Recommended change | Estimated lines removed | Risk |
|---|---|---|---|---|---:|---|
| P0 | `public/javaScript/Home/section-5.js:11-16, 688-1230, 1233-2208`; `components/home/SocialCinemaSection.tsx` | React owns a large static Section 5 tree while the controller explicitly rebuilds Acts 2 and 3 at runtime. This duplicates markup and creates two owners for the same DOM. | The controller comment states that it rebuilds the existing HTML; the JSX component is 1,130 lines and the controller is 3,189 lines. | Port Section 5 state to one React client feature with data-driven views and a GSAP hook, or make the JSX skeleton minimal until the port is complete. | 1,500–2,600 | High |
| P0 | `components/legacy/LegacyScriptLoader.tsx:7-34`; all `public/javaScript/**` | The compatibility loader preserves behavior but is not a final React architecture. Scripts persist globally, depend on full-page navigation, and do not expose teardown contracts. | Header links intentionally force document reloads; legacy files total 33,018 lines. | Migrate feature-by-feature to route-local client components/hooks with explicit setup/cleanup. Keep the bridge only for unported scenes. | 6,000–10,000 | High |
| P0 | `styles/home/section-5.css` | The file contains many appended “authoritative” versions (V9 through V22) and 345 repeated selector occurrences. | Version blocks begin around lines 2264, 4206, 5815, 7241, 7553, 8106, 8936, 9658, 10378, 11131, and 12041. | Freeze the V22 DOM, compute the winning cascade, and replace historical override layers with one canonical stylesheet and tokens. | 5,000–8,000 | Medium |
| P1 | `styles/home/section-4.css`, `section-3.css`, `section-2.css`, `section-1.css` | Repeated selectors and appended final-pass overrides make cascade ownership difficult. | Rough duplicate-selector counts: 131, 74, 83, and 29 respectively. | Consolidate one scene at a time using screenshot regression tests; retain media/reduced-motion variants. | 2,500–4,500 | Medium |
| P1 | `app/layout.tsx:3-17` | Every route imports every stylesheet, so home animation CSS, search CSS, detail CSS, and auth CSS are all shipped globally. | Fourteen route-specific stylesheets are imported by the root layout. | Create route groups/nested layouts and load home, search, detail, and auth CSS only where needed; keep only tokens/navbar primitives global. | 0 source lines; substantial CSS payload reduction | Medium |
| P1 | `public/javaScript/Search/search-data.js:5-90`; `Detail/detail-data.js:5-24`; `Auth/supabaseClient.js:8-35`; four home modules | Supabase URL/key/table/bucket configuration is repeated in seven files. | Same public URL, publishable key, table, bucket, and cover folder appear repeatedly. | Add one typed browser config/client module using `NEXT_PUBLIC_*` environment variables and shared cover URL helpers. | 100–180 | Medium |
| P1 | `public/javaScript/Search/search-data.js`; `public/javaScript/Detail/detail-data.js` | Search and detail independently implement normalization, label formatting, scores, values, media-type inference, and timeout helpers. | Both modules contain similarly named score/format/normalize/timeout helpers and overlapping media vocabulary. | Extract tested pure catalogue normalizers/types into `lib/catalogue/`; import from both features. | 450–750 | Medium |
| P1 | `components/home/SharedStorySection.tsx` | One 3,277-line component contains several independently meaningful reader/layer/reflection scenes. | It is almost half of all TSX lines. | Split by stable responsibilities—shared card, reader panel, layer panels, reflection dialog—without changing IDs or DOM nesting consumed by GSAP. | Little net reduction; large maintainability gain | Medium |
| P2 | `components/home/SocialCinemaSection.tsx`, `SharedStorySection.tsx`, other generated JSX | Formatting preserves many whitespace-only text nodes, increasing file size and review noise. | Generated markup often uses multi-line text nodes for a few words. | Run a JSX formatter/codemod that removes insignificant whitespace while snapshot-checking rendered text. | 800–1,300 | Low |
| P2 | Generated home/auth/footer anchors | Many links still target `.html` and rely on redirect compatibility. | Controllers and converted JSX intentionally preserve old URLs. | Change static JSX links to direct App Router paths; retain redirects only for controller-generated and external legacy URLs. | 0–20 | Low |
| P2 | `styles/style.css:1`; `styles/auth.css:1` | Google font imports are duplicated and remain render-blocking external CSS imports. | Both import Inter/Newsreader. | Centralize one font load; later evaluate `next/font/google` if the deployment build can access Google Fonts. | 1–2 | Low |
| P2 | `app/library/page.tsx`, `app/social/page.tsx` | These are honest preview routes because the source pages had no implementation. | Supplied `library.html` and `social.html` were navigation-only and referenced missing `index.js`. | Define product requirements/backend before implementing. Do not infer behavior from the home mockups alone. | N/A | High |
| P2 | Package/configuration | No lockfile or tests were supplied/generated because package installation was unavailable. | Registry returned 404 before dependency resolution. | Generate a lockfile in a normal networked environment; add smoke tests for routes, search filters, detail modal, auth mode switching, reduced motion, and home journey stops. | N/A | Low |

## Stage 1: safe cleanup

- Direct static links to App Router routes where controllers do not generate them.
- Remove insignificant JSX whitespace.
- Centralize duplicate font import.
- Add lockfile, formatting, and smoke-test configuration.
- Confirm and remove unused CSS selectors with coverage from every journey state.

Estimated scope: 12–20 files changed, 100–250 lines added, 900–1,500 lines removed, net reduction 700–1,300 lines. Risk: Low. Required checks: lint, full typecheck, build, route smoke tests, screenshot checks at desktop/mobile/reduced motion.

## Stage 2: reuse and consolidation

- Shared Supabase config/client and cover URL helper.
- Shared catalogue types, normalization, score formatting, and timeout utilities.
- Route-level CSS loading.
- Split the largest JSX components along existing feature boundaries.
- Consolidate Section 1–4 CSS overrides one section at a time.

Estimated scope: 25–40 files changed, 700–1,200 lines added, 4,000–7,000 lines removed, net reduction 3,000–5,800 lines. Risk: Medium. Required checks: unit tests for pure normalizers, URL-state tests, localStorage migration tests, auth redirect tests, screenshot diffs, keyboard and reduced-motion checks.

## Stage 3: architectural improvements

- Replace legacy Search, Detail, Auth, and then Home DOM controllers with feature-local React client components/hooks.
- Replace Section 5 runtime HTML reconstruction with React state and data arrays.
- Preserve GSAP only for choreography that materially benefits from it; expose explicit timeline setup/cleanup hooks.
- Collapse historical Section 5 CSS generations into one V22 stylesheet.
- Restore client-side navigation after every route has reliable teardown/reinitialization.

Estimated scope: 35–60 files changed, 4,000–7,000 lines added, 18,000–28,000 lines removed, net reduction 12,000–23,000 lines. Risk: High. Required checks: comprehensive visual regression at all 34 reference states, mobile/tablet checks, reduced motion, keyboard/dialog tests, Supabase integration tests, auth/session tests, no hydration warnings, and performance profiling.

## Audit conclusion

The current conversion prioritizes fidelity and working behavior over an unsafe one-shot rewrite. The highest-value next step is not component micro-splitting; it is establishing screenshot/integration tests, then removing duplicate CSS generations and moving one controller family at a time into React. Public APIs, DOM hooks, Supabase data shape, auth redirects, accessibility states, and GSAP timing labels should remain stable until each replacement is verified.

---

# 6. Validation results

## Commands and checks completed

| Check | Result |
|---|---|
| JavaScript syntax | **Passed.** All 22 files under `public/javaScript/` passed `node --check`. The malformed first comment in `Auth/supabaseClient.js` was corrected before this check. |
| CSS syntax | **Passed.** All 14 source stylesheets plus `app/globals.css` parsed successfully with PostCSS. |
| TS/TSX syntax | **Passed with local framework stubs.** Global TypeScript 5.8.3 parsed all route/components/types files. |
| Static reference integrity | **Passed.** CSS imports, local route script paths, relative ES-module imports, and bundled image references resolve. |
| DOM ID parity | **Passed.** Home, search, detail, auth, and reset conversions retained every original ID. |
| Route/link compatibility | **Reviewed.** Legacy `.html`, login, and signup routes are covered by `next.config.ts` redirects. |
| Responsive/reduced-motion source review | **Passed as source review.** Existing media queries and accessibility fallbacks are preserved. |

## Commands not completed

`npm install`, `npm run lint`, `npm run typecheck`, and `npm run build` could not be completed because this environment’s configured npm registry returned HTTP 404 for required packages, beginning with `@types/node`. No `node_modules` or lockfile was produced.

The TS/TSX stub check verifies syntax, but it is not a substitute for full Next.js/React type checking. A compiled browser run was also unavailable, so console errors, hydration warnings, live Supabase requests, and pixel-diff screenshots remain to be checked in a networked development environment.

## Recommended local validation

```bash
npm install
npm run lint
npm run typecheck
npm run build
npm run dev
```

Then manually verify:

- `/`, `/search`, `/detail?id=<valid Supabase id>`, `/auth`, and `/reset-password`.
- Every journey rail stop forward and backward.
- Reduced-motion and sub-1100px normal-flow modes.
- Search query/filter/sort/page URL synchronization.
- Detail manga/anime tabs and every status-dialog choice.
- Local-storage status persistence and legacy data migration.
- Login, signup, forgot-password, OAuth, recovery return, and safe `next` URLs.
- No horizontal overflow at 375, 768, 1024, 1440, and approximately 1915px widths.
