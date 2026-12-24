import {
  Brand,
  DriveIQScores,
  OwnershipProfile,
  ResaleProfile,
  SafetyProfile,
  Variant,
  VehicleImageRecord,
  VehicleModel
} from '../types/database';

/*
================================================================================
DRIVEIQ — PERSISTENT REGISTRY OVERLAY SERVICE (LOCALSTORAGE)
================================================================================
Stores administrator additions & edits (manufacturers, vehicles, variants,
specs, safety, ownership, resale, and 10-angle verified image records) in
LocalStorage without modifying static seed files, enabling live updates across
all pages and full JSON export/import backup.
================================================================================
*/

const REGISTRY_KEY = 'driveiq_registry_v2';
const ADMIN_AUTH_KEY = 'driveiq_admin_session_v1';
const REGISTRY_EVENT = 'driveiq-registry-updated';

export interface RegistryLogEntry {
  id: string;
  timestamp: string;
  action: string;
  entityType: 'brand' | 'vehicle' | 'variant' | 'image' | 'system';
  summary: string;
}

export interface CustomVehicleBundle {
  model: VehicleModel;
  variants: Variant[];
  safety?: SafetyProfile;
  ownership?: OwnershipProfile;
  resale?: ResaleProfile;
  scores?: DriveIQScores;
}

export interface RegistryState {
  version: 2;
  brands: Record<string, Brand>; // added or edited brands keyed by brand.id
  vehicles: Record<string, CustomVehicleBundle>; // added or edited vehicles keyed by model.id
  deletedVehicleIds: string[];
  images: Record<string, VehicleImageRecord[]>; // keyed by model.id
  logs: RegistryLogEntry[];
}

const EMPTY_STATE: RegistryState = {
  version: 2,
  brands: {},
  vehicles: {},
  deletedVehicleIds: [],
  images: {},
  logs: []
};

function safeReadState(): RegistryState {
  if (typeof window === 'undefined') return EMPTY_STATE;
  try {
    const raw = localStorage.getItem(REGISTRY_KEY);
    if (!raw) return EMPTY_STATE;
    const parsed = JSON.parse(raw) as Partial<RegistryState>;
    if (parsed.version !== 2) return EMPTY_STATE;
    return {
      version: 2,
      brands: parsed.brands && typeof parsed.brands === 'object' ? parsed.brands : {},
      vehicles: parsed.vehicles && typeof parsed.vehicles === 'object' ? parsed.vehicles : {},
      deletedVehicleIds: Array.isArray(parsed.deletedVehicleIds) ? parsed.deletedVehicleIds : [],
      images: parsed.images && typeof parsed.images === 'object' ? parsed.images : {},
      logs: Array.isArray(parsed.logs) ? parsed.logs.slice(0, 100) : []
    };
  } catch {
    return EMPTY_STATE;
  }
}

function safeWriteState(state: RegistryState): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(REGISTRY_KEY, JSON.stringify(state));
    window.dispatchEvent(new CustomEvent(REGISTRY_EVENT));
  } catch {
    // ignore storage quota errors gracefully
  }
}

function appendLog(
  state: RegistryState,
  action: string,
  entityType: RegistryLogEntry['entityType'],
  summary: string
): RegistryState {
  const entry: RegistryLogEntry = {
    id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toISOString(),
    action,
    entityType,
    summary
  };
  return {
    ...state,
    logs: [entry, ...state.logs].slice(0, 100)
  };
}

