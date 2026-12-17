# DriveIQ — Automotive Intelligence OS

DriveIQ is a complete **React + HTML + CSS** automotive discovery, comparison, total-cost-of-ownership (TCO), finance/EMI, safety, and variant-matching web application built with **Vite** and **Tailwind CSS**.

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build production bundle (TypeScript + Vite)
npm run build

# Run linter
npm run lint
```

## Project Structure (Easy to Customize)

- **`index.html`** — Root HTML document, page `<title>`, Google Fonts (`Inter` & `JetBrains Mono`), and root mount node (`#root`).
- **`src/index.css`** — Central CSS design tokens (`--bg-primary`, `--accent-cyan`, `--text-primary`, Dark & Light theme variables), card hierarchy (`.glass-panel`, `.glass-card`, `.card-level-1/2/3`), buttons (`.btn-driveiq-*`), and inputs (`.input-driveiq`).
- **`src/App.css`** — Custom application-level CSS helpers and layout classes.
- **`src/App.tsx`** — Main router connecting all pages, persistent Navbar, Footer, MobileNav, AI Advisor Drawer, Command Search (`Cmd/Ctrl + K`), and Test Drive Modal.
- **`src/data/vehicles.ts`** — Central vehicle image dictionary (`VEHICLE_IMAGES_CONFIG`). Edit any car image URL here to update it everywhere.
- **`src/data/db/`** — Modular vehicle database (`brands.ts`, `models.ts`, `variants.ts`, `safetyProfiles.ts`, `ownershipProfiles.ts`, `resaleProfiles.ts`, `driveiqScores.ts`, `vehicleDatabase.ts`).
- **`src/pages/`** — Individual React page components:
  - `HomePage.tsx` (`/`)
  - `FinderPage.tsx` (`/find-my-car`)
  - `CarsPage.tsx` (`/cars`)
  - `ModelDetailPage.tsx` (`/cars/:brandSlug/:modelSlug`)
  - `VariantDetailPage.tsx` (`/cars/:brandSlug/:modelSlug/:variantSlug`)
  - `ComparePage.tsx` (`/compare`)
  - `VariantsPage.tsx` (`/variants`)
  - `EVHubPage.tsx` (`/ev`)
  - `UsedCarsPage.tsx` (`/used`)
  - `FinancePage.tsx` (`/finance`)
  - `OwnershipPage.tsx` (`/ownership`)
  - `SafetyPage.tsx` (`/safety`)
  - `ResalePage.tsx` (`/resale`)
  - `GaragePage.tsx` (`/garage`)
  - `AdminPage.tsx` (`/admin`), `AdminImagePage.tsx` (`/admin/vehicle-images`), `DatabaseHealthPage.tsx` (`/admin/database-health`)

## How to Modify Easily

1. **Change Colors, Fonts, or Light/Dark Theme**: Edit the CSS custom properties at the top of `src/index.css` (`:root` for Dark Mode and `html.light` for Light Mode).
2. **Change Text, Layout, or Sections**: Edit the JSX (HTML-like syntax) inside any file under `src/pages/` or `src/components/`.
3. **Add or Edit Cars & Photos**: Update `src/data/db/models.ts` and `src/data/vehicles.ts`, or use the built-in `/admin` and `/admin/vehicle-images` portals.
