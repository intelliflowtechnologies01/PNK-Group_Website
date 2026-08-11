# PNK Home Page — Premium Enhancement Plan (Ordered)

**Author:** Senior Software Architect · **Executor:** Full-Stack Developer (Devine AI / GLM)
**Scope:** Elevate the Home page from "good AI-Studio layout" to a genuinely premium, high-craft experience, and add a **premium, animated, stable Services mega-dropdown**.
**Rule:** Execute top-to-bottom in the order below. Each task has a Definition of Done (DoD). No fabricated content — mark unverified data `TODO(owner)`.

> Depends on `IMPLEMENTATION_PLAN.md` Phase 0 primitives + `content/` data layer. Build those first; this plan consumes them.

---

## TASK 0 — Premium foundations (do first; everything inherits this)
The current design is clean but "flat." Premium comes from **consistent motion, depth, rhythm, and restraint**.

- **0.1 Motion standard.** One shared easing (`[0.16,1,0.3,1]`), one `fadeUp` variant, one viewport config, staggered children. Wrap in a `prefers-reduced-motion` guard (kill transforms, keep opacity).
- **0.2 Fluid typography.** Convert hero/heading sizes to `clamp()` so type scales smoothly (no jarring breakpoint jumps). Tighten tracking on display text.
- **0.3 Depth & texture.** Add a very subtle film-grain/noise overlay (2–4% opacity) and consistent soft shadows. This single touch reads as "premium print" vs "flat web."
- **0.4 Section rhythm.** Standardize vertical padding via the `<Section>` primitive; alternate limestone / white / carbon / olive backgrounds intentionally so the page has a *composed* cadence, not random dark blocks.
- **0.5 Color token cleanup.** Replace literal `#121212` / `#1A1A1A` / `#F7F7F6` scattered in components with tokens (`carbon`, etc.). One dark, one off-white — used consistently.
- **0.6 Scroll cue + smooth scroll.** Add a subtle hero scroll indicator; enable smooth in-page anchor scrolling.

**DoD:** All home sections use the shared motion + `<Section>`; reduced-motion verified; no literal hex colors left in home components; type scales fluidly 375→1440px.

---

## TASK 1 — Navbar: Premium Animated Services Mega-Dropdown ⭐ (headline deliverable)
*The navbar is the top of the page — build this first after foundations. Full spec in the section below.*

**DoD:** Hover **and** keyboard **and** touch all open/close correctly; **no flicker when moving cursor from "Services" into the panel**; closes on Escape/scroll/route-change; content driven from `content/services.ts`; mobile = accordion inside the existing full-screen menu; passes a11y (aria-expanded, roles, arrow-key nav).

---

## TASK 2 — HeroSplit (premium pass)
Currently distinctive (clip-path split) but has real gaps:
- **2.1 Add the single `<h1>`** (page has none today — two `<h2>`s). SEO + a11y critical.
- **2.2 Mobile behavior.** The diagonal clip-path split + hover logic **does not work on touch**. Design an explicit mobile layout: two stacked full-width panels (Residential / Commercial) that are tappable, no hover dependency.
- **2.3 Real imagery + Ken Burns.** Replace `picsum` with real residential/commercial photography; add slow scale drift (respect reduced-motion).
- **2.4 Micro-parallax** on the center "PNK · Est. 2006" badge and a soft entrance sequence (staged reveal already present — refine timing).
- **2.5 Scroll cue** at the bottom center.

**DoD:** One h1; elegant on mobile with no hover reliance; real images with graceful loading; reduced-motion safe.

---

## TASK 3 — CredibilityBanner (premium pass)
- **3.1 Animated count-up** for stats (16+, reviews, projects) triggered on scroll-in — a signature premium micro-interaction.
- **3.2 Resolve the fake logo marquee.** "Materials Trusted By: UltraTech/Ramco/JSW" implies endorsements. Reframe to **"Materials We Build With"** (honest) with real greyscale logos, or replace with a **certifications/association** strip. `TODO(owner)`.
- **3.3 Numbers from SoT** (fix 300+ vs 50+ contradiction).
- **3.4 Divider polish** — thin bronze hairline, better spacing rhythm.

**DoD:** Count-up animates once; no false endorsement; stats match SoT everywhere.

---

## TASK 4 — PhilosophySection (premium pass)
- **4.1 Scroll-linked progress line** — the vertical connector between the 3 features fills with bronze as you scroll (use `useScroll`/`scrollYProgress`).
- **4.2 Number reveal** — the large ghost "01/02/03" numerals slide/fade in.
- Keep the sticky-left / scrolling-right structure — it's already premium; just add the scroll-linked polish.

