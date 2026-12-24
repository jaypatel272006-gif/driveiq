# AGENTS.md — DriveIQ Project Guide

This file stores DriveIQ's architecture, design system direction, conventions, and progress directly in Git so any AI session on any PC has full project context immediately.

## Overview

**DriveIQ** is an automotive discovery, comparison, safety, finance/EMI, resale, and total-cost-of-ownership (TCO) web application focused on the Indian car market.

- **Stack:** React 19, TypeScript (~6.0), Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), React Router v7, Framer Motion, Recharts, Lucide React
- **Linting:** `oxlint`
- **Hosting Config:** Vercel (`vercel.json`) and Netlify (`public/_redirects`, `.netlify/`), with `BrowserRouter` using `basename={import.meta.env.BASE_URL}` for subpath compatibility.

## Commands

```bash
npm install        # Install dependencies
npm run dev        # Start Vite dev server
npm run build      # TypeScript check (tsc -b) + production Vite build
npm run lint       # Run oxlint across the repository
npm run preview    # Preview built dist/ bundle locally
```

*(Windows helper scripts `save.ps1`, `watch.ps1`, `save.bat`, `watch.bat`, and `push-to-github.bat` exist at repo root.)*

## Architecture & Key Paths

- **Entry & Routing:** [src/App.tsx](src/App.tsx) — lazy-loaded routes wrapped in `AppProvider`, persistent `Navbar`, `MobileNav`, `Footer`, `CommandMenu` (`Cmd/Ctrl+K`), `AIAdvisorDrawer`, `TestDriveModal`, `ToastContainer`, and `InitialLoader`.
- **Global State:** [src/context/AppContext.tsx](src/context/AppContext.tsx) — user profile, shortlist (`shortlistIds`), comparison queue (`compareIds`), test drives, purchase journey stage, theme toggle, AI advisor prompt queue, and toast notifications. Persisted via `src/services/storageService.ts`.
- **SEO Hook:** `src/hooks/useRouteSEO.ts` — dynamic route title and meta updates.
- **Database Layer:** `src/data/db/` (`brands.ts`, `models.ts`, `variants.ts`, `features.ts`, `variantFeatures.ts`, `safetyProfiles.ts`, `ownershipProfiles.ts`, `resaleProfiles.ts`, `driveiqScores.ts`, `vehicleDatabase.ts`).
- **UI Adapter & Images:** `src/services/dataAdapter.ts` converts DB records to UI `Vehicle` objects (`src/data/cars.ts`). Central image overrides live in `src/data/vehicles.ts` (see `IMAGE-MANAGEMENT.md`).
- **Domain Services:** `src/services/`
  - `calculators.ts` — EMI, TCO, fuel comparison, resale prediction
  - `recommendationEngine.ts` — multi-factor car scoring for Finder
  - `comparisonEngine.ts` — side-by-side comparison logic
  - `variantMatcher.ts` — trim recommendation from must-have features + budget
  - `whyThisCarEngine.ts` — rationale generator for recommendations
  - `aiAdvisorService.ts` — advisor drawer responses
  - `searchService.ts` & `dataValidator.ts` — search filtering and DB health checks
- **Canonical Routes:** Always use `vehicle.canonicalRoute || getVehicleCanonicalRoute(brand, name, slug, brandSlug)` from `src/utils/slugify.ts` instead of hardcoding `/cars/${id}`.

## Design System Direction

Tokens and utility classes live in [src/index.css](src/index.css) (dark mode default on `:root`, light mode on `html.light`).

- **Palette:** Dark slate/obsidian background (`#05070D`, `#080C14`, `#0E1422`) with cyan (`#06b6d4`), blue (`#3b82f6`), emerald (`#10b981`), and amber (`#f59e0b`) accents. Avoid purple-on-dark accents.
- **Typography:** `Inter` (`--font-sans`) for UI/headlines and `JetBrains Mono` (`--font-mono`, `.font-tech-mono`) for metrics, prices, ratings, and tags.
- **Surface Hierarchy:**
  - `.card-level-1` — compact metric tiles, pills, inner rows
  - `.card-level-2` / `.glass-card` — vehicle cards, chart cards, core widgets
  - `.card-level-3` / `.glass-panel` — hero panels, calculator containers, elevated sections
- **Controls:** Always prefer `.input-driveiq` for selects/inputs and `.btn-driveiq` (`.btn-driveiq-primary`, `.btn-driveiq-secondary`, `.btn-driveiq-ghost`, `.btn-driveiq-danger`) for buttons.
- **Shared Visual Components:**
  - `src/components/ui/VehicleImage.tsx` — standardized dark studio image stage (`objectFit="contain"` with loading pulse and safe fallback)
  - `src/components/ui/VehicleCard.tsx` — Phase 1 studio card (`16:10` stage, save/compare actions, non-truncated specs grid)
  - `src/components/ui/VehiclePreviewStrip.tsx` — compact studio preview strip for calculator pages
  - `src/components/ui/ChartTooltip.tsx` — theme-aware Recharts tooltip using CSS custom properties (supports dark & light mode)
  - `src/components/ui/ScoreRing.tsx` & `SkeletonCard.tsx`

## Conventions & Quality Bar

- Support both **dark and light** themes (avoid hardcoded dark-only backgrounds like `bg-emerald-950/40` where `.card-level-*` or translucent `bg-emerald-500/10` works in both modes).
- Use `en-IN` number formatting for INR (`₹`) values and Lakhs notation consistently.
- Keep interactive toggles accessible (`<button type="button" aria-pressed={...}>`, explicit `<label htmlFor>` associations, descriptive `aria-label` on range sliders and icon buttons).
- Always pass `npm run build` and `npm run lint` with zero errors before committing.

