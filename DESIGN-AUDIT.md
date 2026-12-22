# DESIGN-AUDIT.md — SuperCloudServers.com Reference Audit

**Reference Site:** `http://localhost:5182/`  
**Reference Project Folder:** `D:\cel\supercloudserver`  
**Audit Date:** 2026-12-14  
**Scope:** Structure, design tokens, interactive logic, link/button audit, and SFTP adaptation classification (`[KEEP AS IS]`, `[ADAPT]`, `[REMOVE ELEMENT]`). No website files were modified during this audit.

---

## 1. Pages, Routes & Link / Button Verification

All 6 pages were opened in headless Chrome at `1440px` and `390px`, and every internal link, anchor, external link, and button was checked:

| Page | Route | View File | HTTP Status | Overflow (`1440px` / `390px`) | Links / Buttons |
|---|---|---|---|---|---|
| Cloud Server (Home) | `/` | `Views/Home/Index.cshtml` | 200 | `false` / `false` | 35 links / 44 buttons |
| Server Management | `/server-management` | `Views/Home/ServerManagement.cshtml` | 200 | `false` / `false` | 32 links / 20 buttons |
| Server Migration | `/server-migration` | `Views/Home/ServerMigration.cshtml` | 200 | `false` / `false` | 27 links / 22 buttons |
| Contact | `/contact` | `Views/Home/Contact.cshtml` | 200 | `false` / `false` | 23 links / 4 buttons |
| Privacy Policy | `/privacy` | `Views/Home/Privacy.cshtml` | 200 | `false` / `false` | 23 links / 3 buttons |
| Terms & Conditions | `/terms` | `Views/Home/Terms.cshtml` | 200 | `false` / `false` | 23 links / 3 buttons |

### Broken Links / Anchors Check
- **Internal routes:** `/`, `/server-management`, `/server-migration`, `/contact`, `/privacy`, `/terms` all returned `HTTP 200`.
- **In-page `#anchor` links:** **0 broken anchors** across all 6 pages.
- **External links (all `target="_blank"`):**
  - WhatsApp CTAs (`https://wa.me/917401666633?text=...`) on `/`, `/server-management`, `/server-migration` (page-specific encoded messages).
  - `24/7 Support` on `/contact` (`https://support.celexsa.com/`).
  - `CELEXSA` in footer & `Visit us` (`https://www.celexsa.com/`).
  - Footer `Super Suite` links (`supercloudservers.com`, `superftpservers.com`, `superlinuxservers.com`, `superwindowsservers.com`, `superemailservers.com`, `supermailservers.com`).
- **Telephone link:** `tel:+917401666633` in top announcement bar and Contact `Visit us` strip.

---

## 2. Screenshots Captured (`1440px` & `390px`)

Saved in `C:\Users\prasa\.gemini\antigravity\brain\1ae5beda-f305-45d0-9352-a5e1a7a8a625\scratch\ref-audit\`:
- `cloud-home-1440.png`, `cloud-home-390.png`
- `server-management-1440.png`, `server-management-390.png`
- `server-migration-1440.png`, `server-migration-390.png`
- `contact-1440.png`, `contact-390.png`
- `privacy-1440.png`, `privacy-390.png`
- `terms-1440.png`, `terms-390.png`

---

## 3. Design Tokens (`D:\cel\supercloudserver\wwwroot\css\site.css` & `_Layout.cshtml`)

### Typography
- **Font Family:** `'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif` (loaded via Google Fonts weights `300, 400, 500, 600, 700, 800`).
- **Base `html` / `body` size:** `15px`, `line-height: 1.6`, `font-weight: 400`.
- **Observed Heading Sizes & Weights (`1440px`):**
  - Hero `<h1>` (`.hero-title`): `48.75px` (`3.25rem`), weight `800`, `line-height: 1.15`, `letter-spacing: -0.03em`.
  - Section `<h2>`: `36px`, weight `800`, `letter-spacing: -0.02em`.
  - CTA Strip `<h2>`: `37.5px`, weight `300` (light display weight on dark/tinted strip).
  - Form Card `<h2>`: `30px`, weight `700`.
  - Contact `Visit us` `<h2>`: `26.25px`, weight `800`.
  - Legal `<h1>`: `37.5px`, weight `700`.
  - Footer Heading `<h5>`: `16px` (`1rem`), weight `700`.

