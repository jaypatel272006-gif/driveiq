import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface RouteMeta {
  title: string;
  description: string;
}

const ROUTE_META: Record<string, RouteMeta> = {
  '/': {
    title: "DriveIQ — Don't Just Compare Cars. Find Your Car.",
    description:
      'AI-Powered Automotive Intelligence Platform. Discover your ideal car, compare real specs, calculate 3/5/7-year ownership costs, EMI, and safety ratings.'
  },
  '/find-my-car': {
    title: 'Find My Car — DriveIQ Intelligent Vehicle Matcher',
    description:
      'Answer quick lifestyle questions to get ranked car recommendations with explainable match percentages, trade-offs, and ownership costs.'
  },
  '/cars': {
    title: 'Explore Vehicles — DriveIQ Catalog & Filters',
    description:
      'Search and filter verified Indian cars by brand, body type, fuel powertrain, budget, sunroof, and Level-2 ADAS.'
  },
  '/compare': {
    title: 'Compare Vehicles — DriveIQ Head-to-Head Matrix',
    description:
      'Compare up to 3 vehicles side-by-side with category winners, visual spec differences, and AI comparison verdicts.'
  },
  '/variants': {
    title: 'Exact Variant Matcher — DriveIQ Trim Advisor',
    description:
      'Find the exact car variant trim that includes your must-have features within your target budget.'
  },
  '/ev': {
    title: 'EV Hub — Electric Range & Fuel Savings | DriveIQ',
    description:
      'Explore electric vehicles and model 1/3/5-year EV vs Petrol running cost savings.'
  },
  '/used': {
    title: 'New vs Used Car Financial Verdict — DriveIQ',
    description:
      'Compare 5-year depreciation, warranty coverage, and maintenance between new and used vehicles.'
  },
  '/finance': {
    title: 'Finance & Car Loan EMI Studio — DriveIQ',
    description:
      'Calculate car loan EMI, down payment, interest breakdown, and monthly affordability across 3, 5, and 7-year tenures.'
  },
  '/ownership': {
    title: 'Total Cost of Ownership (TCO) Calculator — DriveIQ',
    description:
      'Calculate real-world 3, 5, and 7-year ownership costs including fuel, insurance, servicing, taxes, and resale credit.'
  },
  '/safety': {
    title: 'Vehicle Safety & NCAP Ratings — DriveIQ',
    description:
      'Explore Global NCAP and Bharat NCAP crash ratings, airbag standards, and Level-2 ADAS availability.'
  },
  '/resale': {
    title: '7-Year Resale Value Predictor — DriveIQ',
    description:
      'Model 7-year vehicle depreciation and estimated resale value based on mileage and condition.'
  },
  '/garage': {
    title: 'My Garage Command Center — DriveIQ',
    description:
      'Manage your shortlisted cars, booked test drives, and 6-stage buying journey.'
  }
};

export function useRouteSEO(): void {
  const { pathname } = useLocation();

  useEffect(() => {
    const exact = ROUTE_META[pathname];
    const fallbackTitle = pathname.startsWith('/cars/')
      ? 'Vehicle Specifications & Variants — DriveIQ'
      : pathname.startsWith('/admin')
      ? 'Admin Portal — DriveIQ'
      : "DriveIQ — Don't Just Compare Cars. Find Your Car.";
    const fallbackDesc =
      'DriveIQ Automotive Intelligence OS — data-driven vehicle discovery, specs comparison, TCO, EMI, and AI advisory.';

    document.title = exact?.title || fallbackTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', exact?.description || fallbackDesc);
    }
  }, [pathname]);
}