**DoD:** Progress line fills smoothly, tied to scroll; reduced-motion falls back to static.

---

## TASK 5 — PlanningSection → "Our Services" showcase (premium + ties to the dropdown)
This is the home's service preview. Since PNK offers **many** services, make this the honest on-page expression of the full taxonomy (the dropdown is the nav shortcut; this is the scannable showcase).
- **5.1 Drive from `content/services.ts`** (same SoT as the dropdown) so nav + home never diverge.
- **5.2 Consider expanding** the 4 pathways to show the grouped taxonomy (Construction / Design & Interiors / Specialized Civil) with the interactive sticky-image pattern retained.
- **5.3 Image transitions** — the blur-scale crossfade is good; refine to real imagery + preloading to avoid flashes.
- **5.4 Clear per-service CTA** deep-linking to the matching Services anchor (`/services#residential` etc. — ensure those anchors exist).

**DoD:** Home service list == dropdown list == Services page (one SoT); smooth image transitions; deep-links resolve.

---

## TASK 6 — ProjectCollage (premium pass)
- **6.1 Real, owner-approved projects** (remove fabricated "Jubilee Hills Residence" etc.); share data with the Projects page.
- **6.2 Image parallax** — subtle differential scroll speed on the offset images; refined hover (scale + overlay lift already present).
- **6.3 Ensure the overlapping content boxes don't collide on tablet** (test 768px — the absolute-positioned cards are risky).

**DoD:** Real projects; parallax smooth; no overlap/overflow at any breakpoint.

---

## TASK 7 — CostCalculator (premium pass)
- **7.1 Animated result transitions** — number rolls/counts when tier or area changes (spring).
- **7.2 Premium slider** — custom-styled track/thumb with bronze fill; **keyboard + `aria-valuenow/min/max`** accessibility.
- **7.3 Tier cards** — refined selected state, subtle elevation; confirm tiers/rates with owner (`TODO(owner)`); add "indicative estimate only" disclaimer.
- **7.4 Keep WhatsApp hand-off** (already good) — this is a strong conversion mechanic.

**DoD:** Result animates; slider fully keyboard-accessible; disclaimer present; WhatsApp deep-link pre-fills correctly.

---

## TASK 8 — ExecutionJourney (premium pass)
- **8.1 Scroll-linked center timeline draw** — the vertical line and node fills/activates as each phase enters view (signature premium timeline).
- **8.2 Align to the ONE canonical process** (home shows 6, Process page shows 7 — reconcile).
- **8.3 Real step imagery**, greyscale→color on hover retained.

**DoD:** Timeline animates on scroll; step count matches Process page; reduced-motion safe.

---

## TASK 9 — QualityBanner (premium pass)
- **9.1 Real detail image** (finishing/material macro shots read as craftsmanship).
- **9.2 Staggered feature reveal** (already present — refine); offset "Certified Standard" card polish.

**DoD:** Real imagery; balanced composition at all breakpoints.

---

## TASK 10 — TestimonialSection (premium pass — big trust win)
- **10.1 Surface REAL Google reviews** — name, star rating, Google glyph, and a "Read all 620 reviews" link to the actual GBP. The 4.7★/620-review profile is PNK's strongest asset and is currently wasted on one anonymous quote.
- **10.2 Multi-review carousel** with smooth crossfade + animated stars.
- **10.3 Review schema** (ties to SEO in the main plan).

**DoD:** ≥3 real reviews with attribution; GBP link works; anonymous placeholder removed.

---

## TASK 11 — LocalPresence (premium pass)
- **11.1 Real interactive Google Map embed** + working "Directions" to the actual GBP pin (currently a bare `maps.google.com`).
- **11.2 Confirm HQ address** (proposal vs live site differ) `TODO(owner)`; drive from SoT.
- **11.3 Animated service-area chips** (Tarnaka, ECIL, Kukatpally…) — subtle stagger; real office photo.

**DoD:** Real map + directions; address from SoT; chips animate in.

---

## TASK 12 — CallToAction (premium pass)
- **12.1 Refine** the "Required Parameters" card (already strong) — add a subtle bronze glow drift; ensure both buttons route to `/contact`.
- **12.2 Optional:** magnetic hover on the primary button (premium touch; keep subtle, reduced-motion safe).

**DoD:** Links resolve; interactions smooth; consistent with page motion standard.

