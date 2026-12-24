import { LaunchCategory, VerificationStatus } from '../../types/database';

/*
================================================================================
DRIVEIQ — LAUNCH, UPDATE & VERIFICATION METADATA (ALL 65 MODELS)
================================================================================
Only confirmed launch months/years and official manufacturer URLs are recorded.
Unconfirmed day-of-month dates are intentionally omitted rather than guessed.
================================================================================
*/

export interface ModelLaunchMeta {
  generation?: string;
  modelYear: number;
  launchDate?: string; // YYYY-MM when confirmed, omitted if only year known
  launchCategory: LaunchCategory;
  launchStatusLabel: 'Officially Launched' | 'Officially Announced' | 'Expected' | 'Discontinued';
  verificationStatus: VerificationStatus;
  officialWebsiteUrl?: string;
  lastUpdated: string; // YYYY-MM-DD
  popularityScore: number; // 0-100 market popularity
}

const LAST_CHECKED = '2026-12-24';

export const LAUNCH_METADATA_DB: Record<string, ModelLaunchMeta> = {
  // RECENTLY LAUNCHED & NEW EVs (2024–2025 Indian Launches)
  'model-kia-syros': {
    generation: '1st Gen',
    modelYear: 2025,
    launchDate: '2025-02',
    launchCategory: 'recently_launched',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://www.kia.com/in/our-vehicles/syros/showroom.html',
    lastUpdated: LAST_CHECKED,
    popularityScore: 89
  },
  'model-mahindra-be6': {
    generation: '1st Gen (INGLO)',
    modelYear: 2025,
    launchDate: '2025-02',
    launchCategory: 'new_ev',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://auto.mahindra.com',
    lastUpdated: LAST_CHECKED,
    popularityScore: 93
  },
  'model-creta-electric': {
    generation: '1st Gen EV',
    modelYear: 2025,
    launchDate: '2025-01',
    launchCategory: 'new_ev',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://www.hyundai.com/in/en/find-a-car/creta-electric/highlights',
    lastUpdated: LAST_CHECKED,
    popularityScore: 92
  },
  'model-kylaq': {
    generation: '1st Gen',
    modelYear: 2025,
    launchDate: '2024-12',
    launchCategory: 'recently_launched',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://www.skoda-auto.co.in/models/kylaq/kylaq',
    lastUpdated: LAST_CHECKED,
    popularityScore: 90
  },
  'model-dzire': {
    generation: '4th Gen',
    modelYear: 2025,
    launchDate: '2024-11',
    launchCategory: 'recently_launched',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://www.marutisuzuki.com/arena/dzire',
    lastUpdated: LAST_CHECKED,
    popularityScore: 96
  },
  'model-amaze': {
    generation: '3rd Gen',
    modelYear: 2025,
    launchDate: '2024-12',
    launchCategory: 'recently_launched',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://www.hondacarindia.com/honda-amaze',
    lastUpdated: LAST_CHECKED,
    popularityScore: 86
  },
  'model-windsor-ev': {
    generation: '1st Gen',
    modelYear: 2025,
    launchDate: '2024-09',
    launchCategory: 'new_ev',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://www.mgmotor.co.in/vehicles/windsor-ev-electric-car-in-india',
    lastUpdated: LAST_CHECKED,
    popularityScore: 91
  },
  'model-curvv': {
    generation: '1st Gen',
    modelYear: 2025,
    launchDate: '2024-09',
    launchCategory: 'recently_launched',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://cars.tatamotors.com',
    lastUpdated: LAST_CHECKED,
    popularityScore: 88
  },
  'model-curvv-ev': {
    generation: '1st Gen EV',
    modelYear: 2025,
    launchDate: '2024-08',
    launchCategory: 'new_ev',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://ev.tata.cars/curvv/ev/specifications.html',
    lastUpdated: LAST_CHECKED,
    popularityScore: 89
  },
  'model-thar-roxx': {
    generation: '1st Gen (5-Door)',
    modelYear: 2025,
    launchDate: '2024-08',
    launchCategory: 'recently_launched',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://auto.mahindra.com',
    lastUpdated: LAST_CHECKED,
    popularityScore: 95
  },
  'model-swift': {
    generation: '4th Gen',
    modelYear: 2025,
    launchDate: '2024-05',
    launchCategory: 'newly_updated',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://www.marutisuzuki.com/arena/swift',
    lastUpdated: LAST_CHECKED,
    popularityScore: 97
  },
  'model-xuv-3xo': {
    generation: '2024 Facelift',
    modelYear: 2025,
    launchDate: '2024-04',
    launchCategory: 'facelift',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://auto.mahindra.com/suv/xuv3xo/X3XO.html',
    lastUpdated: LAST_CHECKED,
    popularityScore: 92
  },
  'model-punch-ev': {
    generation: '1st Gen EV',
    modelYear: 2025,
    launchDate: '2024-01',
    launchCategory: 'new_ev',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://ev.tata.cars',
    lastUpdated: LAST_CHECKED,
    popularityScore: 87
  },
  'model-byd-seal': {
    generation: '1st Gen EV',
    modelYear: 2025,
    launchDate: '2024-03',
    launchCategory: 'new_ev',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://bydautoindia.com',
    lastUpdated: LAST_CHECKED,
    popularityScore: 84
  },
  'model-byd-atto-3': {
    generation: 'MY24 Updated',
    modelYear: 2025,
    launchDate: '2024-07',
    launchCategory: 'new_ev',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://bydautoindia.com/bydatto3',
    lastUpdated: LAST_CHECKED,
    popularityScore: 79
  },

  // FACELIFT & NEWLY UPDATED MODELS
  'model-creta': {
    generation: '2nd Gen Facelift',
    modelYear: 2025,
    launchDate: '2024-01',
    launchCategory: 'facelift',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://www.hyundai.com/in',
    lastUpdated: LAST_CHECKED,
    popularityScore: 98
  },
  'model-seltos': {
    generation: '1st Gen Facelift',
    modelYear: 2025,
    launchCategory: 'facelift',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://www.kia.com/in',
    lastUpdated: LAST_CHECKED,
    popularityScore: 93
  },
  'model-sonet': {
    generation: '1st Gen Facelift',
    modelYear: 2025,
    launchDate: '2024-01',
    launchCategory: 'facelift',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://www.kia.com/in',
    lastUpdated: LAST_CHECKED,
    popularityScore: 88
  },
  'model-nexon': {
    generation: '2nd Gen Facelift',
    modelYear: 2025,
    launchCategory: 'facelift',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://cars.tatamotors.com',
    lastUpdated: LAST_CHECKED,
    popularityScore: 94
  },
  'model-harrier': {
    generation: 'Facelift',
    modelYear: 2025,
    launchCategory: 'facelift',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://cars.tatamotors.com',
    lastUpdated: LAST_CHECKED,
    popularityScore: 87
  },
  'model-safari': {
    generation: 'Facelift',
    modelYear: 2025,
    launchCategory: 'facelift',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://cars.tatamotors.com',
    lastUpdated: LAST_CHECKED,
    popularityScore: 86
  },
  'model-altroz': {
    generation: 'Updated',
    modelYear: 2025,
    launchCategory: 'newly_updated',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://cars.tatamotors.com',
    lastUpdated: LAST_CHECKED,
    popularityScore: 82
  },
  'model-baleno': {
    generation: '2nd Gen (6-Airbag Update)',
    modelYear: 2025,
    launchCategory: 'newly_updated',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://www.nexaexperience.com',
    lastUpdated: LAST_CHECKED,
    popularityScore: 95
  },
  'model-celerio': {
    generation: '2nd Gen (6-Airbag Update)',
    modelYear: 2025,
    launchCategory: 'newly_updated',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'third_party_reported',
    officialWebsiteUrl: 'https://www.marutisuzuki.com',
    lastUpdated: LAST_CHECKED,
    popularityScore: 76
  },
  'model-innova-hycross': {
    generation: '1st Gen',
    modelYear: 2025,
    launchCategory: 'newly_updated',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://www.toyotabharat.com',
    lastUpdated: LAST_CHECKED,
    popularityScore: 94
  },

  // OTHER CURRENT EVs
  'model-nexon-ev': {
    generation: 'Facelift EV',
    modelYear: 2025,
    launchCategory: 'new_ev',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://ev.tata.cars',
    lastUpdated: LAST_CHECKED,
    popularityScore: 92
  },
  'model-tiago-ev': {
    generation: '1st Gen EV',
    modelYear: 2025,
    launchCategory: 'new_ev',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://ev.tata.cars/tiago/ev/specifications.html',
    lastUpdated: LAST_CHECKED,
    popularityScore: 81
  },
  'model-xuv400-ev': {
    generation: 'Pro Update',
    modelYear: 2025,
    launchCategory: 'new_ev',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'third_party_reported',
    officialWebsiteUrl: 'https://auto.mahindra.com',
    lastUpdated: LAST_CHECKED,
    popularityScore: 77
  },
  'model-ioniq-5': {
    generation: '1st Gen',
    modelYear: 2025,
    launchCategory: 'new_ev',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://www.hyundai.com/in/en/find-a-car/ioniq-5/specification',
    lastUpdated: LAST_CHECKED,
    popularityScore: 78
  },
  'model-ev6': {
    generation: '1st Gen',
    modelYear: 2025,
    launchCategory: 'new_ev',
    launchStatusLabel: 'Officially Launched',
    verificationStatus: 'officially_verified',
    officialWebsiteUrl: 'https://www.kia.com/in',
    lastUpdated: LAST_CHECKED,
    popularityScore: 76
  },

  // DISCONTINUED
  'model-ciaz': {
    generation: '1st Gen Facelift',
    modelYear: 2024,
    launchCategory: 'discontinued',
    launchStatusLabel: 'Discontinued',
    verificationStatus: 'third_party_reported',
    officialWebsiteUrl: 'https://www.nexaexperience.com',
    lastUpdated: LAST_CHECKED,
    popularityScore: 60
  },

  // ESTABLISHED CURRENT MODELS
  'model-alto-k10': { generation: '3rd Gen', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'officially_verified', officialWebsiteUrl: 'https://www.marutisuzuki.com', lastUpdated: LAST_CHECKED, popularityScore: 84 },
  'model-s-presso': { generation: '1st Gen', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'third_party_reported', officialWebsiteUrl: 'https://www.marutisuzuki.com', lastUpdated: LAST_CHECKED, popularityScore: 70 },
  'model-wagon-r': { generation: '3rd Gen', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'officially_verified', officialWebsiteUrl: 'https://www.marutisuzuki.com', lastUpdated: LAST_CHECKED, popularityScore: 93 },
  'model-fronx': { generation: '1st Gen', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'officially_verified', officialWebsiteUrl: 'https://www.nexaexperience.com', lastUpdated: LAST_CHECKED, popularityScore: 91 },
  'model-brezza': { generation: '2nd Gen', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'officially_verified', officialWebsiteUrl: 'https://www.marutisuzuki.com', lastUpdated: LAST_CHECKED, popularityScore: 94 },
  'model-ertiga': { generation: '2nd Gen', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'officially_verified', officialWebsiteUrl: 'https://www.marutisuzuki.com', lastUpdated: LAST_CHECKED, popularityScore: 95 },
  'model-xl6': { generation: '1st Gen Facelift', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'third_party_reported', officialWebsiteUrl: 'https://www.nexaexperience.com', lastUpdated: LAST_CHECKED, popularityScore: 78 },
  'model-jimny': { generation: '5-Door', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'third_party_reported', officialWebsiteUrl: 'https://www.nexaexperience.com', lastUpdated: LAST_CHECKED, popularityScore: 74 },
  'model-grand-vitara': { generation: '1st Gen', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'officially_verified', officialWebsiteUrl: 'https://www.nexaexperience.com', lastUpdated: LAST_CHECKED, popularityScore: 90 },
  'model-invicto': { generation: '1st Gen', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'officially_verified', officialWebsiteUrl: 'https://www.nexaexperience.com/invicto', lastUpdated: LAST_CHECKED, popularityScore: 73 },
  'model-tiago': { generation: 'Facelift', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'third_party_reported', officialWebsiteUrl: 'https://cars.tatamotors.com', lastUpdated: LAST_CHECKED, popularityScore: 81 },
  'model-punch': { generation: '1st Gen', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'officially_verified', officialWebsiteUrl: 'https://cars.tatamotors.com', lastUpdated: LAST_CHECKED, popularityScore: 95 },
  'model-thar': { generation: '2nd Gen (3-Door)', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'officially_verified', officialWebsiteUrl: 'https://auto.mahindra.com', lastUpdated: LAST_CHECKED, popularityScore: 91 },
  'model-scorpio-n': { generation: '1st Gen', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'officially_verified', officialWebsiteUrl: 'https://auto.mahindra.com', lastUpdated: LAST_CHECKED, popularityScore: 93 },
  'model-scorpio-classic': { generation: 'Classic', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'third_party_reported', officialWebsiteUrl: 'https://auto.mahindra.com', lastUpdated: LAST_CHECKED, popularityScore: 83 },
  'model-xuv700': { generation: '1st Gen', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'officially_verified', officialWebsiteUrl: 'https://auto.mahindra.com', lastUpdated: LAST_CHECKED, popularityScore: 95 },
  'model-exter': { generation: '1st Gen', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'third_party_reported', officialWebsiteUrl: 'https://www.hyundai.com/in', lastUpdated: LAST_CHECKED, popularityScore: 86 },
  'model-i20': { generation: '3rd Gen Facelift', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'third_party_reported', officialWebsiteUrl: 'https://www.hyundai.com/in', lastUpdated: LAST_CHECKED, popularityScore: 85 },
  'model-venue': { generation: '1st Gen Facelift', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'third_party_reported', officialWebsiteUrl: 'https://www.hyundai.com/in', lastUpdated: LAST_CHECKED, popularityScore: 89 },
  'model-verna': { generation: '6th Gen', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'officially_verified', officialWebsiteUrl: 'https://www.hyundai.com/in', lastUpdated: LAST_CHECKED, popularityScore: 84 },
  'model-carens': { generation: '1st Gen', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'third_party_reported', officialWebsiteUrl: 'https://www.kia.com/in', lastUpdated: LAST_CHECKED, popularityScore: 83 },
  'model-city': { generation: '5th Gen Facelift', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'officially_verified', officialWebsiteUrl: 'https://www.hondacarindia.com', lastUpdated: LAST_CHECKED, popularityScore: 86 },
  'model-elevate': { generation: '1st Gen', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'third_party_reported', officialWebsiteUrl: 'https://www.hondacarindia.com', lastUpdated: LAST_CHECKED, popularityScore: 82 },
  'model-glanza': { generation: '2nd Gen', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'third_party_reported', officialWebsiteUrl: 'https://www.toyotabharat.com/showroom/glanza/', lastUpdated: LAST_CHECKED, popularityScore: 81 },
  'model-urban-cruiser-hyryder': { generation: '1st Gen', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'officially_verified', officialWebsiteUrl: 'https://www.toyotabharat.com', lastUpdated: LAST_CHECKED, popularityScore: 89 },
  'model-innova-crysta': { generation: '2nd Gen', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'officially_verified', officialWebsiteUrl: 'https://www.toyotabharat.com', lastUpdated: LAST_CHECKED, popularityScore: 91 },
  'model-fortuner': { generation: '2nd Gen Facelift', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'officially_verified', officialWebsiteUrl: 'https://www.toyotabharat.com', lastUpdated: LAST_CHECKED, popularityScore: 94 },
  'model-hector': { generation: 'Facelift', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'third_party_reported', officialWebsiteUrl: 'https://www.mgmotor.co.in', lastUpdated: LAST_CHECKED, popularityScore: 79 },
  'model-virtus': { generation: '1st Gen', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'officially_verified', officialWebsiteUrl: 'https://www.volkswagen.co.in', lastUpdated: LAST_CHECKED, popularityScore: 85 },
  'model-taigun': { generation: '1st Gen', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'officially_verified', officialWebsiteUrl: 'https://www.volkswagen.co.in', lastUpdated: LAST_CHECKED, popularityScore: 82 },
  'model-slavia': { generation: '1st Gen', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'officially_verified', officialWebsiteUrl: 'https://www.skoda-auto.co.in', lastUpdated: LAST_CHECKED, popularityScore: 83 },
  'model-kushaq': { generation: '1st Gen', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'officially_verified', officialWebsiteUrl: 'https://www.skoda-auto.co.in', lastUpdated: LAST_CHECKED, popularityScore: 81 },
  'model-jeep-compass': { generation: '2nd Gen Facelift', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'officially_verified', officialWebsiteUrl: 'https://www.jeep-india.com/new-compass.html', lastUpdated: LAST_CHECKED, popularityScore: 72 },
  'model-bmw-x1': { generation: '3rd Gen (U11)', modelYear: 2025, launchCategory: 'established', launchStatusLabel: 'Officially Launched', verificationStatus: 'officially_verified', officialWebsiteUrl: 'https://www.bmw.in/en/all-models/x-series/X1/bmw-x1-overview.html', lastUpdated: LAST_CHECKED, popularityScore: 77 },
  'model-kia-sorento': { generation: '4th Gen (India Launch)', modelYear: 2026, launchDate: '2026-09', launchCategory: 'recently_launched', launchStatusLabel: 'Officially Launched', verificationStatus: 'officially_verified', officialWebsiteUrl: 'https://www.kia.com/in', lastUpdated: LAST_CHECKED, popularityScore: 86 }
};
