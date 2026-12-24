import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { vehicleDb } from '../data/db/vehicleDatabase';
import { convertModelToUIVehicle } from '../services/dataAdapter';
import { useRegistryVersion } from '../hooks/useRegistryVersion';
import { BrandLogo } from '../components/ui/BrandLogo';
import { VehicleCard } from '../components/ui/VehicleCard';
import { Vehicle } from '../types/car';
import {
  ChevronRight,
  ExternalLink,
  Sparkles,
  Clock,
  Fuel,
  Plus,
  Car
} from 'lucide-react';

interface CategoryGroup {
  key: string;
  title: string;
  filter: (v: Vehicle) => boolean;
}

const CATEGORY_GROUPS: CategoryGroup[] = [
  { key: 'hatchbacks', title: 'Hatchbacks', filter: v => v.bodyType === 'Hatchback' },
  { key: 'sedans', title: 'Sedans', filter: v => v.bodyType === 'Sedan' },
  { key: 'compact-suvs', title: 'Compact SUVs', filter: v => v.bodyType === 'Compact SUV' },
  { key: 'suvs', title: 'SUVs & Crossovers', filter: v => v.bodyType === 'SUV' || v.bodyType === 'Coupe SUV' || v.bodyType === 'Crossover' },
  { key: 'mpvs', title: 'MPVs', filter: v => v.bodyType === 'MPV' || v.bodyType === 'MUV' },
  { key: 'evs', title: 'Electric Vehicles', filter: v => v.fuelTypes.includes('Electric') },
  { key: 'luxury', title: 'Luxury Vehicles', filter: v => v.startingPriceLakhs >= 35 }
];

