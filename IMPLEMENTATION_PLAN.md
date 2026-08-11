# PNK Constructions — Implementation Plan (Phase by Phase)

**Author:** Senior Software Architect
**Executor:** Full-Stack Developer (Devine AI / GLM)
**Date:** 10 August 2026
**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind v4 · motion (Framer Motion) · lucide-react

---

## How to use this document
- Work **strictly top-to-bottom**: finish and get sign-off on a phase before starting the next.
- **Phase 0 (Application Shell) is mandatory first** — every page depends on the primitives and data layer it creates.
- Then build **one page at a time in site order**: Home → Services → Projects → Process → About → Contact.
- Within each page, build **section by section, top to bottom** (order given per phase).
- Each phase has a **Definition of Done (DoD)**. Do not mark complete until every DoD item passes.
- Anything marked 🔴 **DECISION** needs the owner's answer before that item can be finished. Do not fabricate — leave a clearly-marked `TODO(owner)` and continue.
- **Never invent facts, projects, testimonials, logos, or statistics.** If unverified, hide the block behind a flag rather than shipping a false claim.

---

## Guiding architecture decisions (apply throughout)

1. **Single Source of Truth (SoT) for all content.** Create a typed data layer under `content/`. No business fact, stat, service, project, FAQ, or testimonial may be hardcoded inside a component again. Components render data; they don't own it.
2. **Extract shared primitives before building pages.** Five page heroes and dozens of section headers are ~95% duplicated. Consolidate into reusable components so every page is consistent and cheap to change.
3. **Server-capable deployment (not static export).** The lead-capture API route requires a server runtime (Vercel/Node). Keep `output: 'standalone'` only if the host supports it; otherwise remove it.
4. **Honesty over polish.** Every number and name must trace to an owner-approved fact. A smaller true site beats an impressive false one — especially for ₹crore buyers who verify.
5. **Progressive delivery.** Each page must be independently shippable and pass its DoD (responsive + accessible + real content + no placeholder images).

---

## 🔴 DECISIONS NEEDED FROM OWNER (unblock these early)

These gate multiple phases. Collect answers during Phase 0.

- **D1 — Lead destination:** Where must a contact/intake submission go? (Recommended: email to owner + append to a Google Sheet + WhatsApp notification. Alternatives: CRM/Zoho/HubSpot.) *Gates Phase 6.*
- **D2 — Real media:** Are real project photos, the office photo, and site images available? How many projects can be shown truthfully? *Gates Phases 1, 3.*
- **D3 — Canonical business facts (fill the SoT):** exact registered address, the ONE phone number, business hours, years in business, verified Google rating + review count, and the honest project count. *Gates Phase 0 data layer + all pages.*
- **D4 — Scope of services:** Does PNK actually deliver the "Smart Infrastructure / IoT" and "Structural Audit" offerings, and the "Royal ₹2,800/sqft" tier? Trim anything not truly offered. *Gates Phases 2, 1.*
- **D5 — Domains:** Confirm the final primary domain and that both legacy domains can be pointed with 301s. *Gates Phase 7.*

---

# PHASE 0 — Application Shell & Foundations
*Nothing renders a real page until this exists. Build in this order.*

### 0.1 Project hygiene
- Remove dead **`@google/genai`** dependency, the `GEMINI_API_KEY` from `.env.example`/README, and `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API` from `metadata.json` (nothing uses them). *Or* decide to build a real AI feature later — for now, remove.
- Add **`react-hook-form`** + **`zod`** (deps currently have `@hookform/resolvers` dangling with no peer).
- In `next.config.ts`, plan to **re-enable** `eslint.ignoreDuringBuilds` → `false` and `typescript.ignoreBuildErrors` → `false`. Fix errors as you build; the build must be clean by end of Phase 6.
- Fill `metadata.json` `name`/`description`.

### 0.2 Design system (formalize in `app/globals.css`)
- Tokens already exist (`carbon #09131C`, `limestone`, `bronze #B38D5C`, `olive`, `slate`, `concrete`). Document them and add: a **type scale**, spacing rhythm, and a **`prefers-reduced-motion`** utility that disables the heavy `motion` animations.
- Standardize focus-visible rings (already partly in `button.tsx`) site-wide.
- Note: two different "near-black" values are used (`carbon #09131C` vs literal `#121212`/`#1A1A1A` in heroes). **Consolidate to tokens.**

### 0.3 Shared primitives (`components/ui/` + `components/shared/`)
Build and unit-verify these before any page:
- **`<PageHero>`** — parametrized (eyebrow, title, italic accent, blurb, stats[], image, floatingBadge). Replaces ServicesHero, ProjectsHero, ProcessHero, AboutHero, ContactHero (all currently duplicated).
- **`<SectionHeading>`** / **`<Eyebrow>`** — the bronze `— LABEL` + light heading with Playfair italic accent, used ~20 times.
- **`<StatGroup>`** — the `value / label / desc` trio.
- **`<Section>`** wrapper — standard vertical padding + container + optional grid background.
- **`motion` presets** — shared `fadeUp`, `viewport` config; respect reduced-motion.