### Colours
- **Core Palette:**
  - Deep Forest (dark hero/card surface): `#0F2622` (`--deep-forest`)
  - Rich Forest: `#1C3B32` (`--rich-forest`)
  - Deep Edge (top announcement bar): `#0A1B18` (`--deep-edge`)
  - Calculator Dark Surface: `#132D28` (`--calc-surface`)
  - Jade Green (primary accent / links): `#326F50` (`--jade-green`)
  - Bright Jade Glow: `#A8E4A0` (`--bright-jade-glow`)
  - Mint Highlight: `#B8F1A3` (`--mint-highlight`)
  - Jade CTA: `#99D88B` (`--jade-cta`)
  - Deep Ink (primary text): `#26342F` (`--deep-ink`)
  - Alpine Oat (light text on dark): `#F0E7DA` (`--alpine-oat`)
  - Soft Sage: `#DCE5DB` (`--soft-sage`)
  - Light Background A: `#E3EFE9` (`rgb(227, 239, 233)`) (`--light-bg-a`)
  - Light Background B: `#E7F0EA` (`rgb(231, 240, 234)`) (`--light-bg-b`)
  - Light Card Surface: `#F5F8F6` (`--light-card`)
  - Spec Surface: `#E8F0EC` (`--spec-surface`)
  - Featured Support Tint: `#EAF5E8` (`--featured-support`)
- **Borders:**
  - Light border: `rgba(50, 111, 80, 0.22)` (`--border-color`)
  - Dark border: `rgba(168, 228, 160, 0.24)` (`--border-dark`)
- **Gradients:**
  - Primary CTA button (`.btn-primary-scs`): `linear-gradient(180deg, #B8F1A3 0%, #99D88B 100%)`
  - Hero section (`.hero-section`): `radial-gradient(circle at 75% 44%, rgba(168, 228, 160, 0.24) 0%, rgba(168, 228, 160, 0.08) 34%, transparent 62%), radial-gradient(circle at 0% 100%, rgba(10, 27, 24, 0.85) 0%, transparent 45%), radial-gradient(circle at 100% 0%, rgba(10, 27, 24, 0.8) 0%, transparent 40%), linear-gradient(115deg, #0F2622 0%, #1C3B32 52%, #102923 100%)`
  - Visit Us Strip (`.visit-us-strip`): `radial-gradient(circle at 82% 22%, rgba(168, 228, 160, 0.16) 0%, transparent 55%), linear-gradient(115deg, #0F2622 0%, #1C3B32 58%, #326F50 100%)`
- **Shadows:**
  - Subtle: `0 2px 8px rgba(15, 38, 34, 0.06)`
  - Card: `0 12px 30px -10px rgba(15, 38, 34, 0.12), 0 4px 6px -2px rgba(15, 38, 34, 0.05)`
  - Elevated: `0 25px 50px -12px rgba(15, 38, 34, 0.28)`
  - Glow: `0 0 44px rgba(168, 228, 160, 0.28)`
  - Primary Button: `inset 0 1px 0 rgba(255, 255, 255, 0.45), 0 6px 18px rgba(153, 216, 139, 0.32)`

### Radii, Spacing & Layout
- **Container Max Width:** Bootstrap `.container` (`1320px` at `>=1400px`).
- **Border Radii:** `--radius-sm: 8px`, `--radius-md: 14px`, `--radius-lg: 20px`, `--radius-xl: 28px`, Pill buttons/badges: `50px` (`999px`).
- **Section Padding (observed at `1440px`):**
  - Hero: `63.75px` top / `60px` bottom (`4.25rem` / `4rem`)
  - Standard `.py-5` sections: `45px` top & bottom (`3rem` at `15px` root)
  - Pricing section (`.pricing-section`): `82.5px` top & bottom
  - Primary button padding: `0.75rem 1.75rem` (`11.25px 26.25px`)

---

## 4. Global Chrome (All Pages)

- **Top Announcement Bar** (`Views/Shared/_Layout.cshtml`, `.top-announcement`):
  - Left: 3 trust items (`Dedicated Hardware, Never Shared`, `30-Day Money-Back Guarantee`, `99.999% SLA`).
  - Right: `tel:+917401666633` (`24x7 Sales: +91 7401 6666 33`) + Currency switcher (`₹ INR` / `$ USD`).
  - **SFTP Tag:** `[REMOVE ELEMENT]` — Remove `30-Day Money-Back Guarantee`, `99.999% SLA`, and currency switcher (SFTP is INR-only with no SLA/money-back claims); keep or omit bar cleanly.