## Redesign & Commit Status

- **Phase 1 (`ccb05ab` & `e938cad` / `f9aaf1d`):** Home hero, `VehicleCard`, `VehicleImage`, `VehicleGallery`, collapsible `CarsPage` catalog, responsive `Navbar`, `AIAdvisorDrawer`, `FinderPage`, `ComparePage`, multi-select filters, lazy code splitting, and route SEO.
- **Phase 2 (current):**
  - Removed accidental stray `.txt` file from `ecf1a7a`.
  - Added reusable `ChartTooltip` (dark/light aware) and `VehiclePreviewStrip` studio preview components.
  - Upgraded **Intelligence Suite & Workspace pages:** `EVHubPage`, `FinancePage`, `OwnershipPage`, `ResalePage`, `SafetyPage`, `UsedCarsPage`, `VariantsPage`, and `GaragePage` (added missing Compare Queue section, stage completion indicators, interactive NCAP/ADAS filters, accessible feature toggles, fixed EVHub XAxis/maintenance/links).
  - Cleaned up unused imports/variables and stabilized `ModelDetailPage` hook dependencies.

  - **Phase 3 (current):**
    - Added **routing resilience** (`lazyWithRetry` for stale post-deploy chunks, `RouteErrorBoundary`, `ScrollToTop`, and a hardened fast-dismiss `InitialLoader` with 900ms safety timeout).
    - Expanded database from **58 → 65 models** (`Kia Syros`, `Mahindra BE 6`, `Hyundai Creta Electric`, `BYD Atto 3`, `BYD Seal`, `Jeep Compass`, `BMW X1`) with detailed safety, ownership, resale, and DriveIQ score profiles for flagship additions; `65/65` routes validated with 0 duplicates.
    - Tightened `dataAdapter.ts` feature heuristics so budget hatchbacks do not falsely display panoramic sunroofs or ADAS.
    - Added **City On-Road Price Estimator** (`src/components/ui/OnRoadPriceEstimator.tsx`) on `ModelDetailPage` and `CarDetailPage` with state RTO rates, EV exemptions, insurance, and TCS.
    - Added **EV Breakeven Estimator** and **4-Fuel Running Cost Matrix** (`EV`, `CNG`, `Diesel`, `Petrol`) to `EVHubPage`.

  - **Phase 4 (current):**
    - Expanded manufacturers from **17 → 23 Indian-market brands** (`Audi`, `Volvo`, `Lexus`, `Porsche`, `MINI`, `Land Rover`) with `BrandLogo` monogram emblems (safe fallback, Light & Dark mode contrast verified).
    - Added **Recently Launched Cars in India** (`/launches`) with 6 category tabs (`Recently Launched`, `Upcoming Cars`, `Newly Updated Models`, `Facelift Models`, `New Electric Vehicles`, `Discontinued Models`), `launchMetadata.ts` (confirmed `YYYY-MM` launch dates, verification status, official URLs, `lastUpdated`), and zero fabricated rumours.
    - Added **Explore Cars by Manufacturer** (`/manufacturers` & `/manufacturers/:brandSlug`) with searchable grid, `All Brands` / `With Models` filter, and auto-grouped non-empty category lineups.
    - Upgraded `/cars` with searchable `BrandLogo` manufacturer selector, combined spec filters (mileage, engine cc, EV range, seating, launch status), and sorting (Newest Launch, Popularity, Mileage, Safety, Price, Resale, Maintenance).
    - Upgraded `VehicleGallery` and `ModelDetailPage` to a **10-angle real photo gallery** (`front`, `rear`, `side`, `front_three_quarter`, `rear_three_quarter`, `interior_dashboard`, `front_seats`, `rear_seats`, `infotainment`, `boot_space`) with fullscreen lightbox, attribution, verification badges, 6 detail tabs, and honest `"Image unavailable"` states.
    - Built **persistent browser registry** (`src/services/registryService.ts` + `useRegistryVersion.ts`, LocalStorage `driveiq_registry_v2`) powering live-reactive `AdminPage` (session unlock gate, 9-section Add/Edit Vehicle form, Manufacturers CRUD, JSON Import/Export, audit log), `AdminImagePage` (persistent 10-angle Gallery Studio), and `DatabaseHealthPage` (`23` brands, `66` models, `194` variants, `66/66` routes validated).
    - Permanently merged **`Kia Sorento`** (`2026-09`, `₹27.99L – ₹40.39L`, 5-Star Bharat NCAP, 3 Diesel/Hybrid trims) and **169 curated multi-angle photos** across 19 models (`src/data/db/verifiedImages.ts`) from `driveiq-registry-2026-12-24.json`.
    - Added discovery spotlights on `HomePage`, `Explore` dropdown & drawer links in `Navbar`, `Footer` links, and SEO metadata in `useRouteSEO.ts`.

## Suggested Next Steps

- Connect `registryService` to a real backend database (e.g., Postgres/Supabase/Firestore) with role-based admin authentication for multi-user persistence.
- Populate verified real-world multi-angle interior/rear/boot photographs via `/admin/vehicle-images` as official press assets become available.
- Extract shared hooks/constants out of `src/context/AppContext.tsx` and `src/components/ui/VehicleGallery.tsx` to resolve Fast Refresh lint warnings.
- Add automated unit tests (e.g., Vitest) for `calculators.ts`, `recommendationEngine.ts`, `variantMatcher.ts`, and `registryService.ts`.