export const registryService = {
  getState(): RegistryState {
    return safeReadState();
  },

  subscribe(listener: () => void): () => void {
    if (typeof window === 'undefined') return () => {};
    window.addEventListener(REGISTRY_EVENT, listener);
    window.addEventListener('storage', listener);
    return () => {
      window.removeEventListener(REGISTRY_EVENT, listener);
      window.removeEventListener('storage', listener);
    };
  },

  // --- Manufacturers ---
  saveBrand(brand: Brand, isNew: boolean): RegistryState {
    const state = safeReadState();
    const next: RegistryState = {
      ...state,
      brands: { ...state.brands, [brand.id]: brand }
    };
    const logged = appendLog(next, isNew ? 'CREATE' : 'UPDATE', 'brand', `${isNew ? 'Added' : 'Updated'} manufacturer ${brand.name}`);
    safeWriteState(logged);
    return logged;
  },

  // --- Vehicles ---
  saveVehicleBundle(bundle: CustomVehicleBundle, isNew: boolean): RegistryState {
    const state = safeReadState();
    const today = new Date().toISOString().slice(0, 10);
    const updatedBundle: CustomVehicleBundle = {
      ...bundle,
      model: {
        ...bundle.model,
        lastUpdated: today
      }
    };
    const next: RegistryState = {
      ...state,
      vehicles: { ...state.vehicles, [bundle.model.id]: updatedBundle },
      deletedVehicleIds: state.deletedVehicleIds.filter(id => id !== bundle.model.id)
    };
    const logged = appendLog(
      next,
      isNew ? 'CREATE' : 'UPDATE',
      'vehicle',
      `${isNew ? 'Added' : 'Updated'} ${bundle.model.name} (${bundle.variants.length} variant${bundle.variants.length === 1 ? '' : 's'})`
    );
    safeWriteState(logged);
    return logged;
  },

  deleteVehicle(modelId: string, modelName: string): RegistryState {
    const state = safeReadState();
    const vehiclesCopy = { ...state.vehicles };
    delete vehiclesCopy[modelId];
    const deleted = state.deletedVehicleIds.includes(modelId)
      ? state.deletedVehicleIds
      : [...state.deletedVehicleIds, modelId];
    const next: RegistryState = {
      ...state,
      vehicles: vehiclesCopy,
      deletedVehicleIds: deleted
    };
    const logged = appendLog(next, 'DELETE', 'vehicle', `Removed ${modelName} from registry`);
    safeWriteState(logged);
    return logged;
  },

  // --- 10-Angle Image Gallery Records ---
  getImagesForVehicle(modelId: string): VehicleImageRecord[] {
    return safeReadState().images[modelId] || [];
  },

  saveImagesForVehicle(modelId: string, vehicleName: string, records: VehicleImageRecord[]): RegistryState {
    const state = safeReadState();
    const normalized = records.map((r, idx) => ({ ...r, sortOrder: idx }));
    const next: RegistryState = {
      ...state,
      images: { ...state.images, [modelId]: normalized }
    };
    const logged = appendLog(next, 'UPDATE', 'image', `Updated ${normalized.length} gallery image${normalized.length === 1 ? '' : 's'} for ${vehicleName}`);
    safeWriteState(logged);
    return logged;
  },

  // --- Export / Import / Reset ---
  exportJson(): string {
    return JSON.stringify(safeReadState(), null, 2);
  },

  importJson(rawJson: string): { ok: boolean; message: string } {
    try {
      const parsed = JSON.parse(rawJson) as Partial<RegistryState>;
      if (!parsed || typeof parsed !== 'object' || parsed.version !== 2) {
        return { ok: false, message: 'Invalid registry JSON format (expected version 2).' };
      }
      const next: RegistryState = {
        version: 2,
        brands: parsed.brands && typeof parsed.brands === 'object' ? parsed.brands : {},
        vehicles: parsed.vehicles && typeof parsed.vehicles === 'object' ? parsed.vehicles : {},
        deletedVehicleIds: Array.isArray(parsed.deletedVehicleIds) ? parsed.deletedVehicleIds : [],
        images: parsed.images && typeof parsed.images === 'object' ? parsed.images : {},
        logs: Array.isArray(parsed.logs) ? parsed.logs.slice(0, 100) : []
      };
      const logged = appendLog(next, 'IMPORT', 'system', 'Imported registry JSON backup');
      safeWriteState(logged);
      return { ok: true, message: 'Registry imported successfully.' };
    } catch {
      return { ok: false, message: 'Could not parse JSON file. Please verify syntax.' };
    }
  },

  resetAll(): void {
    safeWriteState(
      appendLog(EMPTY_STATE, 'RESET', 'system', 'Reset local admin registry to default seed database')
    );
  },

  // --- Lightweight Local Admin Session Guard ---
  isAdminUnlocked(): boolean {
    if (typeof window === 'undefined') return false;
    try {
      return sessionStorage.getItem(ADMIN_AUTH_KEY) === '1';
    } catch {
      return false;
    }
  },

  unlockAdmin(): void {
    if (typeof window === 'undefined') return;
    try {
      sessionStorage.setItem(ADMIN_AUTH_KEY, '1');
    } catch {
      // ignore
    }
  },

  lockAdmin(): void {
    if (typeof window === 'undefined') return;
    try {
      sessionStorage.removeItem(ADMIN_AUTH_KEY);
    } catch {
      // ignore
    }
  }
};
