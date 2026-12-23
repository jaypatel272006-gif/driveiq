import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CARS_DATA, BRANDS, BODY_TYPES, FUEL_TYPES } from '../data/cars';
import { useApp } from '../context/AppContext';
import { VehicleCard } from '../components/ui/VehicleCard';
import { VehicleImage } from '../components/ui/VehicleImage';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Filter,
  X,
  SlidersHorizontal,
  Sparkles,
  Check,
  GitCompare,
  ArrowRight,
  ChevronDown,
  LayoutGrid,
  List,
} from 'lucide-react';

export const CarsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { compareIds, toggleCompare, clearCompare } = useApp();

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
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
  const [maxPrice, setMaxPrice] = useState<number>(() => {
    const p = Number(searchParams.get('maxPrice'));
    return p >= 4 && p <= 70 ? p : 70;
  });
  const [marketFilter, setMarketFilter] = useState<string>('current');
  const [requireSunroof, setRequireSunroof] = useState(false);
  const [requireADAS, setRequireADAS] = useState(false);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState<'priceAsc' | 'priceDesc' | 'safety' | 'resale' | 'maintenance'>('safety');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [openSections, setOpenSections] = useState({
    brands: true,
    bodyTypes: true,
    fuelTypes: true,
    marketBudget: true,
    features: true,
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

  const activeFilterCount = [
    selectedBrands.length > 0,
    selectedBodies.length > 0,
    selectedFuels.length > 0,
    maxPrice < 70,
    marketFilter !== 'current',
    requireSunroof,
    requireADAS,
    searchQuery.trim().length > 0
  ].filter(Boolean).length;

  const filteredCars = CARS_DATA.filter(car => {
    if (marketFilter !== 'all' && car.marketStatus && car.marketStatus !== marketFilter) {
      return false;
    }
    if (
      searchQuery &&
      !car.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !car.brand.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    if (selectedBrands.length > 0 && !selectedBrands.includes(car.brand)) return false;
    if (selectedBodies.length > 0 && !selectedBodies.includes(car.bodyType)) return false;
    if (selectedFuels.length > 0 && !selectedFuels.some(f => car.fuelTypes.includes(f as any))) return false;
    if (car.startingPriceLakhs > maxPrice) return false;
    if (requireSunroof && !car.variants.some(v => v.hasSunroof)) return false;
    if (requireADAS && !car.variants.some(v => v.hasADAS)) return false;
    return true;
  });

  filteredCars.sort((a, b) => {
    if (sortBy === 'priceAsc') return a.startingPriceLakhs - b.startingPriceLakhs;
    if (sortBy === 'priceDesc') return b.startingPriceLakhs - a.startingPriceLakhs;
    if (sortBy === 'safety') return b.safetyScore - a.safetyScore;
    if (sortBy === 'resale') return b.resaleScore - a.resaleScore;
    if (sortBy === 'maintenance') return a.maintenanceScore - b.maintenanceScore;
    return 0;
  });

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedBrands([]);
    setSelectedBodies([]);
    setSelectedFuels([]);
    setMaxPrice(70);
    setMarketFilter('current');
    setRequireSunroof(false);
    setRequireADAS(false);
  };

  const broadenFilters = () => {
    setMaxPrice(70);
    setSelectedBrands([]);
    setRequireSunroof(false);
    setRequireADAS(false);
  };

  const quickCategories = ['SUV', 'Compact SUV', 'Sedan', 'Hatchback', 'MPV'];
  const brandOptions = BRANDS.filter(b => b !== 'All');
  const bodyOptions = BODY_TYPES.filter(b => b !== 'All');
  const fuelOptions = FUEL_TYPES.filter(f => f !== 'All');

  const compareCars = compareIds
    .map(id => CARS_DATA.find(c => c.id === id))
    .filter(Boolean) as typeof CARS_DATA;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="driveiq-page pb-28"
    >
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Vehicle Database & Discovery</h1>
          <p className="text-xs text-slate-400">
            Select one or more brands, body types, or fuel options at once to shortlist and compare cars.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsMobileFilterOpen(true)}
            aria-label="Open Vehicle Filters"
            className="lg:hidden btn-driveiq btn-driveiq-secondary text-xs flex items-center gap-2"
          >
            <Filter className="w-4 h-4 text-cyan-400" />
            <span>FILTERS</span>
            {activeFilterCount > 0 && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold font-tech-mono bg-cyan-500 text-slate-950">
                {activeFilterCount}
              </span>
            )}
          </button>

          <span className="px-3.5 py-1.5 rounded-lg text-xs font-tech-mono font-bold bg-[#080C14] border border-white/10 text-cyan-400">
            Showing {filteredCars.length} of {CARS_DATA.length} Vehicles
          </span>
        </div>
      </div>

      {/* Multi-Select Quick Discovery Bar */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        <button
          onClick={() => setSelectedBodies([])}
          className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition-all ${
            selectedBodies.length === 0
              ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-md shadow-cyan-500/20'
              : 'bg-[#080C14] text-slate-300 border-white/10 hover:border-cyan-500/40'
          }`}
        >
          All Body Types
        </button>
        {quickCategories.map(cat => {
          const active = selectedBodies.includes(cat);
          return (
            <button
              key={cat}
              onClick={() => toggleMultiOption(cat, selectedBodies, setSelectedBodies)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border flex items-center gap-1.5 transition-all ${
                active
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400'
                  : 'bg-[#080C14] text-slate-300 border-white/10 hover:border-cyan-500/40'
              }`}
            >
              {active && <Check className="w-3 h-3" />}
              {cat}
            </button>
          );
        })}
        <button
          onClick={() => toggleMultiOption('Electric', selectedFuels, setSelectedFuels)}
          className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border flex items-center gap-1.5 transition-all ${
            selectedFuels.includes('Electric')
              ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-md shadow-emerald-500/20'
              : 'bg-[#080C14] text-emerald-300 border-emerald-500/30 hover:border-emerald-400'
          }`}
        >
          {selectedFuels.includes('Electric') && <Check className="w-3 h-3" />}
          ⚡ Electric
        </button>
      </div>

      {/* Main Content Layout: Desktop Sidebar Filter + Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Desktop Multi-Select Filter Panel */}
        <aside className="hidden lg:block lg:col-span-3 card-level-2 p-5 space-y-5 sticky top-20 max-h-[82vh] overflow-y-auto">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                MULTI-FILTERS {activeFilterCount > 0 && `(${activeFilterCount})`}
              </h2>
            </div>
            {activeFilterCount > 0 && (
              <button
                onClick={resetFilters}
                className="text-[11px] font-tech-mono text-cyan-400 hover:underline"
              >
                Reset All
              </button>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="search-desktop" className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Search
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="search-desktop"
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Model, brand..."
                className="input-driveiq !pl-10 text-sm"
              />
            </div>
          </div>

          {/* Multi-Select Brands (Collapsible) */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => toggleSection('brands')}
                aria-expanded={openSections.brands}
                className="flex items-center gap-1.5 text-[10px] font-bold text-slate-300 uppercase tracking-wider hover:text-cyan-300 transition-colors"
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                    openSections.brands ? 'rotate-0' : '-rotate-90'
                  }`}
                />
                <span>Brands ({selectedBrands.length || 'All'})</span>
              </button>
              {selectedBrands.length > 0 && (
                <button onClick={() => setSelectedBrands([])} className="text-[10px] text-cyan-400 hover:underline">
                  Clear
                </button>
              )}
            </div>
            {openSections.brands && (
              <div className="flex flex-wrap gap-1.5">
                {brandOptions.map(b => {
                  const active = selectedBrands.includes(b);
                  return (
                    <button
                      key={b}
                      type="button"
                      onClick={() => toggleMultiOption(b, selectedBrands, setSelectedBrands)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border flex items-center gap-1 transition-all ${
                        active
                          ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-sm shadow-cyan-500/10'
                          : 'bg-[#080C14] border-white/10 text-slate-300 hover:border-white/25'
                      }`}
                    >
                      {active && <Check className="w-3 h-3" />}
                      {b}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Multi-Select Body Types (Collapsible) */}
          <div className="space-y-2.5 pt-2.5 border-t border-white/10">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => toggleSection('bodyTypes')}
                aria-expanded={openSections.bodyTypes}
                className="flex items-center gap-1.5 text-[10px] font-bold text-slate-300 uppercase tracking-wider hover:text-cyan-300 transition-colors"
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                    openSections.bodyTypes ? 'rotate-0' : '-rotate-90'
                  }`}
                />
                <span>Body Types ({selectedBodies.length || 'All'})</span>
              </button>
              {selectedBodies.length > 0 && (
                <button onClick={() => setSelectedBodies([])} className="text-[10px] text-cyan-400 hover:underline">
                  Clear
                </button>
              )}
            </div>
            {openSections.bodyTypes && (
              <div className="flex flex-wrap gap-1.5">
                {bodyOptions.map(b => {
                  const active = selectedBodies.includes(b);
                  return (
                    <button
                      key={b}
                      type="button"
                      onClick={() => toggleMultiOption(b, selectedBodies, setSelectedBodies)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border flex items-center gap-1 transition-all ${
                        active
                          ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-sm shadow-cyan-500/10'
                          : 'bg-[#080C14] border-white/10 text-slate-300 hover:border-white/25'
                      }`}
                    >
                      {active && <Check className="w-3 h-3" />}
                      {b}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Multi-Select Fuel Types (Collapsible) */}
          <div className="space-y-2.5 pt-2.5 border-t border-white/10">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => toggleSection('fuelTypes')}
                aria-expanded={openSections.fuelTypes}
                className="flex items-center gap-1.5 text-[10px] font-bold text-slate-300 uppercase tracking-wider hover:text-cyan-300 transition-colors"
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                    openSections.fuelTypes ? 'rotate-0' : '-rotate-90'
                  }`}
                />
                <span>Fuel Types ({selectedFuels.length || 'All'})</span>
              </button>
              {selectedFuels.length > 0 && (
                <button onClick={() => setSelectedFuels([])} className="text-[10px] text-cyan-400 hover:underline">
                  Clear
                </button>
              )}
            </div>
            {openSections.fuelTypes && (
              <div className="flex flex-wrap gap-1.5">
                {fuelOptions.map(f => {
                  const active = selectedFuels.includes(f);
                  return (
                    <button
                      key={f}
                      type="button"
                      onClick={() => toggleMultiOption(f, selectedFuels, setSelectedFuels)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border flex items-center gap-1 transition-all ${
                        active
                          ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-sm shadow-emerald-500/10'
                          : 'bg-[#080C14] border-white/10 text-slate-300 hover:border-white/25'
                      }`}
                    >
                      {active && <Check className="w-3 h-3" />}
                      {f}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Market Status & Max Budget (Collapsible) */}
          <div className="space-y-3 pt-2.5 border-t border-white/10">
            <button
              type="button"
              onClick={() => toggleSection('marketBudget')}
              aria-expanded={openSections.marketBudget}
              className="flex items-center gap-1.5 text-[10px] font-bold text-slate-300 uppercase tracking-wider hover:text-cyan-300 transition-colors w-full text-left"
            >
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                  openSections.marketBudget ? 'rotate-0' : '-rotate-90'
                }`}
              />
              <span>Budget & Market Status</span>
            </button>

            {openSections.marketBudget && (
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <label htmlFor="market-desktop" className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Market Status
                  </label>
                  <select
                    id="market-desktop"
                    value={marketFilter}
                    onChange={e => setMarketFilter(e.target.value)}
                    className="input-driveiq text-xs py-2"
                  >
                    <option value="current">Current Models</option>
                    <option value="upcoming">Upcoming Launches</option>
                    <option value="discontinued">Discontinued</option>
                    <option value="all">All Models</option>
                  </select>
                </div>

                <div className="space-y-1.5 font-tech-mono">
                  <div className="flex justify-between text-[11px] text-slate-300">
                    <span>Max Budget:</span>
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

          {/* Safety & Premium Features (Collapsible) */}
          <div className="space-y-2.5 pt-2.5 border-t border-white/10">
            <button
              type="button"
              onClick={() => toggleSection('features')}
              aria-expanded={openSections.features}
              className="flex items-center gap-1.5 text-[10px] font-bold text-slate-300 uppercase tracking-wider hover:text-cyan-300 transition-colors w-full text-left"
            >
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                  openSections.features ? 'rotate-0' : '-rotate-90'
                }`}
              />
              <span>Safety & Comfort</span>
            </button>

            {openSections.features && (
              <div className="space-y-2.5 text-xs">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="sunroof-desktop"
                    checked={requireSunroof}
                    onChange={e => setRequireSunroof(e.target.checked)}
                    className="accent-cyan-400 rounded"
                  />
                  <label htmlFor="sunroof-desktop" className="text-slate-300 cursor-pointer">Has Sunroof</label>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="adas-desktop"
                    checked={requireADAS}
                    onChange={e => setRequireADAS(e.target.checked)}
                    className="accent-cyan-400 rounded"
                  />
                  <label htmlFor="adas-desktop" className="text-slate-300 cursor-pointer">Has ADAS (Level 2)</label>
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Right Section: Sort Bar + Vehicle Cards */}
        <section className="lg:col-span-9 space-y-5" aria-label="Vehicle Results">
          
          {/* Top Catalogue Toolbar: Result Count + Sort + Clear + Grid/List Toggle */}
          <div className="card-level-1 p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-[11px] font-tech-mono font-bold text-cyan-300">
                {filteredCars.length} {filteredCars.length === 1 ? 'VEHICLE' : 'VEHICLES'}
              </span>

              <div className="flex items-center gap-2 text-xs text-slate-400 font-tech-mono">
                <span className="hidden sm:inline">SORT:</span>
                <select
                  aria-label="Sort Vehicles"
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value as 'priceAsc' | 'priceDesc' | 'safety' | 'resale' | 'maintenance')}
                  className="bg-[#080C14] border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-500 font-medium"
                >
                  <option value="safety">Highest Safety Rating 🏆</option>
                  <option value="resale">Best Resale Value</option>
                  <option value="maintenance">Lowest Maintenance</option>
                  <option value="priceAsc">Price: Low to High</option>
                  <option value="priceDesc">Price: High to Low</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2.5 ml-auto">
              {activeFilterCount > 0 && (
                <button
                  onClick={resetFilters}
                  className="px-2.5 py-1.5 rounded-lg text-[11px] font-tech-mono text-cyan-400 hover:bg-cyan-500/10 border border-cyan-500/25 transition-colors"
                >
                  Clear All ({activeFilterCount})
                </button>
              )}

              <div
                className="flex items-center bg-[#080C14] border border-white/10 rounded-lg p-0.5"
                role="group"
                aria-label="View Mode"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid View"
                  aria-pressed={viewMode === 'grid'}
                  className={`p-1.5 rounded-md transition-all ${
                    viewMode === 'grid'
                      ? 'bg-cyan-500 text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label="List View"
                  aria-pressed={viewMode === 'list'}
                  className={`p-1.5 rounded-md transition-all ${
                    viewMode === 'list'
                      ? 'bg-cyan-500 text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Active Multi-Filter Pills */}
          {(selectedBrands.length > 0 || selectedBodies.length > 0 || selectedFuels.length > 0) && (
            <div className="flex flex-wrap items-center gap-2 text-[11px]">
              {selectedBrands.map(b => (
                <button
                  key={`pill-b-${b}`}
                  onClick={() => toggleMultiOption(b, selectedBrands, setSelectedBrands)}
                  className="px-2.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 flex items-center gap-1 hover:bg-cyan-500/25 transition-colors"
                >
                  {b} <X className="w-3 h-3" />
                </button>
              ))}
              {selectedBodies.map(b => (
                <button
                  key={`pill-body-${b}`}
                  onClick={() => toggleMultiOption(b, selectedBodies, setSelectedBodies)}
                  className="px-2.5 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 flex items-center gap-1 hover:bg-blue-500/25 transition-colors"
                >
                  {b} <X className="w-3 h-3" />
                </button>
              ))}
              {selectedFuels.map(f => (
                <button
                  key={`pill-f-${f}`}
                  onClick={() => toggleMultiOption(f, selectedFuels, setSelectedFuels)}
                  className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 flex items-center gap-1 hover:bg-emerald-500/25 transition-colors"
                >
                  {f} <X className="w-3 h-3" />
                </button>
              ))}
            </div>
          )}

          {/* Vehicles Grid / List */}
          {filteredCars.length > 0 ? (
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch'
                  : 'grid grid-cols-1 gap-4'
              }
            >
              {filteredCars.map(car => (
                <VehicleCard key={car.id} vehicle={car} layout={viewMode} />
              ))}
            </div>
          ) : (
            <div className="card-level-2 p-12 text-center space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mx-auto border border-cyan-500/30">
                <Search className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white">No Exact Vehicle Matches</h3>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  No vehicles in our database fit all of your active filter criteria simultaneously. Try broadening your budget or clearing feature toggles.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button onClick={broadenFilters} className="btn-driveiq btn-driveiq-primary text-xs">
                  Broaden Filters (Increase Budget)
                </button>
                <button onClick={resetFilters} className="btn-driveiq btn-driveiq-secondary text-xs">
                  Reset All Filters
                </button>
              </div>

              <div className="pt-8 border-t border-white/10 text-left space-y-4">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  Suggested Popular Vehicles You Might Like:
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {CARS_DATA.slice(0, 2).map(car => (
                    <VehicleCard key={car.id} vehicle={car} />
                  ))}
                </div>
              </div>
            </div>
          )}

        </section>
      </div>

      {/* FLOATING COMPARE DOCK */}
      {compareCars.length > 0 && (
        <div className="fixed bottom-[68px] xl:bottom-4 left-3 right-3 z-30 max-w-4xl mx-auto">
          <div className="card-level-3 p-3 sm:p-4 border border-cyan-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <span className="type-meta font-semibold text-cyan-400 uppercase shrink-0 flex items-center gap-1">
                <GitCompare className="w-3.5 h-3.5" /> Compare ({compareCars.length}/3):
              </span>
              {compareCars.map(car => (
                <div
                  key={car.id}
                  className="card-level-1 flex items-center gap-2 px-2.5 py-1.5 max-w-full"
                >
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
              <button
                type="button"
                onClick={clearCompare}
                className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm"
              >
                Clear
              </button>
              <Link
                to="/compare"
                className="btn-driveiq btn-driveiq-primary btn-driveiq-sm"
              >
                Compare Now ({compareCars.length}) <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* MOBILE BOTTOM-SHEET MULTI-FILTER MODAL */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/80 backdrop-blur-md p-0 sm:p-4"
          >
            <motion.div
              initial={{ y: 40, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="w-full max-w-lg card-level-3 p-6 rounded-t-3xl sm:rounded-2xl max-h-[85vh] overflow-y-auto space-y-6"
            >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-cyan-400" />
                <h3 className="text-base font-bold text-white">
                  MULTI-FILTERS {activeFilterCount > 0 && `(${activeFilterCount})`}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                aria-label="Close Filter Sheet"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg card-level-1 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">Search</label>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Model, brand..."
                  className="input-driveiq text-xs py-2.5"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300">Brands (Select 1 or more)</label>
                <div className="flex flex-wrap gap-1.5">
                  {brandOptions.map(b => {
                    const active = selectedBrands.includes(b);
                    return (
                      <button
                        key={b}
                        type="button"
                        onClick={() => toggleMultiOption(b, selectedBrands, setSelectedBrands)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1 ${
                          active ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300' : 'bg-[#080C14] border-white/10 text-slate-300'
                        }`}
                      >
                        {active && <Check className="w-3 h-3" />}
                        {b}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300">Body Types (Select 1 or more)</label>
                <div className="flex flex-wrap gap-1.5">
                  {bodyOptions.map(b => {
                    const active = selectedBodies.includes(b);
                    return (
                      <button
                        key={b}
                        type="button"
                        onClick={() => toggleMultiOption(b, selectedBodies, setSelectedBodies)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1 ${
                          active ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300' : 'bg-[#080C14] border-white/10 text-slate-300'
                        }`}
                      >
                        {active && <Check className="w-3 h-3" />}
                        {b}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300">Fuel Types (Select 1 or more)</label>
                <div className="flex flex-wrap gap-1.5">
                  {fuelOptions.map(f => {
                    const active = selectedFuels.includes(f);
                    return (
                      <button
                        key={f}
                        type="button"
                        onClick={() => toggleMultiOption(f, selectedFuels, setSelectedFuels)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1 ${
                          active ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-[#080C14] border-white/10 text-slate-300'
                        }`}
                      >
                        {active && <Check className="w-3 h-3" />}
                        {f}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">Market Status</label>
                <select
                  value={marketFilter}
                  onChange={e => setMarketFilter(e.target.value)}
                  className="input-driveiq text-xs py-2.5"
                >
                  <option value="current">Current Models</option>
                  <option value="upcoming">Upcoming Launches</option>
                  <option value="discontinued">Discontinued</option>
                  <option value="all">All Models</option>
                </select>
              </div>

              <div className="space-y-2 font-tech-mono pt-2">
                <div className="flex justify-between text-xs text-slate-300">
                  <span>Max Budget:</span>
                  <span className="text-cyan-400 font-bold">₹{maxPrice} Lakhs</span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={70}
                  step={1}
                  value={maxPrice}
                  onChange={e => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </div>

              <div className="space-y-3 pt-3 border-t border-white/10 text-xs">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="sunroof-mobile"
                    checked={requireSunroof}
                    onChange={e => setRequireSunroof(e.target.checked)}
                    className="accent-cyan-400 rounded w-4 h-4"
                  />
                  <label htmlFor="sunroof-mobile" className="text-slate-300">Has Sunroof</label>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="adas-mobile"
                    checked={requireADAS}
                    onChange={e => setRequireADAS(e.target.checked)}
                    className="accent-cyan-400 rounded w-4 h-4"
                  />
                  <label htmlFor="adas-mobile" className="text-slate-300">Has Level-2 ADAS</label>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-white/10">
              <button onClick={resetFilters} className="btn-driveiq btn-driveiq-secondary flex-1 text-xs">
                Reset
              </button>
              <button onClick={() => setIsMobileFilterOpen(false)} className="btn-driveiq btn-driveiq-primary flex-1 text-xs">
                Apply Filters ({filteredCars.length})
              </button>
            </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.div>
  );
};
