import { UserProfile, TestDriveEnquiry } from '../types/car';

const KEYS = {
  THEME: 'driveiq_theme',
  PROFILE: 'driveiq_user_profile',
  SHORTLIST: 'driveiq_shortlist_ids',
  COMPARE: 'driveiq_compare_ids',
  TEST_DRIVES: 'driveiq_test_drives',
  PURCHASE_STAGE: 'driveiq_purchase_stage',
  SAVED_CALCS: 'driveiq_saved_calcs'
};

export const DEFAULT_USER_PROFILE: UserProfile = {
  budgetLakhs: 15,
  bodyPreference: "Doesn't matter",
  bodyPreferences: [],
  fuelPreference: 'Petrol',
  fuelPreferences: ['Petrol'],
  transmissionPreference: 'Any Automatic',
  transmissionPreferences: ['Any Automatic'],
  cityPercentage: 60,
  highwayPercentage: 40,
  hillsPercentage: 0,
  monthlyKm: 1500,
  familySize: 5,
  bootRequirement: 'Large',
  desiredFeatures: [],
  priorities: ['Safety', 'Mileage', 'Comfort', 'Features', 'Reliability', 'Resale']
};

const LEGACY_ID_MAP: Record<string, string> = {
  'hyundai-creta': 'model-creta',
  'kia-seltos': 'model-seltos',
  'tata-nexon-ev': 'model-nexon-ev',
  'tata-curvv-ev': 'model-curvv-ev',
  'mahindra-xuv700': 'model-xuv700',
  'honda-city': 'model-city',
  'maruti-grand-vitara': 'model-grand-vitara'
};

function normalizeVehicleId(id: string): string {
  return LEGACY_ID_MAP[id] || id;
}

export const storageService = {
  getTheme(): 'dark' | 'light' {
    const val = localStorage.getItem(KEYS.THEME);
    return (val === 'light' || val === 'dark') ? val : 'dark';
  },
  setTheme(theme: 'dark' | 'light'): void {
    localStorage.setItem(KEYS.THEME, theme);
  },

  getProfile(): UserProfile {
    try {
      const val = localStorage.getItem(KEYS.PROFILE);
      return val ? { ...DEFAULT_USER_PROFILE, ...JSON.parse(val) } : DEFAULT_USER_PROFILE;
    } catch {
      return DEFAULT_USER_PROFILE;
    }
  },
  saveProfile(profile: UserProfile): void {
    localStorage.setItem(KEYS.PROFILE, JSON.stringify(profile));
  },

  getShortlist(): string[] {
    try {
      const val = localStorage.getItem(KEYS.SHORTLIST);
      const parsed: string[] = val ? JSON.parse(val) : ['model-creta', 'model-nexon-ev'];
      return Array.from(new Set(parsed.map(normalizeVehicleId)));
    } catch {
      return ['model-creta', 'model-nexon-ev'];
    }
  },
  toggleShortlist(carId: string): string[] {
    const normalized = normalizeVehicleId(carId);
    const list = this.getShortlist();
    const exists = list.includes(normalized);
    const updated = exists ? list.filter(id => id !== normalized) : [...list, normalized];
    localStorage.setItem(KEYS.SHORTLIST, JSON.stringify(updated));
    return updated;
  },

  getCompareList(): string[] {
    try {
      const val = localStorage.getItem(KEYS.COMPARE);
      const parsed: string[] = val ? JSON.parse(val) : ['model-creta', 'model-seltos'];
      return Array.from(new Set(parsed.map(normalizeVehicleId)));
    } catch {
      return ['model-creta', 'model-seltos'];
    }
  },
  setCompareList(carIds: string[]): string[] {
    const updated = Array.from(new Set(carIds.map(normalizeVehicleId))).slice(0, 3);
    localStorage.setItem(KEYS.COMPARE, JSON.stringify(updated));
    return updated;
  },
  toggleCompare(carId: string): string[] {
    const normalized = normalizeVehicleId(carId);
    const list = this.getCompareList();
    if (list.includes(normalized)) {
      const updated = list.filter(id => id !== normalized);
      localStorage.setItem(KEYS.COMPARE, JSON.stringify(updated));
      return updated;
    } else {
      if (list.length >= 3) {
        const updated = [...list.slice(1), normalized];
        localStorage.setItem(KEYS.COMPARE, JSON.stringify(updated));
        return updated;
      }
      const updated = [...list, normalized];
      localStorage.setItem(KEYS.COMPARE, JSON.stringify(updated));
      return updated;
    }
  },

  getTestDrives(): TestDriveEnquiry[] {
    try {
      const val = localStorage.getItem(KEYS.TEST_DRIVES);
      return val ? JSON.parse(val) : [];
    } catch {
      return [];
    }
  },
  addTestDrive(enquiry: Omit<TestDriveEnquiry, 'id' | 'createdAt' | 'status'>): TestDriveEnquiry {
    const list = this.getTestDrives();
    const newEnquiry: TestDriveEnquiry = {
      ...enquiry,
      id: `td-${Date.now()}`,
      createdAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      status: 'Confirmed'
    };
    const updated = [newEnquiry, ...list];
    localStorage.setItem(KEYS.TEST_DRIVES, JSON.stringify(updated));
    return newEnquiry;
  },
  updateTestDriveStatus(id: string, status: TestDriveEnquiry['status']): TestDriveEnquiry[] {
    const list = this.getTestDrives();
    const updated = list.map(td => (td.id === id ? { ...td, status } : td));
    localStorage.setItem(KEYS.TEST_DRIVES, JSON.stringify(updated));
    return updated;
  },

  getPurchaseStage(): string {
    return localStorage.getItem(KEYS.PURCHASE_STAGE) || 'SHORTLIST';
  },
  setPurchaseStage(stage: string): void {
    localStorage.setItem(KEYS.PURCHASE_STAGE, stage);
  }
};