- **Sticky Navbar** (`Views/Shared/_Layout.cshtml`, `.scs-navbar`):
  - Brand lockup (icon + 2-line wordmark + `Powered by CELEXSA` badge), 4 centered nav links, 1 right pill CTA (`Get Started ->`), mobile collapse toggler.
  - **SFTP Tag:** `[ADAPT]` — Update nav links to SFTP Servers, Server Management, Server Migration, Contact.
- **Footer** (`Views/Shared/_Layout.cshtml`, `.scs-footer`):
  - 4-column grid: Brand + description, `Super Suite` (7 items), `Services` (2 items), `Resources` (5 items) + bottom copyright & `Powered by CELEXSA` link.
  - **SFTP Tag:** `[ADAPT]` — Adapt column links to Part I of `superftpservers-master-content.md` (no email/phone/address in footer).

---

## 5. Page-by-Page Strip Audit (Top to Bottom)

### Page 1: Cloud Server Home (`/`) — `Views/Home/Index.cshtml`

| # | Strip / ID | Section Pill / Badge | Heading Style | Layout & Interactive Elements | States | Built In | SFTP Tag |
|---|---|---|---|---|---|---|---|
| 1 | Hero (`#overview`) | `Dedicated Hardware, Never Shared` (`.hero-pill`) | `<h1>` `48.75px` wt `800` | 2-col: Left copy + CTA (`View Cloud Plans`) + 2-line trust bar; Right `.server-dashboard-card` + 3-step `.hero-banner-stepper` | Button hover lift, stepper item hover | `Index.cshtml` L11–115 | `[ADAPT]` — Replace right dashboard/cloud copy with SFTP hero & remove cloud-only trust items |
| 2 | Key Benefits (`#benefits`) | None | `<h2>` `36px` wt `800` | 3-col grid (`6` `.benefit-card` items, 2 rows of 3) | Card hover lift | `Index.cshtml` L117–210 | `[ADAPT]` — Adapt to 4 SFTP benefit cards |
| 3 | Plans & Pricing (`#plans`) | `Save 17% (2 Months Free)` | `<h2>` `36px` wt `800` | Platform tabs (`Linux` / `Windows`), Billing toggle (`Monthly` / `Yearly`), 3-col `.pricing-card` grid (`6` total, `3` visible per platform), 3 `.savings-chip` pills, `Buy Now` buttons | Active tab/toggle, card hover, focus ring | `Index.cshtml` L212–434 | `[ADAPT]` `[REMOVE ELEMENT]` — Keep 3-col pricing grid; remove Linux/Windows tabs, Monthly/Yearly toggle, and savings/discount chips |
| 4 | Calculator (`#calculator`) | `2 vCPUs` (live badge) | `<h2>` `36px` wt `800` | Split card: Platform tabs (`Linux` / `Windows`), `3` range sliders (CPU, RAM, Storage) + dark `.calc-summary` panel + `Deploy This Custom Config` button | Slider drag/track-click/keyboard, live price update | `Index.cshtml` L436–543 | `[ADAPT]` `[REMOVE ELEMENT]` — Adapt to 4 SFTP sliders reading `plans.json`; remove Linux/Windows tabs |
| 5 | Management Level (`#management`) | None | `<h2>` `36px` wt `800` | 2 tabs (`Server Management` / `Server Migration`), self-managed vs managed cards, 3 action buttons | Tab active/inactive, button hover | `Index.cshtml` L545–723 | `[ADAPT]` — Adapt to SFTP Security & Control / Connect in Minutes strips |
| 6 | Features (`#features`) | None | `<h2>` `36px` wt `800` | 3 tabs (`Security & Reliability`, `What Is Included`, `Who Is It For?`) with feature cards/lists | Tab active/inactive | `Index.cshtml` L725–1017 | `[ADAPT]` — Adapt to SFTP Features & Industries |
| 7 | Compare (`#compare`) | None | `<h2>` `36px` wt `800` | 2 tabs (`Linux or Windows?`, `Dedicated vs. Cloud Server`), 2 tables (`9x3`, `13x3`), 2 buttons (`Choose Linux Plan`, `Choose Windows Plan`) | Tab active/inactive | `Index.cshtml` L1019–1214 | `[ADAPT]` — Adapt to SFTP How It Works / Connect details (no Windows/Linux comparison) |
| 8 | FAQ (`#faq`) | None | `<h2>` `36px` wt `800` | Platform tabs (`Linux` / `Windows`), search input (`#faqSearch`), `5` `.faq-cat-pill` filter chips (`All FAQs`, `General`, `Plans & Billing`, `Technical`, `Security & Migration`), Bootstrap accordion | Search filter, active chip, accordion open/closed | `Index.cshtml` L1216–1286 | `[ADAPT]` — Keep accordion & optional category chips; use 29 SFTP FAQs from `faq-sftp.json` |
| 9 | Closing CTA Strip | None | `<h2>` `37.5px` wt `300` | Centered/split banner: `Ready to move to the cloud?` + 2 buttons (`Get in Touch`, `WhatsApp Us`) | Button hover/focus | `Index.cshtml` L1288–1309 | `[ADAPT]` — Use SFTP CTA copy & SFTP WhatsApp link |
| 10 | Enquiry Form (`#get-started`) | None | `<h2>` `30px` wt `700` | Platform tabs + `.form-card` (`FullName`, `Email`, `Phone`, `Company`, `Message`, `Consent` checkbox, `Get started` submit) | Focus ring, validation, AJAX feedback | `Index.cshtml` L1311–1450 | `[ADAPT]` `[REMOVE ELEMENT]` — Use `#sftp-enquiry` fields & exact C1 consent; remove Linux/Windows tabs |