### 0.4 Content/data layer (`content/`) — the SoT
Create typed modules (plain TS is fine; upgrade to a CMS later if the owner wants self-editing):
- `content/company.ts` — name, legal name, NAP (address/phone/email), hours, socials, **verified stats** (years, rating, reviewCount, projectCount), service areas. *(Fill from D3.)*
- `content/services.ts` · `content/projects.ts` · `content/process.ts` · `content/faqs.ts` · `content/testimonials.ts`.
- **Reconcile all conflicting numbers here once** (see table below). Every component imports from here.

### 0.5 Global SEO & metadata infrastructure
- `metadataBase`, default title template, and default OG in `app/layout.tsx`.
- `app/opengraph-image.tsx` (or static), `app/icon.png` / favicon, `app/robots.ts`, `app/sitemap.ts`.
- **`LocalBusiness` + `AggregateRating` JSON-LD** injected in the shell from `content/company.ts`.

### 0.6 Shell chrome
- **Navbar** — fine structurally; add `aria-current` for active link, ensure keyboard focus order, verify the scroll/`isOpen` state combos.
- **Footer** — 🔴 fix `/privacy` and `/terms` (they 404 today; either build in Phase 7 or hide links until then). Drive address/phone from SoT.
- **MobileStickyBar** — drive number from SoT.
- **Add a skip-to-content link**; give **`not-found.tsx`, `error.tsx`, `global-error.tsx`** real PNK branding (currently unstyled Next defaults).

### ✅ Phase 0 DoD
- `npm run build` passes with ESLint + TS checks **on**.
- Every route shows branded Navbar/Footer/MobileBar + styled 404/error.
- All shell text pulls from `content/company.ts` (change the phone once → changes everywhere).
- JSON-LD validates (Rich Results Test); sitemap + robots resolve.
- Lighthouse a11y ≥ 90 on a shell-only page.

### 📋 Data reconciliation table (fix once in the SoT, then delete the contradictions)
| Fact | Conflicting values found | Action |
|---|---|---|
| Project count | 300+ (Home) · 50+ (Projects/Metrics) | Owner-verified single number |
| Google rating | 4.7 (Home) · 4.9 (About) | Use the real GBP rating |
| Review count | 620 (Home) · 600+ (About) | Use the real GBP count |
| Process steps | 6 (Home ExecutionJourney) · 7 (Process page) | One canonical process |
| Sq.ft built | 1M+ (Projects) | Verify or remove |
| Hours | Mon–Sat (site) · Mon–Sun (live) | Confirm |
| "Materials Trusted By" logos | UltraTech/Ramco/Nagarjuna/JSW | Reframe as "Materials We Use" or remove (no endorsement claim) |

---

# PHASE 1 — Home Page (`app/page.tsx`)
*Build section by section, top → bottom. Refactor each to consume the SoT + primitives.*

1. **HeroSplit** — add the page's single **`<h1>`** (currently two `<h2>`s, no h1). Verify the clip-path split works on mobile/touch (hover states don't exist on touch). Plan real residential/commercial imagery. Reduced-motion fallback.
2. **CredibilityBanner** — stats from SoT; reconcile "300+". 🔴 Resolve the brand-logo marquee (D4) — reframe or remove.
3. **PhilosophySection** — content solid; minor polish, wire CTA.
4. **PlanningSection** — real service imagery; confirm `#residential/#commercial/...` deep-links resolve on Services (Phase 2).
5. **ProjectCollage** — 🔴 replace fabricated projects with owner-approved real work (D2); share the SAME project data as the Projects page (dedupe the two divergent lists).
6. **CostCalculator** — 🔴 confirm tiers/rates (D4); keep WhatsApp hand-off; add "indicative only" disclaimer; make the range slider keyboard/`aria` accessible.
7. **ExecutionJourney** — collapse into the ONE canonical process (align 6 vs 7 steps with Process page).
8. **QualityBanner** — real detail image.
9. **TestimonialSection** — surface **real Google reviews** (name + rating), link the GBP; drop the single anonymous quote.
10. **LocalPresence** — 🔴 confirm HQ address; embed the real Google Map + GBP link; real office photo (fix the bare `maps.google.com` "Directions" link).
11. **CallToAction** — verify both buttons route to `/contact`.

### ✅ Phase 1 DoD
Home has exactly one `<h1>`; zero `picsum`/placeholder images; all numbers from SoT; responsive at 375/768/1280; reduced-motion respected; all links resolve; Lighthouse (perf/a11y/SEO) ≥ 90.

---

# PHASE 2 — Services Page (`app/services/page.tsx`)
Order: **ServicesHero → CoreCapabilities → SpecializedOfferings → ServiceStandards → CallToAction**
- **ServicesHero** → refactor onto `<PageHero>`. Reconcile "03+ sectors / 100% in-house" with SoT.
- **CoreCapabilities** — real imagery; **add the anchor IDs** (`#residential`, `#commercial`, `#renovation`, `#specialised`) that Home/Nav deep-link to (they currently have no targets).
- **SpecializedOfferings** — 🔴 D4: keep only services PNK truly provides (IoT/Smart Infra/Structural Audits are strong claims — verify or cut).
- **ServiceStandards / CallToAction** — real image, wire CTA.

