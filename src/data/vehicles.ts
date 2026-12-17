/*
================================================================================
DRIVEIQ — CENTRAL VEHICLE IMAGE OVERRIDE DICTIONARY
================================================================================

HOW TO MANUALLY CHANGE ANY VEHICLE PHOTO IN DRIVEIQ:

- Option 1 (Recommended): Edit `heroImage` directly in `src/data/db/models.ts`.
- Option 2 (Override): Add a vehicle key below in `VEHICLE_IMAGES_CONFIG`
  (e.g. 'model-creta', 'model-baleno', 'model-xuv700') with `hero`, `front`,
  `side`, `rear`, `interior`, or `dashboard` URLs.

Editing either `models.ts` or `VEHICLE_IMAGES_CONFIG` updates the photo
everywhere across the platform (Homepage, Cars, Finder, Compare, Detail Pages,
Garage, Search, and Admin).

EXAMPLES:
  'model-creta': {
    hero: 'https://your-domain.com/creta.jpg',
    front: 'https://your-domain.com/creta-front.jpg',
    interior: '/images/cars/creta/interior.jpg'
  }
================================================================================
*/

import { Vehicle, VehicleImageSet } from '../types/car';
import { getAllUIVehicles } from '../services/dataAdapter';

// Optional per-model override dictionary (leave empty to use `models.ts` directly)
export const VEHICLE_IMAGES_CONFIG: Record<string, Partial<VehicleImageSet>> = {};

const DEFAULT_FALLBACK_CAR_IMAGE =
  'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80';

// Helper function to resolve image set for any vehicle ID cleanly (exact key match only)
export function getVehicleImageSet(id: string, fallbackHero?: string): VehicleImageSet {
  const cleanId = id.toLowerCase().trim();
  const strippedId = cleanId.replace(/^model-/, '');

  const config =
    VEHICLE_IMAGES_CONFIG[cleanId] ||
    VEHICLE_IMAGES_CONFIG[`model-${strippedId}`] ||
    VEHICLE_IMAGES_CONFIG[strippedId];

  const heroUrl = config?.hero || fallbackHero || DEFAULT_FALLBACK_CAR_IMAGE;

  return {
    hero: heroUrl,
    front: config?.front || heroUrl,
    side: config?.side || heroUrl,
    rear: config?.rear || heroUrl,
    interior: config?.interior || heroUrl,
    dashboard: config?.dashboard || heroUrl
  };
}

// Export complete vehicle dataset with synchronized image properties
export const VEHICLES_DATA: Vehicle[] = getAllUIVehicles().map(v => {
  const imgSet = getVehicleImageSet(v.id, v.image);
  return {
    ...v,
    image: imgSet.hero,
    images: imgSet
  };
});

export function getVehicleById(id: string): Vehicle | undefined {
  return VEHICLES_DATA.find(v => v.id === id);
}