---

### Page 2: Server Management (`/server-management`) — `Views/Home/ServerManagement.cshtml`

| # | Strip / ID | Section Pill / Badge | Heading Style | Layout & Interactive Elements | States | Built In | SFTP Tag |
|---|---|---|---|---|---|---|---|
| 1 | Hero (`#management-hero`) | `24x7 Managed Server Support` | `<h1>` `48.75px` wt `800` | 2-col hero + `Get a Management Plan` button | Hover/focus | `ServerManagement.cshtml` L11–116 | `[ADAPT]` `[REMOVE ELEMENT]` — Adapt to SFTP Management copy; remove `24x7` SLA badge wording |
| 2 | What Is It (`#what-is-it`) | None | `<h2>` `36px` wt `800` | Intro + 2 buttons (`View Support Levels`, `Request Free Audit`) | Hover/focus | `ServerManagement.cshtml` L118–188 | `[ADAPT]` `[REMOVE ELEMENT]` — Adapt to Management benefits; remove `Free Audit` claim |
| 3 | Responsibilities (`#responsibilities`) | None | `<h2>` `36px` wt `800` | Multi-card grid of managed tasks | Card hover | `ServerManagement.cshtml` L190–278 | `[ADAPT]` — Map to 10 SFTP Management capabilities |
| 4 | Support Levels (`#support-levels`) | None | `<h2>` `36px` wt `800` | `12x4` comparison table + 3 buttons (`Select Essential`, `Select Business`, `Select Complete`) | Button hover | `ServerManagement.cshtml` L280–396 | `[ADAPT]` `[REMOVE ELEMENT]` — Adapt to Self-Managed vs Managed Assistance; remove tiered plan names/prices |
| 5 | Who Is It For (`#who-is-it-for`) | None | `<h2>` `36px` wt `800` | 2 tabs (`Who Is It For?`, `Why Choose Us?`) + `4` cards | Tab active/inactive | `ServerManagement.cshtml` L398–554 | `[ADAPT]` — Adapt to Management 3-step process |
| 6 | Self vs Managed (`#self-vs-managed`) | None | `<h2>` `36px` wt `800` | `27x3` comparison table | Row hover | `ServerManagement.cshtml` L556–723 | `[ADAPT]` — Adapt to Self-Managed vs Managed Assistance cards |
| 7 | FAQ (`#management-faq`) | None | `<h2>` `36px` wt `800` | `#faqSearch` input + `5` filter chips + accordion | Search, active chip, open/closed | `ServerManagement.cshtml` L725–908 | `[ADAPT]` — Use 10 Management FAQs from `faq-management.json` |
| 8 | Closing CTA Strip | None | `<h2>` `37.5px` wt `300` | `Get in Touch` + `WhatsApp Us` | Hover/focus | `ServerManagement.cshtml` L910–930 | `[ADAPT]` — Use Management CTA copy & WhatsApp link |
| 9 | Enquiry Form (`#management-form`) | None | `<h2>` `30px` wt `700` | 9 inputs (`FullName`, `Email`, `Phone`, `Company`, `HostedWhere`, `SupportLevel`, `ProviderName`, `HelpNeeded`, `Consent`) + `Request a Callback` | Validation, AJAX feedback | `ServerManagement.cshtml` L932–1080 | `[ADAPT]` — Map to Part F8 `#management-enquiry` fields & C1 consent |