---

# ⭐ SPEC — Premium Animated, Stable Services Mega-Dropdown

## Proposed service taxonomy (drives nav dropdown + home + Services page — verify with owner)
Grouped into 3 columns for the mega-menu:

**Column 1 — Construction**
- Residential Construction (Villas · Duplex · Independent Houses · Apartments)
- Commercial Construction (Offices · Retail · Mixed-use)
- Industrial Construction (Sheds · Warehouses)
- Turnkey / Design-to-Delivery

**Column 2 — Design & Interiors**
- Architecture Design
- Interior Design & Execution
- Home Renovation & Remodeling
- Structural Retrofit & Restoration

**Column 3 — Specialized Civil Works**
- Waterproofing
- Structural Glazing
- Heat Proofing
- Protective Coatings
- Dry Cladding
- All Types of Civil Contracts

> Source these from `content/services.ts`. Each item: `{ slug, label, shortDesc, icon, href }`. `TODO(owner)`: confirm which of these PNK actively delivers (per Decision D4).

## Layout / visual
- **Desktop:** a wide **mega-panel** (not a thin list) anchored under the "Services" nav item — 3 columns with bronze eyebrow category headers, each item = small lucide icon + label + one-line descriptor, hover accent (bronze left-border + text→bronze). Include a **4th "feature" tile** on the right: a small image + "Not sure where to start? → Book a consultation" CTA. This makes it feel designed, not just a menu.
- **Card styling:** white/limestone surface, soft shadow, thin border, `rounded` per system, subtle top bronze hairline. Matches the site's editorial aesthetic.

## Animation (framer-motion)
- Panel: `opacity 0→1`, `y -8→0`, `scale 0.98→1`, easing `[0.16,1,0.3,1]`, ~0.25s.
- Children: staggered reveal of columns/items (`staggerChildren: 0.03`).
- Trigger chevron: rotate 180° on open.
- Use **transform/opacity only** (GPU) — never animate `height` on the panel (causes jank). Mount/unmount via `AnimatePresence`.

## Stability engineering (the "stable / no-flicker" requirement) — critical
1. **Single controlled open state** with an **open delay ~80ms** (hover-intent) and a **close delay ~150ms**.
2. **No dead zone:** the panel must touch the trigger (no visual gap) **or** add an invisible "bridge" element / bottom padding on the trigger so the cursor never crosses empty space. Cancel the close-timer on panel `mouseenter`.
3. **One menu open at a time**; opening another nav dropdown closes this one.
4. **Close on:** Escape, route change (`usePathname` effect), outside click, and **on scroll** — because the navbar morphs shape/size on scroll (scrolled state shrinks to a pill). Either close on scroll or re-anchor the panel; do **not** let it detach/jump.
5. **No layout shift:** absolutely position (or portal) the panel; it must not push page content or affect the navbar's own morph animation. Decouple its state from the navbar's scrolled/`isOpen` transitions to avoid conflicting re-renders/flicker.
6. **Pointer vs touch:** disable hover-open on touch devices (`useIsMobile` / pointer media query) — touch uses tap-to-open.

## Accessibility
- Trigger: `aria-haspopup="menu"`, `aria-expanded`, `aria-controls`.
- Panel: `role="menu"`, items `role="menuitem"`; **Arrow keys** navigate, **Escape** closes and returns focus to trigger, **Tab** moves through then closes.
- Visible focus states on every item; respects reduced-motion (instant show/hide).

## Mobile
- No mega-panel. Inside the **existing full-screen mobile overlay**, "Services" becomes an **accordion**: tap → expands the grouped list (category headers + items) with a smooth height/opacity reveal; tap a service → navigate + close menu.

## DoD (dropdown)
- Opens on hover/focus/tap; **zero flicker** moving trigger→panel; closes on Esc/scroll/route-change/outside-click.
- Fully keyboard-operable; screen-reader announces expanded/collapsed.
- Content 100% from `content/services.ts`; desktop mega-panel + mobile accordion both correct; reduced-motion honored; no layout shift or navbar-morph conflict.

---

## Execution order (summary)
0. Premium foundations → 1. **Services mega-dropdown** → 2. Hero → 3. Credibility → 4. Philosophy → 5. Services showcase → 6. Projects → 7. Calculator → 8. Execution journey → 9. Quality → 10. Testimonials → 11. Local presence → 12. Final CTA.

*Build, verify DoD, get sign-off — one task at a time, top to bottom.*