export const ManufacturerDetailPage: React.FC = () => {
  const { brandSlug } = useParams<{ brandSlug: string }>();
  const registryVersion = useRegistryVersion();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const data = useMemo(() => {
    void registryVersion;
    const brand = vehicleDb.getBrandBySlug(brandSlug || '');
    if (!brand) return null;
    const models = vehicleDb.getModelsByBrandId(brand.id, false);
    const vehicles = models
      .map(m => convertModelToUIVehicle(m.id))
      .filter(Boolean) as Vehicle[];
    return { brand, vehicles };
  }, [brandSlug, registryVersion]);

  if (!data) {
    return (
      <div className="driveiq-page min-h-[60vh] items-center justify-center text-center">
        <h1 className="type-section text-white">Manufacturer Not Found</h1>
        <p className="type-body text-slate-400">
          No automobile company matching "{brandSlug}" was found in DriveIQ.
        </p>
        <Link to="/manufacturers" className="btn-driveiq btn-driveiq-primary btn-driveiq-sm">
          Back to All Manufacturers
        </Link>
      </div>
    );
  }

  const { brand, vehicles } = data;
  const recentVehicles = vehicles.filter(
    v => v.launchCategory === 'recently_launched' || v.launchCategory === 'new_ev' || v.launchCategory === 'facelift'
  );
  const upcomingVehicles = vehicles.filter(v => v.marketStatus === 'upcoming' || v.launchCategory === 'upcoming');
  const fuelSet = Array.from(new Set(vehicles.flatMap(v => v.fuelTypes)));
  const minPrice = vehicles.length > 0 ? Math.min(...vehicles.map(v => v.startingPriceLakhs)) : null;
  const maxPrice = vehicles.length > 0 ? Math.max(...vehicles.map(v => v.maxPriceLakhs)) : null;

  const activeGroups = CATEGORY_GROUPS.map(g => ({
    ...g,
    items: vehicles.filter(g.filter)
  })).filter(g => g.items.length > 0);

  return (
    <div className="driveiq-page">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
        <Link to="/" className="hover:text-cyan-400">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
        <Link to="/manufacturers" className="hover:text-cyan-400">Manufacturers</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
        <span className="text-cyan-400 font-semibold">{brand.name}</span>
      </nav>

      {/* Brand Hero Card */}
      <div className="card-level-3 p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-start gap-4 sm:gap-5 max-w-3xl">
          <BrandLogo brand={brand} size="lg" className="!w-16 !h-16 !text-lg" />
          <div className="space-y-1.5">
            <span className="type-meta font-semibold uppercase tracking-wider text-cyan-400 block">
              {brand.country}
            </span>
            <h1 className="type-hero text-white">{brand.name} Cars in India</h1>
            <p className="type-body text-slate-400">{brand.description}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          {brand.website && (
            <a
              href={brand.website}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm"
            >
              Official Website <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          <Link
            to={`/cars?brand=${encodeURIComponent(brand.name)}`}
            className="btn-driveiq btn-driveiq-primary btn-driveiq-sm"
          >
            Filter in Catalog
          </Link>
        </div>
      </div>

      {/* Brand Stats Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 tabular-nums">
        <div className="card-level-1 p-4">
          <span className="type-meta text-slate-400 block">Listed Models</span>
          <span className="text-xl font-extrabold text-white">{vehicles.length}</span>
        </div>
        <div className="card-level-1 p-4">
          <span className="type-meta text-slate-400 block">Price Range</span>
          <span className="text-xl font-extrabold text-emerald-400">
            {minPrice !== null && maxPrice !== null ? `₹${minPrice}L – ₹${maxPrice}L` : 'Not Listed'}
          </span>
        </div>
        <div className="card-level-1 p-4">
          <span className="type-meta text-slate-400 block">Fuel Options</span>
          <span className="text-sm font-bold text-cyan-400 flex items-center gap-1.5 mt-1">
            <Fuel className="w-4 h-4 shrink-0" />
            {fuelSet.length > 0 ? fuelSet.join(' · ') : 'N/A'}
          </span>
        </div>
        <div className="card-level-1 p-4">
          <span className="type-meta text-slate-400 block">Recent / Upcoming</span>
          <span className="text-xl font-extrabold text-amber-400">
            {recentVehicles.length} / {upcomingVehicles.length}
          </span>
        </div>
      </div>

      {vehicles.length === 0 ? (
        <div className="card-level-2 p-10 text-center space-y-3">
          <Car className="w-10 h-10 text-cyan-400 mx-auto" />
          <h2 className="type-card text-white">No {brand.name} Models Catalogued Yet</h2>
          <p className="type-body text-slate-400 max-w-md mx-auto">
            Add verified {brand.name} vehicles, real specifications, and press photos anytime from the Admin Portal.
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            <Link to="/admin" className="btn-driveiq btn-driveiq-primary btn-driveiq-sm">
              <Plus className="w-4 h-4" /> Add {brand.name} Vehicle
            </Link>
            <Link to="/manufacturers" className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm">
              Browse Other Brands
            </Link>
          </div>
        </div>
      ) : (
        <>
          {/* Recently Launched by This Brand */}
          {recentVehicles.length > 0 && (
            <section className="space-y-4">
              <h2 className="type-section text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan-400" /> Recently Launched & Updated
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {recentVehicles.slice(0, 3).map(v => (
                  <VehicleCard key={`recent-${v.id}`} vehicle={v} />
                ))}
              </div>
            </section>
          )}

          {/* Officially Announced Upcoming Models */}
          {upcomingVehicles.length > 0 && (
            <section className="space-y-4">
              <h2 className="type-section text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-400" /> Officially Announced Upcoming Models
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {upcomingVehicles.map(v => (
                  <VehicleCard key={`up-${v.id}`} vehicle={v} />
                ))}
              </div>
            </section>
          )}

          {/* Category Filter Chips (only categories relevant to this brand) */}
          <section className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="type-section text-white">Complete {brand.name} Lineup</h2>
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                <button
                  type="button"
                  aria-pressed={selectedCategory === 'all'}
                  onClick={() => setSelectedCategory('all')}
                  className={`min-h-[40px] px-3.5 rounded-xl border text-xs font-semibold whitespace-nowrap cursor-pointer ${
                    selectedCategory === 'all'
                      ? 'bg-[#2563EB] border-blue-400 text-white'
                      : 'card-level-1 text-slate-300'
                  }`}
                >
                  All ({vehicles.length})
                </button>
                {activeGroups.map(g => (
                  <button
                    key={g.key}
                    type="button"
                    aria-pressed={selectedCategory === g.key}
                    onClick={() => setSelectedCategory(g.key)}
                    className={`min-h-[40px] px-3.5 rounded-xl border text-xs font-semibold whitespace-nowrap cursor-pointer ${
                      selectedCategory === g.key
                        ? 'bg-[#2563EB] border-blue-400 text-white'
                        : 'card-level-1 text-slate-300'
                    }`}
                  >
                    {g.title} ({g.items.length})
                  </button>
                ))}
              </div>
            </div>

            {selectedCategory === 'all' ? (
              <div className="space-y-8">
                {activeGroups.map(group => (
                  <div key={group.key} className="space-y-3">
                    <h3 className="text-lg font-bold text-white border-b border-[var(--border-subtle)] pb-2">
                      {group.title} <span className="text-sm font-normal text-slate-400 tabular-nums">({group.items.length})</span>
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      {group.items.map(v => (
                        <VehicleCard key={`${group.key}-${v.id}`} vehicle={v} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {(activeGroups.find(g => g.key === selectedCategory)?.items || []).map(v => (
                  <VehicleCard key={v.id} vehicle={v} />
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
};