---

### Page 3: Server Migration (`/server-migration`) — `Views/Home/ServerMigration.cshtml`

| # | Strip / ID | Section Pill / Badge | Heading Style | Layout & Interactive Elements | States | Built In | SFTP Tag |
|---|---|---|---|---|---|---|---|
| 1 | Hero (`#migration-hero`) | `Zero-Stress Migration Services` | `<h1>` `48.75px` wt `800` | 2-col hero + `.hero-illustration-card` + `Request a Migration` button | Card hover, button hover | `ServerMigration.cshtml` L11–73 | `[ADAPT]` — Use Migration hero copy & SFTP migration SVG |
| 2 | Why Risk-Free (`#why-risk-free`) | None | `<h2>` `36px` wt `800` | Intro + 2 buttons (`Request a Migration Quote`, `What We Can Migrate`) | Hover/focus | `ServerMigration.cshtml` L75–148 | `[ADAPT]` `[REMOVE ELEMENT]` — Adapt to "Move Your Business Files Without the Guesswork"; remove zero-downtime/risk-free claims |
| 3 | What We Migrate (`#what-we-migrate`) | None | `<h2>` `36px` wt `800` | Grid of migratable items | Card hover | `ServerMigration.cshtml` L150–226 | `[ADAPT]` — Adapt to 8 "What We Look At Before a Migration" items |
| 4 | Migration Types (`#migration-types`) | None | `<h2>` `36px` wt `800` | `6x2` table | Row hover | `ServerMigration.cshtml` L228–282 | `[ADAPT]` — Adapt to SFTP environment assessment items |
| 5 | Migration Process (`#migration-process`) | None | `<h2>` `36px` wt `800` | Step cards | Card hover | `ServerMigration.cshtml` L284–347 | `[ADAPT]` — Adapt to 5-step SFTP Migration Process |
| 6 | Promises (`#migration-needs-promises`) | None | `<h2>` `36px` wt `800` | Trust strip / promise cards | Card hover | `ServerMigration.cshtml` L349–419 | `[ADAPT]` `[REMOVE ELEMENT]` — Remove zero-downtime / free-migration promise claims |
| 7 | Migration Scope (`#migration-pricing`) | `TRANSPARENT FACTORS` | `<h2>` `36px` wt `800` | `3` tabs (`How Your Quote Is Calculated`, `Typical Migration Scopes`, `What We Need From You`), `3` tables (`9x3`, `8x4`, `5x3`), `2` cards, `Request My Migration Quote` button | Tab active/inactive | `ServerMigration.cshtml` L421–719 | `[ADAPT]` `[REMOVE ELEMENT]` — Keep layout; remove any fixed migration pricing |
| 8 | FAQ (`#migration-faq`) | None | `<h2>` `36px` wt `800` | `#faqSearch` + `5` filter chips + accordion | Search, active chip, open/closed | `ServerMigration.cshtml` L721–919 | `[ADAPT]` — Use 10 Migration FAQs from `faq-migration.json` |
| 9 | Closing CTA Strip | None | `<h2>` `37.5px` wt `300` | `Get in Touch` + `WhatsApp Us` | Hover/focus | `ServerMigration.cshtml` L921–941 | `[ADAPT]` — Use Migration CTA copy & WhatsApp link |
| 10 | Enquiry Form (`#migration-form`) | None | `<h2>` `30px` wt `700` | 15 inputs + `Request a Migration` submit | Validation, AJAX feedback | `ServerMigration.cshtml` L943–1100 | `[ADAPT]` — Map to Part G7 `#migration-enquiry` fields & C1 consent |

---

### Page 4: Contact (`/contact`) — `Views/Home/Contact.cshtml`

