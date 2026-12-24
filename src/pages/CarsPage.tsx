import React, { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BODY_TYPES, FUEL_TYPES } from '../data/cars';
import { vehicleDb } from '../data/db/vehicleDatabase';
import { getAllUIVehicles } from '../services/dataAdapter';
import { useRegistryVersion } from '../hooks/useRegistryVersion';
import { useApp } from '../context/AppContext';
import { VehicleCard } from '../components/ui/VehicleCard';
import { VehicleImage } from '../components/ui/VehicleImage';
import { BrandLogo } from '../components/ui/BrandLogo';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Filter,
  X,
  SlidersHorizontal,
  Check,
  GitCompare,
  ArrowRight,
  ChevronDown,
  LayoutGrid,
  List,
  Building2
} from 'lucide-react';

type SortOption =
  | 'popularity'
  | 'newest'
  | 'safety'
  | 'mileage'
  | 'priceAsc'
  | 'priceDesc'
  | 'resale'
  | 'maintenance';

const TRANSMISSION_OPTIONS = ['Manual', 'AMT', 'CVT', 'DCT', 'Torque Converter', 'iMT', 'Single Speed'];

export const CarsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const registryVersion = useRegistryVersion();
  const { compareIds, toggleCompare, clearCompare } = useApp();

  const allVehicles = useMemo(() => {
    void registryVersion;
    return getAllUIVehicles();
  }, [registryVersion]);

  const allBrands = useMemo(() => {
    void registryVersion;
    return vehicleDb.getAllBrands();
  }, [registryVersion]);

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [brandSearch, setBrandSearch] = useState('');
  const [selectedBrands, setSelectedBrands] = useState<string[]>(() => {
    const b = searchParams.get('brand');
    return b && b !== 'All' ? [b] : [];
  });
  const [selectedBodies, setSelectedBodies] = useState<string[]>(() => {
    const body = searchParams.get('body');
    return body && body !== 'All' ? [body] : [];
  });
  const [selectedFuels, setSelectedFuels] = useState<string[]>(() => {
    const f = searchParams.get('fuel');
    return f && f !== 'All' ? [f] : [];
  });
  const [selectedTransmissions, setSelectedTransmissions] = useState<string[]>([]);
  const [seatingFilter, setSeatingFilter] = useState<number>(0); // 0 = any
  const [minMileage, setMinMileage] = useState<number>(0); // km/l
  const [engineRange, setEngineRange] = useState<string>('all'); // all | under1200 | 1200to1600 | over1600 | ev
  const [minEvRange, setMinEvRange] = useState<number>(0); // km
  const [maxPrice, setMaxPrice] = useState<number>(() => {
    const p = Number(searchParams.get('maxPrice'));
    return p >= 4 && p <= 70 ? p : 70;
  });
  const [launchFilter, setLaunchFilter] = useState<string>('current');
  const [requireSunroof, setRequireSunroof] = useState(false);
  const [requireADAS, setRequireADAS] = useState(false);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('safety');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [openSections, setOpenSections] = useState({
    bodyTypes: true,
    fuelTypes: true,
    transmission: false,
    advancedSpecs: true,
    marketBudget: true,
    features: true
  });

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  useEffect(() => {
    const body = searchParams.get('body');
    const fuel = searchParams.get('fuel');
    const brand = searchParams.get('brand');
    const maxP = Number(searchParams.get('maxPrice'));
    const q = searchParams.get('q');
    if (body) setSelectedBodies(body === 'All' ? [] : [body]);
    if (fuel) setSelectedFuels(fuel === 'All' ? [] : [fuel]);
    if (brand) setSelectedBrands(brand === 'All' ? [] : [brand]);
    if (maxP >= 4 && maxP <= 70) setMaxPrice(maxP);
    if (q !== null) setSearchQuery(q);
  }, [searchParams]);

  const toggleMultiOption = (
    value: string,
    selected: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter(selected.includes(value) ? selected.filter(v => v !== value) : [...selected, value]);
  };

  const brandCounts = useMemo(() => {
    const map = new Map<string, number>();
    allVehicles.forEach(v => {
      map.set(v.brand, (map.get(v.brand) || 0) + 1);
    });
    return map;
  }, [allVehicles]);

  const searchableBrands = useMemo(() => {
    const q = brandSearch.trim().toLowerCase();
    return allBrands
      .filter(b => (brandCounts.get(b.name) || 0) > 0 || selectedBrands.includes(b.name))
      .filter(b => !q || b.name.toLowerCase().includes(q))
      .sort((a, b) => (brandCounts.get(b.name) || 0) - (brandCounts.get(a.name) || 0));
  }, [allBrands, brandCounts, brandSearch, selectedBrands]);

  const activeFilterCount = [
    selectedBrands.length > 0,
    selectedBodies.length > 0,
    selectedFuels.length > 0,
    selectedTransmissions.length > 0,
    seatingFilter > 0,
    minMileage > 0,
    engineRange !== 'all',
    minEvRange > 0,
    maxPrice < 70,
    launchFilter !== 'current',
    requireSunroof,
    requireADAS,
    searchQuery.trim().length > 0
  ].filter(Boolean).length;

  const filteredCars = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = allVehicles.filter(car => {
      if (launchFilter === 'current' && car.marketStatus && car.marketStatus !== 'current') return false;
      if (launchFilter === 'upcoming' && car.marketStatus !== 'upcoming' && car.launchCategory !== 'upcoming') return false;
      if (launchFilter === 'discontinued' && car.marketStatus !== 'discontinued' && car.launchCategory !== 'discontinued') return false;
      if (launchFilter === 'recently_launched' && car.launchCategory !== 'recently_launched') return false;
      if (launchFilter === 'facelift' && car.launchCategory !== 'facelift') return false;
      if (launchFilter === 'new_ev' && car.launchCategory !== 'new_ev' && !car.fuelTypes.includes('Electric')) return false;

      if (q && !car.name.toLowerCase().includes(q) && !car.brand.toLowerCase().includes(q)) return false;
      if (selectedBrands.length > 0 && !selectedBrands.includes(car.brand)) return false;
      if (selectedBodies.length > 0 && !selectedBodies.includes(car.bodyType)) return false;
      if (selectedFuels.length > 0 && !selectedFuels.some(f => car.fuelTypes.includes(f as any))) return false;
      if (selectedTransmissions.length > 0 && !selectedTransmissions.some(t => car.transmissions.includes(t as any))) return false;
      if (seatingFilter > 0 && (seatingFilter >= 7 ? car.seatingCapacity < 7 : car.seatingCapacity !== seatingFilter)) return false;
      if (car.startingPriceLakhs > maxPrice) return false;

      const isEVOnly = car.fuelTypes.every(f => f === 'Electric');
      if (minMileage > 0) {
        if (isEVOnly) return false;
        const maxKmpl = Math.max(...car.variants.filter(v => v.fuel !== 'Electric').map(v => v.mileageKmpl), 0);
        if (maxKmpl < minMileage) return false;
      }

      if (minEvRange > 0) {
        const evRange = Math.max(...car.variants.filter(v => v.fuel === 'Electric').map(v => v.mileageKmpl), 0);
        if (evRange < minEvRange) return false;
      }

      if (engineRange !== 'all') {
        if (engineRange === 'ev') {
          if (!car.fuelTypes.includes('Electric')) return false;
        } else {
          const ccs = car.variants.map(v => v.engineDisplacementCc || 0).filter(c => c > 0);
          if (ccs.length === 0) return false;
          if (engineRange === 'under1200' && !ccs.some(c => c <= 1200)) return false;
          if (engineRange === '1200to1600' && !ccs.some(c => c > 1200 && c <= 1600)) return false;
          if (engineRange === 'over1600' && !ccs.some(c => c > 1600)) return false;
        }
      }

      if (requireSunroof && !car.variants.some(v => v.hasSunroof)) return false;
      if (requireADAS && !car.variants.some(v => v.hasADAS)) return false;
      return true;
    });

    list.sort((a, b) => {
      if (sortBy === 'priceAsc') return a.startingPriceLakhs - b.startingPriceLakhs;
      if (sortBy === 'priceDesc') return b.startingPriceLakhs - a.startingPriceLakhs;
      if (sortBy === 'safety') return b.ncapRating * 100 + b.safetyScore - (a.ncapRating * 100 + a.safetyScore);
      if (sortBy === 'resale') return b.resaleScore - a.resaleScore;
      if (sortBy === 'maintenance') return b.maintenanceScore - a.maintenanceScore;
      if (sortBy === 'popularity') return (b.popularityScore || 0) - (a.popularityScore || 0);
      if (sortBy === 'newest') {
        const da = a.launchDate || `${a.modelYear || 0}-00`;
        const db = b.launchDate || `${b.modelYear || 0}-00`;
        return db.localeCompare(da);
      }
      if (sortBy === 'mileage') {
        const ma = Math.max(...a.variants.map(v => (v.fuel === 'Electric' ? 0 : v.mileageKmpl)), 0);
        const mb = Math.max(...b.variants.map(v => (v.fuel === 'Electric' ? 0 : v.mileageKmpl)), 0);
        return mb - ma;
      }
      return 0;
    });

    return list;
  }, [
    allVehicles,
    launchFilter,
    searchQuery,
    selectedBrands,
    selectedBodies,
    selectedFuels,
    selectedTransmissions,
    seatingFilter,
    maxPrice,
    minMileage,
    minEvRange,
    engineRange,
    requireSunroof,
    requireADAS,
    sortBy
  ]);

  const resetFilters = () => {
    setSearchQuery('');
    setBrandSearch('');
    setSelectedBrands([]);
    setSelectedBodies([]);
    setSelectedFuels([]);
    setSelectedTransmissions([]);
    setSeatingFilter(0);
    setMinMileage(0);
    setEngineRange('all');
    setMinEvRange(0);
    setMaxPrice(70);
    setLaunchFilter('current');
    setRequireSunroof(false);
    setRequireADAS(false);
  };

  const quickCategories = ['SUV', 'Compact SUV', 'Sedan', 'Hatchback', 'MPV'];
  const bodyOptions = BODY_TYPES.filter(b => b !== 'All');
  const fuelOptions = FUEL_TYPES.filter(f => f !== 'All');

  const compareCars = compareIds
    .map(id => allVehicles.find(c => c.id === id))
    .filter(Boolean) as typeof allVehicles;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="driveiq-page pb-28"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="type-hero text-white">Vehicle Database & Discovery</h1>
          <p className="type-body text-slate-400">
            Select a manufacturer, combine technical filters, and compare verified Indian-market vehicles side-by-side.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsMobileFilterOpen(true)}
            aria-label="Open Vehicle Filters"
            className="lg:hidden btn-driveiq btn-driveiq-secondary btn-driveiq-sm"
          >
            <Filter className="w-4 h-4 text-cyan-400" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[#2563EB] text-white tabular-nums">
                {activeFilterCount}
              </span>
            )}
          </button>

          <Link to="/manufacturers" className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm">
            <Building2 className="w-4 h-4 text-cyan-400" /> All {allBrands.length} Brands
          </Link>

          <span className="px-3.5 py-2 rounded-xl text-xs font-semibold card-level-1 text-cyan-400 tabular-nums">
            {filteredCars.length} / {allVehicles.length} Vehicles
          </span>
        </div>
      </div>

      {/* PROMINENT SEARCHABLE MANUFACTURER SELECTOR */}
      <div className="card-level-2 p-4 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-white">
              Choose Manufacturer
            </span>
            {selectedBrands.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedBrands([])}
                className="text-xs text-cyan-400 hover:underline font-semibold ml-1 cursor-pointer"
              >
                Clear ({selectedBrands.length})
              </button>
            )}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={brandSearch}
              onChange={e => setBrandSearch(e.target.value)}
              placeholder="Search manufacturer..."
              aria-label="Search manufacturer"
              className="input-driveiq !min-h-[40px] !py-1.5 !pl-9 text-xs"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            aria-pressed={selectedBrands.length === 0}
            onClick={() => setSelectedBrands([])}
            className={`min-h-[44px] px-3.5 rounded-xl border text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              selectedBrands.length === 0
                ? 'bg-[#2563EB] border-blue-400 text-white'
                : 'card-level-1 text-slate-300 hover:border-cyan-400/50'
            }`}
          >
            All Brands
          </button>

          {searchableBrands.map(brand => {
            const active = selectedBrands.includes(brand.name);
            const count = brandCounts.get(brand.name) || 0;
            return (
              <button
                key={brand.id}
                type="button"
                aria-pressed={active}
                onClick={() => toggleMultiOption(brand.name, selectedBrands, setSelectedBrands)}
                className={`min-h-[44px] pl-1.5 pr-3 rounded-xl border text-xs font-semibold whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#2563EB] border-blue-400 text-white'
                    : 'card-level-1 text-slate-300 hover:border-cyan-400/50'
                }`}
              >
                <BrandLogo brand={brand} size="sm" className="!w-7 !h-7 !text-[9px]" />
                <span>{brand.name}</span>
                <span className={`text-[11px] tabular-nums ${active ? 'text-white/80' : 'text-slate-400'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Body Type / EV Bar */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        <button
          type="button"
          onClick={() => setSelectedBodies([])}
          className={`min-h-[40px] px-3.5 rounded-full text-xs font-bold whitespace-nowrap border cursor-pointer ${
            selectedBodies.length === 0
              ? 'bg-cyan-500 text-slate-950 border-cyan-400'
              : 'card-level-1 text-slate-300 hover:border-cyan-400/50'
          }`}
        >
          All Body Types
        </button>
        {quickCategories.map(cat => {
          const active = selectedBodies.includes(cat);
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => toggleMultiOption(cat, selectedBodies, setSelectedBodies)}
              className={`min-h-[40px] px-3.5 rounded-full text-xs font-bold whitespace-nowrap border flex items-center gap-1.5 cursor-pointer ${
                active
                  ? 'bg-cyan-500/20 text-cyan-400 border-cyan-400'
                  : 'card-level-1 text-slate-300 hover:border-cyan-400/50'
              }`}
            >
              {active && <Check className="w-3 h-3" />}
              {cat}
            </button>
          );
        })}
        <button
          type="button"
          aria-pressed={selectedFuels.includes('Electric')}
          onClick={() => toggleMultiOption('Electric', selectedFuels, setSelectedFuels)}
          className={`min-h-[40px] px-3.5 rounded-full text-xs font-bold whitespace-nowrap border flex items-center gap-1.5 cursor-pointer ${
            selectedFuels.includes('Electric')
              ? 'bg-emerald-500 text-slate-950 border-emerald-400'
              : 'card-level-1 text-emerald-400 border-emerald-500/35 hover:border-emerald-400'
          }`}
        >
          {selectedFuels.includes('Electric') && <Check className="w-3 h-3" />}
          ⚡ Electric
        </button>
      </div>

      {/* Main Content Layout: Desktop Sidebar + Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block lg:col-span-3 card-level-2 p-5 space-y-5 sticky top-20 max-h-[82vh] overflow-y-auto">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
              </h2>
            </div>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs text-cyan-400 hover:underline font-semibold cursor-pointer"
              >
                Clear All
              </button>
            )}
          </div>

          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search brand or model..."
              aria-label="Search vehicles"
              className="input-driveiq !pl-10 text-xs"
            />
          </div>

          {/* Launch Status & Budget */}
          <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => toggleSection('marketBudget')}
              aria-expanded={openSections.marketBudget}
              className="flex items-center gap-1.5 text-[11px] font-bold text-slate-300 uppercase tracking-wider w-full text-left cursor-pointer"
            >
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openSections.marketBudget ? '' : '-rotate-90'}`} />
              Launch Status & Budget
            </button>

            {openSections.marketBudget && (
              <div className="space-y-3">
                <div>
                  <label htmlFor="launch-desktop" className="text-[11px] text-slate-400 block mb-1">
                    Launch Status
                  </label>
                  <select
                    id="launch-desktop"
                    value={launchFilter}
                    onChange={e => setLaunchFilter(e.target.value)}
                    className="input-driveiq !min-h-[42px] text-xs"
                  >
                    <option value="current">Current Models</option>
                    <option value="recently_launched">Recently Launched</option>
                    <option value="facelift">Facelift Models</option>
                    <option value="new_ev">Electric Vehicles</option>
                    <option value="upcoming">Upcoming Announced</option>
                    <option value="discontinued">Discontinued</option>
                    <option value="all">All Statuses</option>
                  </select>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-1 tabular-nums">
                    <span>Max Budget</span>
                    <span className="text-cyan-400 font-bold">₹{maxPrice} Lakhs</span>
                  </div>
                  <input
                    type="range"
                    aria-label="Max Budget in Lakhs"
                    min={4}
                    max={70}
                    step={1}
                    value={maxPrice}
                    onChange={e => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-cyan-400"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Body Types */}
          <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => toggleSection('bodyTypes')}
              aria-expanded={openSections.bodyTypes}
              className="flex items-center gap-1.5 text-[11px] font-bold text-slate-300 uppercase tracking-wider w-full text-left cursor-pointer"
            >
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openSections.bodyTypes ? '' : '-rotate-90'}`} />
              Body Type
            </button>
            {openSections.bodyTypes && (
              <div className="flex flex-wrap gap-1.5">
                {bodyOptions.map(body => {
                  const active = selectedBodies.includes(body);
                  return (
                    <button
                      key={body}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleMultiOption(body, selectedBodies, setSelectedBodies)}
                      className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold cursor-pointer ${
                        active
                          ? 'bg-[#2563EB] border-blue-400 text-white'
                          : 'card-level-1 text-slate-300 hover:border-cyan-400/50'
                      }`}
                    >
                      {body}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Fuel Types */}
          <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => toggleSection('fuelTypes')}
              aria-expanded={openSections.fuelTypes}
              className="flex items-center gap-1.5 text-[11px] font-bold text-slate-300 uppercase tracking-wider w-full text-left cursor-pointer"
            >
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openSections.fuelTypes ? '' : '-rotate-90'}`} />
              Fuel Type
            </button>
            {openSections.fuelTypes && (
              <div className="flex flex-wrap gap-1.5">
                {fuelOptions.map(fuel => {
                  const active = selectedFuels.includes(fuel);
                  return (
                    <button
                      key={fuel}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleMultiOption(fuel, selectedFuels, setSelectedFuels)}
                      className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold cursor-pointer ${
                        active
                          ? 'bg-[#2563EB] border-blue-400 text-white'
                          : 'card-level-1 text-slate-300 hover:border-cyan-400/50'
                      }`}
                    >
                      {fuel}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Transmission */}
          <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => toggleSection('transmission')}
              aria-expanded={openSections.transmission}
              className="flex items-center gap-1.5 text-[11px] font-bold text-slate-300 uppercase tracking-wider w-full text-left cursor-pointer"
            >
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openSections.transmission ? '' : '-rotate-90'}`} />
              Transmission
            </button>
            {openSections.transmission && (
              <div className="flex flex-wrap gap-1.5">
                {TRANSMISSION_OPTIONS.map(tx => {
                  const active = selectedTransmissions.includes(tx);
                  return (
                    <button
                      key={tx}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleMultiOption(tx, selectedTransmissions, setSelectedTransmissions)}
                      className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold cursor-pointer ${
                        active
                          ? 'bg-[#2563EB] border-blue-400 text-white'
                          : 'card-level-1 text-slate-300 hover:border-cyan-400/50'
                      }`}
                    >
                      {tx}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Advanced Technical Filters */}
          <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => toggleSection('advancedSpecs')}
              aria-expanded={openSections.advancedSpecs}
              className="flex items-center gap-1.5 text-[11px] font-bold text-slate-300 uppercase tracking-wider w-full text-left cursor-pointer"
            >
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openSections.advancedSpecs ? '' : '-rotate-90'}`} />
              Seats, Mileage, Engine & EV
            </button>

            {openSections.advancedSpecs && (
              <div className="space-y-3 text-xs">
                <div>
                  <label htmlFor="seating-desktop" className="text-[11px] text-slate-400 block mb-1">
                    Seating Capacity
                  </label>
                  <select
                    id="seating-desktop"
                    value={seatingFilter}
                    onChange={e => setSeatingFilter(Number(e.target.value))}
                    className="input-driveiq !min-h-[40px] text-xs"
                  >
                    <option value={0}>Any Seating</option>
                    <option value={4}>4 Seater</option>
                    <option value={5}>5 Seater</option>
                    <option value={6}>6 Seater</option>
                    <option value={7}>7+ Seater</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="engine-desktop" className="text-[11px] text-slate-400 block mb-1">
                    Engine Capacity / EV
                  </label>
                  <select
                    id="engine-desktop"
                    value={engineRange}
                    onChange={e => setEngineRange(e.target.value)}
                    className="input-driveiq !min-h-[40px] text-xs"
                  >
                    <option value="all">Any Displacement</option>
                    <option value="under1200">Up to 1200 cc</option>
                    <option value="1200to1600">1201 – 1600 cc</option>
                    <option value="over1600">Above 1600 cc</option>
                    <option value="ev">Pure Electric (EV)</option>
                  </select>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-slate-300 mb-1 tabular-nums">
                    <span>Min Mileage</span>
                    <span className="text-emerald-400 font-bold">{minMileage > 0 ? `${minMileage}+ km/l` : 'Any'}</span>
                  </div>
                  <input
                    type="range"
                    aria-label="Minimum mileage in km/l"
                    min={0}
                    max={28}
                    step={2}
                    value={minMileage}
                    onChange={e => setMinMileage(Number(e.target.value))}
                    className="w-full accent-emerald-400"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-slate-300 mb-1 tabular-nums">
                    <span>Min EV Range</span>
                    <span className="text-cyan-400 font-bold">{minEvRange > 0 ? `${minEvRange}+ km` : 'Any'}</span>
                  </div>
                  <input
                    type="range"
                    aria-label="Minimum EV range in km"
                    min={0}
                    max={600}
                    step={50}
                    value={minEvRange}
                    onChange={e => setMinEvRange(Number(e.target.value))}
                    className="w-full accent-cyan-400"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Features */}
          <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => toggleSection('features')}
              aria-expanded={openSections.features}
              className="flex items-center gap-1.5 text-[11px] font-bold text-slate-300 uppercase tracking-wider w-full text-left cursor-pointer"
            >
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openSections.features ? '' : '-rotate-90'}`} />
              Key Features
            </button>
            {openSections.features && (
              <div className="space-y-2 text-xs">
                <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                  <input
                    type="checkbox"
                    checked={requireSunroof}
                    onChange={e => setRequireSunroof(e.target.checked)}
                    className="accent-cyan-400 rounded"
                  />
                  Has Sunroof
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                  <input
                    type="checkbox"
                    checked={requireADAS}
                    onChange={e => setRequireADAS(e.target.checked)}
                    className="accent-cyan-400 rounded"
                  />
                  Has ADAS (Level 2)
                </label>
              </div>
            )}
          </div>
        </aside>

        {/* Right Section: Toolbar + Grid */}
        <section className="lg:col-span-9 space-y-5" aria-label="Vehicle Results">
          <div className="card-level-1 p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/25 text-xs font-bold text-cyan-400 tabular-nums">
                {filteredCars.length} {filteredCars.length === 1 ? 'Vehicle' : 'Vehicles'}
              </span>

              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="hidden sm:inline font-semibold">Sort:</span>
                <select
                  aria-label="Sort Vehicles"
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value as SortOption)}
                  className="input-driveiq !min-h-[40px] !py-1 text-xs font-medium"
                >
                  <option value="safety">Highest Safety Rating</option>
                  <option value="newest">Newest Launch</option>
                  <option value="popularity">Most Popular</option>
                  <option value="mileage">Best Mileage (km/l)</option>
                  <option value="priceAsc">Price: Low to High</option>
                  <option value="priceDesc">Price: High to Low</option>
                  <option value="resale">Best Resale Value</option>
                  <option value="maintenance">Lowest Maintenance</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2 ml-auto">
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="min-h-[40px] px-3 rounded-lg text-xs font-semibold text-cyan-400 hover:bg-cyan-500/10 border border-cyan-500/30 cursor-pointer"
                >
                  Clear All ({activeFilterCount})
                </button>
              )}

              <div className="flex items-center card-level-2 p-0.5 rounded-lg" role="group" aria-label="View Mode">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid View"
                  aria-pressed={viewMode === 'grid'}
                  className={`min-w-[36px] min-h-[36px] flex items-center justify-center rounded-md cursor-pointer ${
                    viewMode === 'grid' ? 'bg-[#2563EB] text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label="List View"
                  aria-pressed={viewMode === 'list'}
                  className={`min-w-[36px] min-h-[36px] flex items-center justify-center rounded-md cursor-pointer ${
                    viewMode === 'list' ? 'bg-[#2563EB] text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {filteredCars.length === 0 ? (
            <div className="card-level-3 p-10 text-center space-y-4">
              <h2 className="type-card text-white">No Matching Vehicles Found</h2>
              <p className="type-body text-slate-400 max-w-md mx-auto">
                Try clearing a few filters or broadening your budget, mileage, or engine capacity criteria.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="btn-driveiq btn-driveiq-primary btn-driveiq-sm"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5'
                  : 'flex flex-col gap-4'
              }
            >
              {filteredCars.map(car => (
                <VehicleCard key={car.id} vehicle={car} layout={viewMode} />
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Floating Compare Dock */}
      {compareCars.length > 0 && (
        <div className="fixed bottom-[68px] xl:bottom-4 left-3 right-3 z-30 max-w-4xl mx-auto">
          <div className="card-level-3 p-3 sm:p-4 border border-cyan-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <span className="type-meta font-semibold text-cyan-400 uppercase shrink-0 flex items-center gap-1">
                <GitCompare className="w-3.5 h-3.5" /> Compare ({compareCars.length}/3):
              </span>
              {compareCars.map(car => (
                <div key={car.id} className="card-level-1 flex items-center gap-2 px-2.5 py-1.5 max-w-full">
                  <div className="w-7 h-5 rounded overflow-hidden shrink-0 bg-[#080D18]">
                    <VehicleImage src={car.images.hero || car.image} alt={car.name} />
                  </div>
                  <span className="type-meta font-semibold text-white truncate max-w-[120px] sm:max-w-[160px]">{car.name}</span>
                  <button
                    type="button"
                    onClick={() => toggleCompare(car.id)}
                    aria-label={`Remove ${car.name} from compare dock`}
                    className="text-slate-400 hover:text-white cursor-pointer p-0.5 shrink-0"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 shrink-0 justify-end">
              <button type="button" onClick={clearCompare} className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm">
                Clear
              </button>
              <Link to="/compare" className="btn-driveiq btn-driveiq-primary btn-driveiq-sm">
                Compare Now ({compareCars.length}) <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Filter Sheet */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/80 backdrop-blur-md p-0 sm:p-4"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              className="w-full max-w-lg card-level-3 p-5 rounded-t-3xl sm:rounded-2xl max-h-[85vh] overflow-y-auto space-y-5"
            >
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Filter className="w-4 h-4 text-cyan-400" /> Filters ({activeFilterCount})
                </h3>
                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(false)}
                  aria-label="Close Filter Sheet"
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg card-level-1 text-slate-300 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 text-xs">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search brand or model..."
                  className="input-driveiq"
                />

                <div>
                  <label htmlFor="launch-mobile" className="text-slate-400 block mb-1">Launch Status</label>
                  <select
                    id="launch-mobile"
                    value={launchFilter}
                    onChange={e => setLaunchFilter(e.target.value)}
                    className="input-driveiq"
                  >
                    <option value="current">Current Models</option>
                    <option value="recently_launched">Recently Launched</option>
                    <option value="facelift">Facelift Models</option>
                    <option value="new_ev">Electric Vehicles</option>
                    <option value="upcoming">Upcoming Announced</option>
                    <option value="discontinued">Discontinued</option>
                    <option value="all">All Statuses</option>
                  </select>
                </div>

                <div>
                  <div className="flex justify-between mb-1 tabular-nums">
                    <span className="text-slate-300">Max Budget</span>
                    <span className="text-cyan-400 font-bold">₹{maxPrice} Lakhs</span>
                  </div>
                  <input
                    type="range"
                    min={4}
                    max={70}
                    value={maxPrice}
                    onChange={e => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-cyan-400"
                  />
                </div>

                <div>
                  <span className="text-slate-400 block mb-1.5">Transmission</span>
                  <div className="flex flex-wrap gap-1.5">
                    {TRANSMISSION_OPTIONS.map(tx => {
                      const active = selectedTransmissions.includes(tx);
                      return (
                        <button
                          key={tx}
                          type="button"
                          onClick={() => toggleMultiOption(tx, selectedTransmissions, setSelectedTransmissions)}
                          className={`px-3 py-1.5 rounded-lg border font-semibold ${
                            active ? 'bg-[#2563EB] border-blue-400 text-white' : 'card-level-1 text-slate-300'
                          }`}
                        >
                          {tx}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="seating-mobile" className="text-slate-400 block mb-1">Seating</label>
                    <select
                      id="seating-mobile"
                      value={seatingFilter}
                      onChange={e => setSeatingFilter(Number(e.target.value))}
                      className="input-driveiq"
                    >
                      <option value={0}>Any</option>
                      <option value={4}>4 Seater</option>
                      <option value={5}>5 Seater</option>
                      <option value={6}>6 Seater</option>
                      <option value={7}>7+ Seater</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="engine-mobile" className="text-slate-400 block mb-1">Engine / EV</label>
                    <select
                      id="engine-mobile"
                      value={engineRange}
                      onChange={e => setEngineRange(e.target.value)}
                      className="input-driveiq"
                    >
                      <option value="all">Any</option>
                      <option value="under1200">≤ 1200 cc</option>
                      <option value="1200to1600">1201–1600 cc</option>
                      <option value="over1600">&gt; 1600 cc</option>
                      <option value="ev">Electric (EV)</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-slate-300">
                    <input type="checkbox" checked={requireSunroof} onChange={e => setRequireSunroof(e.target.checked)} className="accent-cyan-400" />
                    Sunroof
                  </label>
                  <label className="flex items-center gap-2 text-slate-300">
                    <input type="checkbox" checked={requireADAS} onChange={e => setRequireADAS(e.target.checked)} className="accent-cyan-400" />
                    ADAS L2
                  </label>
                </div>
              </div>

              <div className="flex gap-3 pt-3 border-t border-[var(--border-subtle)]">
                <button type="button" onClick={resetFilters} className="btn-driveiq btn-driveiq-secondary flex-1">
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="btn-driveiq btn-driveiq-primary flex-1"
                >
                  Show {filteredCars.length} Cars
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
