import { UserProfile, TestDriveEnquiry } from '../types/car';

const KEYS = {
  THEME: 'driveiq_theme',
  PROFILE: 'driveiq_user_profile',
  SHORTLIST: 'driveiq_shortlist_ids',
  COMPARE: 'driveiq_compare_ids',
  TEST_DRIVES: 'driveiq_test_drives',
  PURCHASE_STAGE: 'driveiq_purchase_stage',
  SAVED_CALCS: 'driveiq_saved_calcs',
  WIZARD_PROGRESS: 'driveiq_wizard_progress_v1'
};

export interface SavedWizardProgress {
  version: 1;
  step: number;
  profile: UserProfile;
  updatedAt: string;
}

const VALID_STEPS_MIN = 1;
const VALID_STEPS_MAX = 5;

function isValidNumber(n: unknown, min: number, max: number): n is number {
  return typeof n === 'number' && Number.isFinite(n) && n >= min && n <= max;
}

function sanitizeWizardProfile(raw: unknown): UserProfile | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Partial<UserProfile>;
  if (!isValidNumber(r.budgetLakhs, 5, 100)) return null;
  if (!isValidNumber(r.monthlyKm, 100, 10000)) return null;
  if (!isValidNumber(r.cityPercentage, 0, 100)) return null;
  if (!isValidNumber(r.highwayPercentage, 0, 100)) return null;
  if (!Array.isArray(r.priorities) || r.priorities.length === 0) return null;

  return {
    ...DEFAULT_USER_PROFILE,
    ...r,
    bodyPreferences: Array.isArray(r.bodyPreferences) ? r.bodyPreferences : DEFAULT_USER_PROFILE.bodyPreferences,
    fuelPreferences: Array.isArray(r.fuelPreferences) ? r.fuelPreferences : DEFAULT_USER_PROFILE.fuelPreferences,
    transmissionPreferences: Array.isArray(r.transmissionPreferences)
      ? r.transmissionPreferences
      : DEFAULT_USER_PROFILE.transmissionPreferences,
    desiredFeatures: Array.isArray(r.desiredFeatures) ? r.desiredFeatures : []
  };
}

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

  getWizardProgress(): SavedWizardProgress | null {
    try {
      const raw = localStorage.getItem(KEYS.WIZARD_PROGRESS);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as Partial<SavedWizardProgress>;
      if (parsed.version !== 1) {
        localStorage.removeItem(KEYS.WIZARD_PROGRESS);
        return null;
      }
      if (!isValidNumber(parsed.step, VALID_STEPS_MIN, VALID_STEPS_MAX)) {
        localStorage.removeItem(KEYS.WIZARD_PROGRESS);
        return null;
      }
      const cleanProfile = sanitizeWizardProfile(parsed.profile);
      if (!cleanProfile) {
        localStorage.removeItem(KEYS.WIZARD_PROGRESS);
        return null;
      }
      return {
        version: 1,
        step: Math.round(parsed.step),
        profile: cleanProfile,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString()
      };
    } catch {
      try {
        localStorage.removeItem(KEYS.WIZARD_PROGRESS);
      } catch {
        // ignore storage errors
      }
      return null;
    }
  },
  saveWizardProgress(step: number, profile: UserProfile): void {
    try {
      const payload: SavedWizardProgress = {
        version: 1,
        step: Math.min(VALID_STEPS_MAX, Math.max(VALID_STEPS_MIN, Math.round(step))),
        profile,
        updatedAt: new Date().toISOString()
      };
      localStorage.setItem(KEYS.WIZARD_PROGRESS, JSON.stringify(payload));
    } catch {
      // ignore quota/private-mode storage errors
    }
  },
  clearWizardProgress(): void {
    try {
      localStorage.removeItem(KEYS.WIZARD_PROGRESS);
    } catch {
      // ignore storage errors
    }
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