### ✅ DoD
All hero duplication removed via `<PageHero>`; every deep-link anchor resolves; only verified services listed; DoD baseline (responsive/a11y/no placeholders/links).

---

# PHASE 3 — Projects Page (`app/projects/page.tsx`)  🔴 gated on D2 (real media)
Order: **ProjectsHero → ProjectMetrics → ProjectGallery → CallToAction**
- **ProjectMetrics** — reconcile 50+/1M+ with Home's 300+ (SoT).
- **ProjectGallery** — replace fabricated projects **and fabricated client quotes** with real, owner-approved case studies; share project data with Home's ProjectCollage. If few real projects exist, design for a smaller honest set (e.g. 3–6) rather than padding.
- Consider category filtering only once real volume justifies it.

### ✅ DoD
Every project + quote is real and owner-approved; shared data source with Home; no placeholder imagery; DoD baseline.

---

# PHASE 4 — Process Page (`app/process/page.tsx`)
Order: **ProcessHero → ProcessSteps → ProcessPrinciples → ProcessFAQ → CallToAction**
- Make **ProcessSteps** the canonical process; Home's ExecutionJourney must mirror it.
- **ProcessFAQ** — add **`FAQPage` JSON-LD** (strong SEO win; content already well-written).

### ✅ DoD
One canonical process across the site; FAQ schema validates; DoD baseline.

---

# PHASE 5 — About Page (`app/about/page.tsx`)
Order: **AboutHero → AboutStory → AboutPrinciples → CallToAction**
- **AboutStory** — 🔴 add the real founder/owner narrative and the genuine Narasapur-2006 → Hyderabad journey.
- **AboutPrinciples** — 🔴 fix the **4.9** rating (Home says 4.7 — pick the real one). Consider adding real trust proof the live sites lacked: GST/registration, team, credentials.

### ✅ DoD
Rating consistent with SoT; story is real; any credential shown is verifiable; DoD baseline.

---

# PHASE 6 — Contact Page + Lead Backend (`app/contact/page.tsx`)  🔴 gated on D1
*The revenue path. Highest priority once shell + pages exist.*
Order: **ContactHero → ContactFormSection → ContactInfo → CallToAction**
- **ContactFormSection** — today it only calls `setState` and falsely says *"securely logged."* Build for real:
  - Validation via `react-hook-form` + `zod`.
  - **`app/api/lead/route.ts`** server handler → deliver per D1 (email + Google Sheet + WhatsApp notify recommended).
  - Spam protection (honeypot + rate limit; optionally Turnstile).
  - Honest success/error states; remove the false copy until delivery is real.
  - Persist/notify with the phone/area/timeline fields already in the form.
- **Wire the same backend** to the Home **CostCalculator** hand-off and any other CTA that should capture a lead.
- **ContactInfo** — replace the fake map image with a real embed; confirm address/hours from SoT.

### ✅ DoD
A live test submission arrives at the owner's inbox/sheet/WhatsApp; validation + spam protection work; no false confirmation copy; build is clean with strict TS/ESLint.

---

# PHASE 7 — Legal, Analytics, Media, Redirects & Launch
- **Legal:** build `/privacy` + `/terms` (DPDP-aware — the site collects lead PII); unhide footer links.
- **Analytics:** GA4 + explicit events for **call clicks, WhatsApp clicks, form submits, calculator use**; optional Meta Pixel.
- **Media pipeline:** replace **every** remaining `picsum` image with optimized, self-hosted assets; descriptive alt text; correct `next/image` `sizes`/priority; drop `picsum.photos` from `next.config` remotePatterns.
- **Redirects:** 301 from both legacy domains (`pnkgroupofconstructions.com`, `pnkconstructions.co.in`) to the new canonical URLs (the core promise to the owner). Map old URLs → new equivalents.
- **Performance & a11y:** LCP pass on the heavy heroes; full keyboard/contrast audit; cross-browser + real-device QA.
- **Launch:** deploy, domain cutover, submit sitemap to Search Console, verify GBP link, confirm JSON-LD live.

### ✅ DoD
Legal pages live; analytics firing; zero placeholder images; 301s verified; Lighthouse ≥ 90 across the board on key pages; Search Console clean.

---

## Suggested sequencing summary
| Phase | Deliverable | Hard dependency |
|---|---|---|
| 0 | Shell, primitives, data layer, SEO infra | D3 (facts) |
| 1 | Home | Phase 0, D2/D4 |
| 2 | Services | Phase 0, D4 |
| 3 | Projects | Phase 0, **D2** |
| 4 | Process | Phase 0 |
| 5 | About | Phase 0, D3 |
| 6 | Contact + lead backend | Phase 0, **D1** |
| 7 | Legal, analytics, media, redirects, launch | All, **D5** |

*Phases 2–5 can be parallelized by section once Phase 0 primitives exist, but review/sign-off remains one page at a time.*

---
*End of plan. Awaiting owner decisions D1–D5 to lock Phase 0.*
