import React, { useState, useEffect } from 'react';
import { CARS_DATA, BODY_TYPES } from '../data/cars';
import { useApp } from '../context/AppContext';
import { compareVehicles } from '../services/comparisonEngine';
import { GitCompare, Trophy, Plus, X, Sparkles, ArrowRight, Eye, Check, Search, ListChecks } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { VehicleImage } from '../components/ui/VehicleImage';

type SpecCategory = 'pricing' | 'powertrain' | 'safety' | 'space' | 'ownership';

interface SpecRowDef {
  key: string;
  category: SpecCategory;
  label: string;
  values: Array<string | number>;
  winnerIndex?: number;
}

const SPEC_CATEGORY_OPTIONS: Array<{ id: SpecCategory; label: string }> = [
  { id: 'pricing', label: 'Pricing' },
  { id: 'powertrain', label: 'Engine & Mileage' },
  { id: 'safety', label: 'Safety & ADAS' },
  { id: 'space', label: 'Space & Comfort' },
  { id: 'ownership', label: 'Ownership & Resale' }
];

export const ComparePage: React.FC = () => {
  const { compareIds, setCompareList, clearCompare, userProfile } = useApp();

  const [selectedIds, setSelectedIds] = useState<string[]>(
    compareIds.length > 0 ? compareIds : ['model-creta', 'model-seltos', 'model-grand-vitara']
  );
  const [showDifferencesOnly, setShowDifferencesOnly] = useState(false);
  const [activeCategories, setActiveCategories] = useState<SpecCategory[]>([]);

  // Multi-select car picker modal state
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [pickerSearch, setPickerSearch] = useState('');
  const [pickerBodyFilter, setPickerBodyFilter] = useState('All');
  const [draftIds, setDraftIds] = useState<string[]>(selectedIds);

  useEffect(() => {
    if (compareIds.length > 0) {
      setSelectedIds(compareIds);
    }
  }, [compareIds]);

  const selectedVehicles = selectedIds
    .map(id => CARS_DATA.find(c => c.id === id))
    .filter(Boolean) as typeof CARS_DATA;

  const analysis = compareVehicles(selectedVehicles, userProfile);

  const openPicker = () => {
    setDraftIds(selectedIds);
    setPickerSearch('');
    setPickerBodyFilter('All');
    setIsPickerOpen(true);
  };

  const toggleDraftCar = (carId: string) => {
    setDraftIds(prev => {
      if (prev.includes(carId)) return prev.filter(id => id !== carId);
      if (prev.length >= 3) return [...prev.slice(1), carId];
      return [...prev, carId];
    });
  };

  const applyPickerSelection = () => {
    setSelectedIds(draftIds);
    setCompareList(draftIds);
    setIsPickerOpen(false);
  };

  const handleAddCar = (carId: string) => {
    if (selectedIds.length < 3 && !selectedIds.includes(carId)) {
      const next = [...selectedIds, carId];
      setSelectedIds(next);
      setCompareList(next);
    }
  };

  const handleRemoveCar = (carId: string) => {
    const next = selectedIds.filter(id => id !== carId);
    setSelectedIds(next);
    setCompareList(next);
  };

  const handleClearAll = () => {
    setSelectedIds([]);
    clearCompare();
  };

  const toggleCategory = (cat: SpecCategory) => {
    setActiveCategories(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const getMinWinnerIdx = (nums: number[]) => {
    if (nums.length < 2) return undefined;
    const min = Math.min(...nums);
    const max = Math.max(...nums);
    if (min === max) return undefined;
    return nums.indexOf(min);
  };

  const getMaxWinnerIdx = (nums: number[]) => {
    if (nums.length < 2) return undefined;
    const min = Math.min(...nums);
    const max = Math.max(...nums);
    if (min === max) return undefined;
    return nums.indexOf(max);
  };

  const specRows: SpecRowDef[] =
    selectedVehicles.length > 0
      ? [
          {
            key: 'price',
            category: 'pricing',
            label: 'Starting Price',
            values: selectedVehicles.map(v => `₹${v.startingPriceLakhs} Lakhs`),
            winnerIndex: getMinWinnerIdx(selectedVehicles.map(v => v.startingPriceLakhs))
          },
          {
            key: 'maxPrice',
            category: 'pricing',
            label: 'Top Trim Price',
            values: selectedVehicles.map(v => `₹${v.maxPriceLakhs} Lakhs`),
            winnerIndex: getMinWinnerIdx(selectedVehicles.map(v => v.maxPriceLakhs))
          },
          {
            key: 'body',
            category: 'space',
            label: 'Body Type',
            values: selectedVehicles.map(v => v.bodyType)
          },
          {
            key: 'fuel',
            category: 'powertrain',
            label: 'Fuel Powertrains',
            values: selectedVehicles.map(v => v.fuelTypes.join(', '))
          },
          {
            key: 'tx',
            category: 'powertrain',
            label: 'Transmissions',
            values: selectedVehicles.map(v => v.transmissions.join(', '))
          },
          {
            key: 'safety',
            category: 'safety',
            label: 'NCAP Safety Rating',
            values: selectedVehicles.map(v => `${v.ncapRating}-Star (${v.safetyScore}/100)`),
            winnerIndex: getMaxWinnerIdx(selectedVehicles.map(v => v.safetyScore))
          },
          {
            key: 'gc',
            category: 'space',
            label: 'Ground Clearance',
            values: selectedVehicles.map(v => `${v.groundClearanceMm} mm`),
            winnerIndex: getMaxWinnerIdx(selectedVehicles.map(v => v.groundClearanceMm))
          },
          {
            key: 'boot',
            category: 'space',
            label: 'Boot Capacity',
            values: selectedVehicles.map(v => `${v.bootSpaceLiters} Liters`),
            winnerIndex: getMaxWinnerIdx(selectedVehicles.map(v => v.bootSpaceLiters))
          },
          {
            key: 'power',
            category: 'powertrain',
            label: 'Power Output',
            values: selectedVehicles.map(v => `${v.variants[0]?.powerBhp || 'N/A'} PS`),
            winnerIndex: getMaxWinnerIdx(selectedVehicles.map(v => v.variants[0]?.powerBhp || 0))
          },
          {
            key: 'torque',
            category: 'powertrain',
            label: 'Torque Output',
            values: selectedVehicles.map(v => `${v.variants[0]?.torqueNm || 'N/A'} Nm`),
            winnerIndex: getMaxWinnerIdx(selectedVehicles.map(v => v.variants[0]?.torqueNm || 0))
          },
          {
            key: 'eff',
            category: 'powertrain',
            label: 'Fuel Efficiency / Range',
            values: selectedVehicles.map(v => {
              const m = v.variants[0]?.mileageKmpl || 16;
              return m > 100 ? `${m} km Range` : `${m} km/l`;
            }),
            winnerIndex: getMaxWinnerIdx(selectedVehicles.map(v => v.variants[0]?.mileageKmpl || 0))
          },
          {
            key: 'adas',
            category: 'safety',
            label: 'Level-2 ADAS Tech',
            values: selectedVehicles.map(v => (v.variants.some(varItem => varItem.hasADAS) ? 'Available' : 'Unavailable'))
          },
          {
            key: 'sunroof',
            category: 'space',
            label: 'Panoramic / Sunroof',
            values: selectedVehicles.map(v => (v.variants.some(varItem => varItem.hasSunroof) ? 'Available' : 'Unavailable'))
          },
          {
            key: 'vent',
            category: 'space',
            label: 'Ventilated Seats',
            values: selectedVehicles.map(v =>
              v.variants.some(varItem => varItem.hasVentilatedSeats) ? 'Available' : 'Unavailable'
            )
          },
          {
            key: 'maint',
            category: 'ownership',
            label: 'Annual Maintenance',
            values: selectedVehicles.map(v => `~₹${v.annualMaintenanceEstRs.toLocaleString()}/yr`),
            winnerIndex: getMinWinnerIdx(selectedVehicles.map(v => v.annualMaintenanceEstRs))
          },
          {
            key: 'warranty',
            category: 'ownership',
            label: 'Factory Warranty',
            values: selectedVehicles.map(v => `${v.warrantyYears} Yrs / ${v.warrantyKm.toLocaleString()} km`)
          },
          {
            key: 'resale',
            category: 'ownership',
            label: '5-Year Resale Value',
            values: selectedVehicles.map(v => `${v.resaleValue5YrPercent}% Retention`),
            winnerIndex: getMaxWinnerIdx(selectedVehicles.map(v => v.resaleValue5YrPercent))
          }
        ]
      : [];

  const categoryFilteredRows =
    activeCategories.length > 0
      ? specRows.filter(row => activeCategories.includes(row.category))
      : specRows;

  const visibleRows = showDifferencesOnly
    ? categoryFilteredRows.filter(row => new Set(row.values.map(String)).size > 1)
    : categoryFilteredRows;

  const pickerCars = CARS_DATA.filter(c => {
    const matchesBody = pickerBodyFilter === 'All' || c.bodyType === pickerBodyFilter;
    const q = pickerSearch.toLowerCase().trim();
    const matchesSearch = !q || c.name.toLowerCase().includes(q) || c.brand.toLowerCase().includes(q);
    return matchesBody && matchesSearch;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="driveiq-page"
    >
      
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-2">
            <GitCompare className="w-7 h-7 text-cyan-400" />
            Intelligent Vehicle Comparison
          </h1>
          <p className="text-xs text-slate-400">
            Select one or more cars and comparison categories at once to evaluate differences side-by-side.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={openPicker}
            className="btn-driveiq btn-driveiq-primary text-xs flex items-center gap-1.5"
          >
            <ListChecks className="w-4 h-4" />
            Select Multiple Cars ({selectedIds.length}/3)
          </button>

          {selectedVehicles.length >= 2 && (
            <button
              onClick={() => setShowDifferencesOnly(prev => !prev)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-all ${
                showDifferencesOnly
                  ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300'
                  : 'bg-slate-900 border-[var(--border-subtle)] text-slate-300 hover:text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              {showDifferencesOnly ? 'Differences Only' : 'Highlight Differences'}
            </button>
          )}
          {selectedIds.length > 0 && (
            <button
              onClick={handleClearAll}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-400 hover:text-white bg-slate-900 border border-[var(--border-subtle)]"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Multi-Select Comparison Focus Categories */}
      {selectedVehicles.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mr-1">
            Compare Categories (Multi-Select):
          </span>
          <button
            onClick={() => setActiveCategories([])}
            className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
              activeCategories.length === 0
                ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                : 'bg-[#080C14] text-slate-300 border-white/10 hover:border-cyan-500/40'
            }`}
          >
            All Specs
          </button>
          {SPEC_CATEGORY_OPTIONS.map(opt => {
            const active = activeCategories.includes(opt.id);
            return (
              <button
                key={opt.id}
                onClick={() => toggleCategory(opt.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border flex items-center gap-1.5 transition-all ${
                  active
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400'
                    : 'bg-[#080C14] text-slate-300 border-white/10 hover:border-cyan-500/40'
                }`}
              >
                {active && <Check className="w-3 h-3" />}
                {opt.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Vehicle Selector Slots */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[0, 1, 2].map(slotIdx => {
          const car = selectedVehicles[slotIdx];

          if (car) {
            return (
              <div key={car.id} className="glass-card p-4 rounded-2xl border border-[var(--border-subtle)] relative space-y-3">
                <button
                  onClick={() => handleRemoveCar(car.id)}
                  aria-label={`Remove ${car.name} from comparison`}
                  className="absolute top-3 right-3 p-1.5 rounded-full bg-slate-950/80 text-slate-400 hover:text-white border border-[var(--border-subtle)] z-10"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[#05070D]">
                  <VehicleImage src={car.images.hero || car.image} alt={car.name} loading="lazy" />
                </div>

                <div className="flex items-end justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold text-cyan-400 uppercase font-mono">{car.brand}</span>
                    <h2 className="text-lg font-black text-white">{car.name}</h2>
                    <p className="text-xs text-slate-400 font-mono">
                      ₹{car.startingPriceLakhs}L – ₹{car.maxPriceLakhs}L
                    </p>
                  </div>
                  <Link
                    to={car.canonicalRoute || `/cars/${car.id}`}
                    className="text-xs font-bold text-cyan-400 hover:underline flex items-center gap-1 shrink-0"
                  >
                    Specs <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          }

          return (
            <div
              key={slotIdx}
              className="glass-panel p-6 rounded-2xl border border-dashed border-[var(--border-subtle)] flex flex-col items-center justify-center text-center space-y-3 min-h-[220px]"
            >
              <button
                onClick={openPicker}
                className="p-3 rounded-2xl bg-slate-900 text-cyan-400 hover:bg-cyan-500/15 border border-[var(--border-subtle)] transition-colors"
                aria-label="Open Multi-Select Car Picker"
              >
                <Plus className="w-6 h-6" />
              </button>
              <span className="text-xs font-bold text-slate-400">Add Vehicle #{slotIdx + 1}</span>
              <select
                aria-label={`Select Vehicle ${slotIdx + 1}`}
                onChange={e => e.target.value && handleAddCar(e.target.value)}
                className="bg-slate-950 border border-[var(--border-subtle)] rounded-xl px-3 py-2 text-xs text-white focus:outline-none max-w-full"
                defaultValue=""
              >
                <option value="" disabled>
                  Quick Add Car...
                </option>
                {CARS_DATA.filter(c => !selectedIds.includes(c.id)).map(c => (
                  <option key={c.id} value={c.id}>
                    {c.name} (₹{c.startingPriceLakhs}L)
                  </option>
                ))}
              </select>
            </div>
          );
        })}
      </div>

      {/* AI VERDICT BANNER */}
      {selectedVehicles.length > 0 && (
        <div className="glass-panel p-6 rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 space-y-3">
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" /> AI Comparison Verdict
          </div>
          <p className="text-sm text-slate-200 leading-relaxed font-sans">{analysis.aiVerdict}</p>
        </div>
      )}

      {/* CATEGORY WINNERS GRID */}
      {analysis.winners.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-black text-white flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" /> Category Winners
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {analysis.winners.map((w, idx) => (
              <div key={idx} className="glass-card p-4 rounded-2xl border border-[var(--border-subtle)] space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 font-mono">
                  {w.category} Winner 🏆
                </span>
                <h3 className="text-base font-bold text-white">{w.winningVehicleName}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{w.reason}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MOBILE STACKED COMPARISON VIEW */}
      {selectedVehicles.length > 0 && (
        <div className="md:hidden space-y-3">
          <h2 className="text-base font-bold text-white">Specification Breakdown</h2>
          {visibleRows.map(row => (
            <div key={row.key} className="glass-card p-4 rounded-2xl border border-[var(--border-subtle)] space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-mono block">
                {row.label}
              </span>
              <div className="space-y-1.5 font-mono text-xs">
                {selectedVehicles.map((v, idx) => {
                  const isWinner = row.winnerIndex === idx;
                  return (
                    <div
                      key={v.id}
                      className={`flex items-center justify-between p-2 rounded-xl border ${
                        isWinner
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300 font-bold'
                          : 'bg-slate-950/60 border-[var(--border-subtle)] text-slate-200'
                      }`}
                    >
                      <span className="font-sans text-slate-400">{v.name}</span>
                      <span>
                        {row.values[idx]} {isWinner && '★'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* DESKTOP COMPARISON SPECIFICATIONS MATRIX TABLE */}
      {selectedVehicles.length > 0 && (
        <div className="hidden md:block glass-panel rounded-2xl border border-[var(--border-subtle)] overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-950 border-b border-[var(--border-subtle)]">
                <th className="p-4 font-bold text-slate-400 uppercase tracking-wider w-52">Specification</th>
                {selectedVehicles.map(v => (
                  <th key={v.id} className="p-4 font-black text-white text-sm">
                    {v.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {visibleRows.map(row => (
                <tr key={row.key} className="hover:bg-white/[0.02]">
                  <td className="p-4 text-slate-400 font-bold font-sans">{row.label}</td>
                  {row.values.map((val, idx) => {
                    const isWinner = row.winnerIndex === idx;
                    return (
                      <td
                        key={`${row.key}-${idx}`}
                        className={`p-4 ${
                          isWinner ? 'text-emerald-400 font-bold bg-emerald-500/[0.05]' : 'text-slate-200'
                        }`}
                      >
                        <span>{val}</span>
                        {isWinner && (
                          <span className="ml-2 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                            Best
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* MULTI-SELECT VEHICLE PICKER MODAL */}
      {isPickerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div
            role="dialog"
            aria-label="Select Multiple Cars to Compare"
            className="w-full max-w-3xl glass-panel rounded-2xl border border-cyan-500/30 overflow-hidden flex flex-col max-h-[88vh]"
          >
            <div className="p-5 border-b border-[var(--border-subtle)] bg-slate-950/70 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-black text-white flex items-center gap-2">
                  <ListChecks className="w-5 h-5 text-cyan-400" />
                  Select Cars to Compare (Pick 1–3)
                </h3>
                <p className="text-xs text-slate-400">
                  Check multiple vehicles at once. Currently selected: <span className="text-cyan-400 font-bold">{draftIds.length}/3</span>
                </p>
              </div>
              <button
                onClick={() => setIsPickerOpen(false)}
                aria-label="Close Multi-Select Picker"
                className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search & Category Filter */}
            <div className="p-4 border-b border-[var(--border-subtle)] space-y-3 bg-slate-950/40">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-2.5" />
                <input
                  type="text"
                  value={pickerSearch}
                  onChange={e => setPickerSearch(e.target.value)}
                  placeholder="Search model or brand (e.g. Creta, Nexon, Swift)..."
                  className="input-driveiq pl-10 py-2 text-xs"
                />
              </div>
              <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
                {BODY_TYPES.map(b => (
                  <button
                    key={b}
                    onClick={() => setPickerBodyFilter(b)}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap border transition-all ${
                      pickerBodyFilter === b
                        ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                        : 'bg-slate-900 text-slate-300 border-[var(--border-subtle)] hover:border-cyan-500/40'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            {/* Multi-Select Checkboxes Grid */}
            <div className="p-4 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
              {pickerCars.map(car => {
                const isSelected = draftIds.includes(car.id);
                return (
                  <button
                    key={car.id}
                    type="button"
                    onClick={() => toggleDraftCar(car.id)}
                    className={`p-3 rounded-2xl border text-left flex items-center justify-between gap-3 transition-all ${
                      isSelected
                        ? 'bg-cyan-500/15 border-cyan-400 shadow-md shadow-cyan-500/10'
                        : 'bg-slate-950/60 border-[var(--border-subtle)] hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-14 h-10 rounded-lg overflow-hidden shrink-0 border border-[var(--border-subtle)]">
                        <VehicleImage src={car.images.hero || car.image} alt={car.name} />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] font-mono text-cyan-400 uppercase block">{car.brand} • {car.bodyType}</span>
                        <span className="text-xs font-bold text-white block truncate">{car.name}</span>
                        <span className="text-[11px] font-mono text-emerald-400">₹{car.startingPriceLakhs}L – ₹{car.maxPriceLakhs}L</span>
                      </div>
                    </div>

                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-cyan-400 border-cyan-300 text-slate-950' : 'border-slate-700'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-[var(--border-subtle)] bg-slate-950/80 flex items-center justify-between gap-3">
              <button
                onClick={() => setDraftIds([])}
                className="text-xs font-mono text-slate-400 hover:text-white"
              >
                Uncheck All
              </button>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPickerOpen(false)}
                  className="btn-driveiq btn-driveiq-secondary text-xs"
                >
                  Cancel
                </button>
                <button
                  onClick={applyPickerSelection}
                  disabled={draftIds.length === 0}
                  className="btn-driveiq btn-driveiq-primary text-xs"
                >
                  Compare {draftIds.length} Selected {draftIds.length === 1 ? 'Car' : 'Cars'} →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </motion.div>
  );
};