| # | Strip / ID | Section Pill / Badge | Heading Style | Layout & Interactive Elements | States | Built In | SFTP Tag |
|---|---|---|---|---|---|---|---|
| 1 | Support Hero (`#support-hero`) | `SUPPORT` | `<h1>` `48.75px` wt `800` | 2-col: copy + security note + trust items + `24/7 Support` button (`https://support.celexsa.com/`); right support photo | Button hover/focus | `Contact.cshtml` L9–63 | `[KEEP AS IS]` / `[ADAPT]` — Exact structure; use `support-agent.jpg` and SFTP copy |
| 2 | Contact Form (`#contact-form`) | None | `<h2>` `30px` wt `700` | Centered `.form-card` (`FullName`, `Email`, `Phone`, `Company`, `Message`, `Consent`, `Submit Request`) | Focus ring, validation | `Contact.cshtml` L65–138 | `[ADAPT]` — Add SFTP `ServiceRequired` & `PackageOfInterest` dropdowns + C1 consent |
| 3 | Visit Us (`#visit-us`) | None | `<h2>` `26.25px` wt `800` | `.visit-us-strip` gradient banner with `.visit-us-title` rule + 3-col `.visit-us-col-sep` blocks (`MANAGED BY`, `ADDRESS`, `CALL US`) | Link hover | `Contact.cshtml` L140–185 | `[KEEP AS IS]` — Same 3-block layout, CELEXSA link, address, and `+91 7401 6666 33` |

---

### Pages 5 & 6: Privacy Policy (`/privacy`) & Terms & Conditions (`/terms`)

| Page | Strip / Class | Heading Style | Layout | Built In | SFTP Tag |
|---|---|---|---|---|---|
| Privacy Policy | `.py-5.bg-light` | `<h1>` `37.5px` wt `700` | Single-column readable legal card/container | `Views/Home/Privacy.cshtml` | `[ADAPT]` — Use Part J1 SFTP Privacy Policy copy |
| Terms & Conditions | `.py-5.bg-light` | `<h1>` `37.5px` wt `700` | Single-column readable legal card/container | `Views/Home/Terms.cshtml` | `[ADAPT]` — Use Part J2 SFTP Terms & Conditions copy |

---

## 6. Interactive JavaScript Logic (`D:\cel\supercloudserver\wwwroot\js\site.js`)

1. **Currency Toggle (`.currency-toggle-btn`):**
   - Stores `currentCurrency` (`'INR'` or `'USD'`, conversion `usdRate = 0.012`).
   - Clicking a button updates active/outline classes, then calls `updatePricingDisplay()`, which updates every `.plan-price-box` and triggers `updateCalculatorPrice()`.
2. **Calculator Sliders (`#slider-cpu`, `#slider-ram`, `#slider-storage`):**
   - Maintains per-platform state (`calculatorState.Linux`, `calculatorState.Windows`).
   - On `input` and `change`, updates `--slider-progress` CSS variable for the filled track, updates value badges, computes piecewise cost (`computePiecewiseCost(value, tierBreak, rateLow, rateHigh)`), applies billing cycle (`yearly` = `10x` monthly rate / `12` effective monthly), formats in `INR` (`toLocaleString('en-IN')`) or `USD` (`toFixed(2)`), and updates the summary panel.
   - Clicking `#calc-apply-btn` pre-populates form fields (`Platform`, `Plan`, `Message`) and smooth-scrolls to `#get-started`.
3. **Tab Strips (Platform & Content Tabs):**
   - Platform buttons (`.platform-btn[data-platform]`) toggle `.active` and `aria-pressed`, show/hide `#linux-plans-view` vs `#windows-plans-view`, restore saved per-OS calculator slider values, sync the form platform field, and refresh pricing.
   - Content/FAQ/Migration tabs use Bootstrap `data-bs-toggle="tab"` / `bootstrap.Tab.getOrCreateInstance(...)`, with `hashchange` listener mapping `#management`, `#migration`, `#support`, `#security`, `#who-is-it-for`, `#why-choose-management` to their respective tab buttons.
4. **FAQ Search & Category Chips (`#faqSearch`, `.faq-cat-pill`):**
   - `filterFaqs()` reads the lowercase trimmed `#faqSearch` value and the active `.faq-cat-pill`'s `data-category` (`All` or category name).
   - Iterates `.faq-item-entry`: shows item only if `matchesCategory && matchesQuery` (checking `.accordion-button` and `.accordion-body` text).
   - When `query.length > 2`, automatically expands matching `.accordion-collapse` items (`show` class, removes `collapsed` on button).
5. **Plan Toggle (`Monthly` / `Yearly`):**
   - Bound to both `input[name="billingCycle"]` radios and `.billing-cycle-btn[data-cycle]` buttons.
   - `syncBillingBtns(cycle)` keeps radios and buttons synchronized, then `updatePricingDisplay()` recalculates effective monthly rate, annual total (`10x` monthly), savings badge text, and calculator summary.
