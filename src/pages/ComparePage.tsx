import React, { useState, useEffect, useMemo, useRef } from 'react';
import { CARS_DATA, BODY_TYPES } from '../data/cars';
import { useApp } from '../context/AppContext';
import { compareVehicles } from '../services/comparisonEngine';
import { calculateOwnershipCost } from '../services/calculators';
import {
  GitCompare,
  Trophy,
  Plus,
  X,
  Sparkles,
  ArrowRight,
  Eye,
  Check,
  Search,
  ListChecks,
  Shield,
  Zap,
  Fuel,
  Ruler,
  Wallet,
  Award,
  Sliders
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { VehicleImage } from '../components/ui/VehicleImage';
import { Vehicle } from '../types/car';

type SectionId =
  | 'overview'
  | 'pricing'
  | 'performance'
  | 'mileage'
  | 'dimensions'
  | 'safety'
  | 'features'
  | 'ownership'
  | 'verdict';

interface SpecRow {
  key: string;
  label: string;
  values: string[];
  winnerIndex?: number;
  note?: string;
}

interface SpecSectionGroup {
  id: Exclude<SectionId, 'overview' | 'verdict'>;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  rows: SpecRow[];
}

const JUMP_SECTIONS: Array<{ id: SectionId; label: string }> = [
  { id: 'overview', label: 'Overview' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'performance', label: 'Performance' },
  { id: 'mileage', label: 'Mileage' },
  { id: 'dimensions', label: 'Dimensions' },
  { id: 'safety', label: 'Safety' },
  { id: 'features', label: 'Features' },
  { id: 'ownership', label: 'Ownership' },
  { id: 'verdict', label: 'Verdict' }
];

function getValidMinWinnerIdx(nums: Array<number | null | undefined>): number | undefined {
  const valid = nums.filter((n): n is number => typeof n === 'number' && Number.isFinite(n) && n > 0);
  if (valid.length < 2 || valid.length !== nums.length) return undefined;
  const min = Math.min(...valid);
  const max = Math.max(...valid);
  if (min === max) return undefined;
  const winners = nums.filter(n => n === min);
  if (winners.length !== 1) return undefined;
  return nums.indexOf(min);
}

function getValidMaxWinnerIdx(nums: Array<number | null | undefined>): number | undefined {
  const valid = nums.filter((n): n is number => typeof n === 'number' && Number.isFinite(n) && n > 0);
  if (valid.length < 2 || valid.length !== nums.length) return undefined;
  const min = Math.min(...valid);
  const max = Math.max(...valid);
  if (min === max) return undefined;
  const winners = nums.filter(n => n === max);
  if (winners.length !== 1) return undefined;
  return nums.indexOf(max);
}

function shortModelName(car: Vehicle): string {
  return car.name.toLowerCase().startsWith(car.brand.toLowerCase())
    ? car.name.slice(car.brand.length).trim() || car.name
    : car.name;
}

export const ComparePage: React.FC = () => {
  const { compareIds, setCompareList, clearCompare, userProfile } = useApp();

  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    compareIds.length > 0 ? compareIds : ['model-creta', 'model-seltos', 'model-grand-vitara']
  );
  const [selectedVariantByCar, setSelectedVariantByCar] = useState<Record<string, string>>({});
  const [showDifferencesOnly, setShowDifferencesOnly] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('overview');

  // Multi-select car picker modal state
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [pickerSearch, setPickerSearch] = useState('');
  const [pickerBodyFilter, setPickerBodyFilter] = useState('All');
  const [draftIds, setDraftIds] = useState<string[]>(selectedIds);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    if (compareIds.length > 0) {
      setSelectedIds(compareIds);
    }
  }, [compareIds]);

  const selectedVehicles = useMemo(
    () =>
      selectedIds
        .map(id => CARS_DATA.find(c => c.id === id))
        .filter(Boolean) as Vehicle[],
    [selectedIds]
  );

  // Resolve active variant per vehicle
  const activeVariants = useMemo(
    () =>
      selectedVehicles.map(v => {
        const chosenId = selectedVariantByCar[v.id];
        return v.variants.find(item => item.id === chosenId) || v.variants[0];
      }),
    [selectedVehicles, selectedVariantByCar]
  );

  const analysis = useMemo(
    () => compareVehicles(selectedVehicles, userProfile),
    [selectedVehicles, userProfile]
  );

  const annualKm = Math.max(3000, (userProfile?.monthlyKm || 1500) * 12);

  // Scroll-spy for jump-to-section navigation
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 230;
      let current: SectionId = 'overview';
      for (const sec of JUMP_SECTIONS) {
        const el = sectionRefs.current[sec.id];
        if (el && el.offsetTop <= scrollPos) {
          current = sec.id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [selectedVehicles.length]);

  const scrollToSection = (id: SectionId) => {
    const el = sectionRefs.current[id];
    if (el) {
      setActiveSection(id);
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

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

  // Build grouped comparison sections with strict unit & missing-value safety
  const sectionGroups: SpecSectionGroup[] = useMemo(() => {
    if (selectedVehicles.length === 0) return [];

    const allEV = activeVariants.every(v => v?.fuel === 'Electric');
    const allICE = activeVariants.every(v => v && v.fuel !== 'Electric' && v.mileageKmpl < 100);
    const comparableMileage = allEV || allICE;

    const tco5Yr = selectedVehicles.map((car, i) => {
      const priceLakhs = activeVariants[i]?.priceLakhs || car.startingPriceLakhs;
      return calculateOwnershipCost(car, Math.round(priceLakhs * 100000), annualKm, 5).netOwnershipCostRs;
    });

    const groups: SpecSectionGroup[] = [
      {
        id: 'pricing',
        title: 'Pricing',
        icon: Wallet,
        rows: [
          {
            key: 'startingPrice',
            label: 'Starting Ex-Showroom',
            values: selectedVehicles.map(v => `₹${v.startingPriceLakhs}L`),
            winnerIndex: getValidMinWinnerIdx(selectedVehicles.map(v => v.startingPriceLakhs))
          },
          {
            key: 'selectedPrice',
            label: 'Selected Trim Price',
            values: activeVariants.map(vr => (vr ? `₹${vr.priceLakhs}L` : 'N/A')),
            winnerIndex: getValidMinWinnerIdx(activeVariants.map(vr => vr?.priceLakhs ?? null))
          },
          {
            key: 'maxPrice',
            label: 'Top Trim Price',
            values: selectedVehicles.map(v => `₹${v.maxPriceLakhs}L`),
            winnerIndex: getValidMinWinnerIdx(selectedVehicles.map(v => v.maxPriceLakhs))
          }
        ]
      },
      {
        id: 'performance',
        title: 'Engine & Performance',
        icon: Zap,
        rows: [
          {
            key: 'fuel',
            label: 'Fuel Type (Selected)',
            values: activeVariants.map((vr, i) => vr?.fuel || selectedVehicles[i].fuelTypes.join(', '))
          },
          {
            key: 'tx',
            label: 'Transmission (Selected)',
            values: activeVariants.map((vr, i) => vr?.transmission || selectedVehicles[i].transmissions.join(', '))
          },
          {
            key: 'power',
            label: 'Power Output',
            values: activeVariants.map(vr => (vr?.powerBhp ? `${vr.powerBhp} PS` : 'Not available')),
            winnerIndex: getValidMaxWinnerIdx(activeVariants.map(vr => vr?.powerBhp || null))
          },
          {
            key: 'torque',
            label: 'Torque Output',
            values: activeVariants.map(vr => (vr?.torqueNm ? `${vr.torqueNm} Nm` : 'Not available')),
            winnerIndex: getValidMaxWinnerIdx(activeVariants.map(vr => vr?.torqueNm || null))
          },
          {
            key: 'perfScore',
            label: 'DriveIQ Perf. Score',
            values: selectedVehicles.map(v => `${v.performanceScore}/100`),
            winnerIndex: getValidMaxWinnerIdx(selectedVehicles.map(v => v.performanceScore))
          }
        ]
      },
      {
        id: 'mileage',
        title: 'Mileage & Fuel',
        icon: Fuel,
        rows: [
          {
            key: 'eff',
            label: allEV ? 'Claimed Range' : 'Fuel Efficiency / Range',
            values: activeVariants.map(vr => {
              if (!vr?.mileageKmpl) return 'Not available';
              return vr.fuel === 'Electric' || vr.mileageKmpl > 100
                ? `${vr.mileageKmpl} km range`
                : `${vr.mileageKmpl} km/l`;
            }),
            winnerIndex: comparableMileage
              ? getValidMaxWinnerIdx(activeVariants.map(vr => vr?.mileageKmpl || null))
              : undefined,
            note: !comparableMileage ? 'Mixed EV & fuel units — compare running cost in Ownership section.' : undefined
          },
          {
            key: 'allFuels',
            label: 'All Fuel Options',
            values: selectedVehicles.map(v => v.fuelTypes.join(', '))
          },
          {
            key: 'allTx',
            label: 'All Gearboxes',
            values: selectedVehicles.map(v => v.transmissions.join(', '))
          }
        ]
      },
      {
        id: 'dimensions',
        title: 'Dimensions & Space',
        icon: Ruler,
        rows: [
          {
            key: 'body',
            label: 'Body Type',
            values: selectedVehicles.map(v => v.bodyType)
          },
          {
            key: 'seats',
            label: 'Seating Capacity',
            values: selectedVehicles.map(v => `${v.seatingCapacity} Seats`),
            winnerIndex: getValidMaxWinnerIdx(selectedVehicles.map(v => v.seatingCapacity))
          },
          {
            key: 'boot',
            label: 'Boot Capacity',
            values: selectedVehicles.map(v => `${v.bootSpaceLiters} L`),
            winnerIndex: getValidMaxWinnerIdx(selectedVehicles.map(v => v.bootSpaceLiters))
          },
          {
            key: 'gc',
            label: 'Ground Clearance',
            values: selectedVehicles.map(v => `${v.groundClearanceMm} mm`),
            winnerIndex: getValidMaxWinnerIdx(selectedVehicles.map(v => v.groundClearanceMm))
          }
        ]
      },
      {
        id: 'safety',
        title: 'Safety',
        icon: Shield,
        rows: [
          {
            key: 'ncap',
            label: 'Safety Rating (Score)',
            values: selectedVehicles.map(v => `${v.ncapRating}-Star (${v.safetyScore}/100)`),
            winnerIndex: getValidMaxWinnerIdx(selectedVehicles.map(v => v.ncapRating * 100 + v.safetyScore))
          },
          {
            key: 'airbags',
            label: 'Airbags (Selected)',
            values: activeVariants.map(vr => (vr?.airbagCount ? `${vr.airbagCount} Airbags` : 'Not available')),
            winnerIndex: getValidMaxWinnerIdx(activeVariants.map(vr => vr?.airbagCount || null))
          },
          {
            key: 'adas',
            label: 'Level-2 ADAS',
            values: activeVariants.map(vr => (vr?.hasADAS ? 'Available' : 'Not on trim'))
          },
          {
            key: 'cam360',
            label: '360° Camera',
            values: activeVariants.map(vr => (vr?.has360Camera ? 'Available' : 'Not on trim'))
          }
        ]
      },
      {
        id: 'features',
        title: 'Comfort & Features',
        icon: Sliders,
        rows: [
          {
            key: 'sunroof',
            label: 'Sunroof',
            values: activeVariants.map(vr => (vr?.hasSunroof ? 'Available' : 'Not on trim'))
          },
          {
            key: 'vent',
            label: 'Ventilated Seats',
            values: activeVariants.map(vr => (vr?.hasVentilatedSeats ? 'Available' : 'Not on trim'))
          },
          {
            key: 'autoac',
            label: 'Auto Climate Control',
            values: activeVariants.map(vr => (vr?.hasAutoAC ? 'Available' : 'Not on trim'))
          },
          {
            key: 'wireless',
            label: 'Wireless Charger',
            values: activeVariants.map(vr => (vr?.hasWirelessCharger ? 'Available' : 'Not on trim'))
          },
          {
            key: 'featureScore',
            label: 'Comfort & Feature Score',
            values: selectedVehicles.map(v => `${v.comfortScore}/100 · ${v.featureScore}/100`),
            winnerIndex: getValidMaxWinnerIdx(
              selectedVehicles.map(v => Math.round((v.comfortScore + v.featureScore) / 2))
            )
          }
        ]
      },
      {
        id: 'ownership',
        title: 'Ownership & Running Costs',
        icon: Trophy,
        rows: [
          {
            key: 'tco5',
            label: `Est. 5-Yr Net TCO (${(annualKm / 1000).toFixed(0)}k km/yr)`,
            values: tco5Yr.map(cost => `₹${(cost / 100000).toFixed(2)}L`),
            winnerIndex: getValidMinWinnerIdx(tco5Yr)
          },
          {
            key: 'maint',
            label: 'Annual Maintenance',
            values: selectedVehicles.map(v => `~₹${v.annualMaintenanceEstRs.toLocaleString('en-IN')}/yr`),
            winnerIndex: getValidMinWinnerIdx(selectedVehicles.map(v => v.annualMaintenanceEstRs))
          },
          {
            key: 'warranty',
            label: 'Factory Warranty',
            values: selectedVehicles.map(
              v => `${v.warrantyYears} Yrs / ${v.warrantyKm.toLocaleString('en-IN')} km`
            )
          },
          {
            key: 'resale',
            label: '5-Yr Resale Retention',
            values: selectedVehicles.map(v => `${v.resaleValue5YrPercent}%`),
            winnerIndex: getValidMaxWinnerIdx(selectedVehicles.map(v => v.resaleValue5YrPercent))
          }
        ]
      }
    ];

    if (!showDifferencesOnly) return groups;
    return groups
      .map(g => ({
        ...g,
        rows: g.rows.filter(r => new Set(r.values.map(String)).size > 1)
      }))
      .filter(g => g.rows.length > 0);
  }, [selectedVehicles, activeVariants, annualKm, showDifferencesOnly]);

  const pickerCars = CARS_DATA.filter(c => {
    const matchesBody = pickerBodyFilter === 'All' || c.bodyType === pickerBodyFilter;
    const q = pickerSearch.toLowerCase().trim();
    const matchesSearch = !q || c.name.toLowerCase().includes(q) || c.brand.toLowerCase().includes(q);
    return matchesBody && matchesSearch;
  });

  const findName = (id: string) => {
    const v = selectedVehicles.find(c => c.id === id);
    return v ? shortModelName(v) : '—';
  };

  return (
    <div className="driveiq-page pb-28 xl:pb-16 gap-6">
      {/* Header & Top Actions */}
      <div
        id="overview"
        ref={el => {
          sectionRefs.current.overview = el;
        }}
        className="scroll-mt-[190px] flex flex-col lg:flex-row lg:items-end justify-between gap-4"
      >
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 type-meta font-semibold uppercase tracking-wider">
            <GitCompare className="w-3.5 h-3.5" /> Side-by-Side Comparison
          </div>
          <h1 className="type-hero text-white">Intelligent Vehicle Comparison</h1>
          <p className="type-body text-slate-400">
            Comparing <span className="text-white font-semibold tabular-nums">{selectedVehicles.length} of 3</span> vehicles. Switch variants below to compare real trim-level specs and 5-year ownership costs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={openPicker}
            className="btn-driveiq btn-driveiq-primary btn-driveiq-sm"
          >
            <ListChecks className="w-4 h-4" />
            Manage Cars ({selectedIds.length}/3)
          </button>

          {selectedVehicles.length >= 2 && (
            <button
              type="button"
              aria-pressed={showDifferencesOnly}
              onClick={() => setShowDifferencesOnly(prev => !prev)}
              className={`btn-driveiq btn-driveiq-sm border ${
                showDifferencesOnly
                  ? 'bg-cyan-500/15 border-[#22D3EE] text-cyan-400'
                  : 'btn-driveiq-secondary'
              }`}
            >
              <Eye className="w-4 h-4" />
              {showDifferencesOnly ? 'Differences Only' : 'Highlight Diffs'}
            </button>
          )}

          {selectedIds.length > 0 && (
            <button
              type="button"
              onClick={handleClearAll}
              className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* COMPACT VEHICLE SELECTOR STRIP */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[0, 1, 2].map(slotIdx => {
          const car = selectedVehicles[slotIdx];
          const activeVariant = activeVariants[slotIdx];

          if (car) {
            return (
              <div key={car.id} className="card-level-2 p-3.5 sm:p-4 space-y-3 relative">
                <div className="flex items-start gap-3">
                  <Link
                    to={car.canonicalRoute || `/cars/${car.id}`}
                    className="w-20 sm:w-24 aspect-[16/10] rounded-xl overflow-hidden bg-[#080D18] border border-[var(--border-subtle)] shrink-0"
                  >
                    <VehicleImage src={car.images.hero || car.image} alt={car.name} loading="lazy" />
                  </Link>
                  <div className="min-w-0 flex-1 pr-9">
                    <span className="type-meta font-semibold uppercase tracking-wider text-cyan-400 block truncate">
                      {car.brand}
                    </span>
                    <h2 className="text-[16px] font-bold text-white truncate">
                      <Link to={car.canonicalRoute || `/cars/${car.id}`} className="hover:text-cyan-400">
                        {shortModelName(car)}
                      </Link>
                    </h2>
                    <p className="type-meta text-emerald-400 font-semibold tabular-nums">
                      ₹{activeVariant?.priceLakhs || car.startingPriceLakhs}L
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemoveCar(car.id)}
                    aria-label={`Remove ${car.name} from comparison`}
                    className="absolute top-2.5 right-2.5 min-w-[36px] min-h-[36px] rounded-lg card-level-1 text-slate-400 hover:text-red-400 hover:border-red-500/40 flex items-center justify-center cursor-pointer"
                    title="Remove vehicle"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Variant Selector per Vehicle */}
                <div>
                  <label htmlFor={`compare-variant-${car.id}`} className="sr-only">
                    Select variant for {car.name}
                  </label>
                  <select
                    id={`compare-variant-${car.id}`}
                    value={activeVariant?.id || ''}
                    onChange={e =>
                      setSelectedVariantByCar(prev => ({ ...prev, [car.id]: e.target.value }))
                    }
                    className="input-driveiq !min-h-[40px] !py-1.5 text-xs font-medium"
                  >
                    {car.variants.map(vr => (
                      <option key={vr.id} value={vr.id}>
                        {vr.name} (₹{vr.priceLakhs}L)
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            );
          }

          return (
            <div
              key={`slot-${slotIdx}`}
              className="card-level-1 p-4 border-dashed flex flex-col items-center justify-center text-center gap-2.5 min-h-[124px]"
            >
              <button
                type="button"
                onClick={openPicker}
                className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm"
              >
                <Plus className="w-4 h-4 text-cyan-400" /> Add Vehicle #{slotIdx + 1}
              </button>
              <select
                aria-label={`Quick add vehicle ${slotIdx + 1}`}
                onChange={e => {
                  if (e.target.value) handleAddCar(e.target.value);
                }}
                className="input-driveiq !min-h-[38px] !py-1 text-xs max-w-[240px]"
                defaultValue=""
              >
                <option value="" disabled>
                  Quick add from catalogue...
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

      {/* Empty State */}
      {selectedVehicles.length === 0 && (
        <div className="card-level-3 p-8 text-center space-y-4">
          <GitCompare className="w-10 h-10 text-cyan-400 mx-auto" />
          <h2 className="type-card text-white">No Vehicles Selected</h2>
          <p className="type-body text-slate-400 max-w-md mx-auto">
            Add 2 or 3 cars to compare prices, engines, safety ratings, features, and 5-year ownership costs side-by-side.
          </p>
          <button type="button" onClick={openPicker} className="btn-driveiq btn-driveiq-primary">
            <Plus className="w-4 h-4" /> Select Cars to Compare
          </button>
        </div>
      )}

      {/* UNIFIED STICKY VEHICLE HEADER + JUMP-TO-SECTION NAV */}
      {selectedVehicles.length > 0 && (
        <div className="sticky top-[72px] z-20 -mx-4 sm:-mx-5 lg:-mx-8 xl:-mx-10 px-4 sm:px-5 lg:px-8 xl:px-10 py-2.5 bg-[#080D18]/95 backdrop-blur-md border-y border-[var(--border-subtle)] space-y-2">
          {/* Compact sticky vehicle names */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="hidden md:inline-block type-meta font-semibold uppercase tracking-wider text-slate-400 w-44 shrink-0">
              Comparing ({selectedVehicles.length}/3)
            </span>
            <div className="flex items-center gap-2 flex-1 min-w-0">
              {selectedVehicles.map((v, idx) => (
                <div
                  key={v.id}
                  className="card-level-1 px-2.5 py-1.5 flex items-center gap-2 min-w-[130px] flex-1"
                >
                  <div className="w-8 h-5 rounded overflow-hidden shrink-0 bg-[#080D18]">
                    <VehicleImage src={v.images.hero || v.image} alt={v.name} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-white block truncate">
                      {shortModelName(v)}
                    </span>
                    <span className="text-[11px] text-emerald-400 font-semibold tabular-nums block leading-none">
                      ₹{activeVariants[idx]?.priceLakhs || v.startingPriceLakhs}L
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Jump-to-section pill navigation */}
          <nav
            aria-label="Jump to comparison section"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
          >
            {JUMP_SECTIONS.map(sec => {
              const isActive = activeSection === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollToSection(sec.id)}
                  className={`min-h-[34px] px-3 rounded-lg type-meta font-semibold whitespace-nowrap border transition-colors cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-[#2563EB] text-white border-blue-400'
                      : 'card-level-1 text-slate-300 hover:text-cyan-400'
                  }`}
                >
                  {sec.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}

      {/* GROUPED DESKTOP COMPARISON MATRIX TABLE */}
      {selectedVehicles.length > 0 && sectionGroups.length > 0 && (
        <div className="hidden md:block space-y-6">
          {sectionGroups.map(group => {
            const Icon = group.icon;
            return (
              <section
                key={group.id}
                id={group.id}
                ref={el => {
                  sectionRefs.current[group.id] = el;
                }}
                className="scroll-mt-[190px] card-level-3 overflow-hidden"
              >
                <div className="px-5 py-3.5 bg-[#0D1422] border-b border-[var(--border-subtle)] flex items-center gap-2">
                  <Icon className="w-4 h-4 text-cyan-400 shrink-0" />
                  <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                    {group.title}
                  </h2>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <tbody className="divide-y divide-[var(--border-subtle)] tabular-nums">
                      {group.rows.map((row, rIdx) => (
                        <tr
                          key={row.key}
                          className={rIdx % 2 === 1 ? 'bg-slate-500/[0.05]' : ''}
                        >
                          <td className="p-4 text-slate-400 font-medium w-52 align-top">
                            <span>{row.label}</span>
                            {row.note && (
                              <span className="block text-[11px] text-amber-400/90 mt-1 font-normal">
                                {row.note}
                              </span>
                            )}
                          </td>
                          {row.values.map((val, idx) => {
                            const isWinner = row.winnerIndex === idx;
                            return (
                              <td
                                key={`${row.key}-${idx}`}
                                className={`p-4 align-top ${
                                  isWinner
                                    ? 'bg-emerald-500/10 text-emerald-400 font-semibold'
                                    : 'text-white'
                                }`}
                              >
                                <div className="flex flex-wrap items-center gap-2">
                                  <span>{val}</span>
                                  {isWinner && (
                                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/35">
                                      Best
                                    </span>
                                  )}
                                </div>
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* MOBILE GROUPED SPECIFICATION CARDS (NO CRAMPED TABLE) */}
      {selectedVehicles.length > 0 && sectionGroups.length > 0 && (
        <div className="md:hidden space-y-4">
          {sectionGroups.map(group => {
            const Icon = group.icon;
            return (
              <section
                key={`mobile-${group.id}`}
                ref={el => {
                  if (window.innerWidth < 768) {
                    sectionRefs.current[group.id] = el;
                  }
                }}
                className="scroll-mt-[190px] card-level-3 overflow-hidden"
              >
                <div className="px-4 py-3 bg-[#0D1422] border-b border-[var(--border-subtle)] flex items-center gap-2">
                  <Icon className="w-4 h-4 text-cyan-400 shrink-0" />
                  <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                    {group.title}
                  </h2>
                </div>

                <div className="divide-y divide-[var(--border-subtle)]">
                  {group.rows.map(row => (
                    <div key={row.key} className="p-3.5 space-y-2">
                      <div>
                        <span className="type-meta font-semibold text-cyan-400 block">
                          {row.label}
                        </span>
                        {row.note && (
                          <span className="text-[11px] text-amber-400 block mt-0.5">
                            {row.note}
                          </span>
                        )}
                      </div>
                      <div className="space-y-1.5 tabular-nums">
                        {selectedVehicles.map((v, idx) => {
                          const isWinner = row.winnerIndex === idx;
                          return (
                            <div
                              key={v.id}
                              className={`flex items-center justify-between gap-3 px-3 py-2 rounded-xl border text-[13px] ${
                                isWinner
                                  ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-400 font-semibold'
                                  : 'card-level-1 text-slate-200'
                              }`}
                            >
                              <span className="text-slate-400 truncate max-w-[46%]">
                                {shortModelName(v)}
                              </span>
                              <span className="text-right inline-flex items-center gap-1.5 shrink-0">
                                <span>{row.values[idx]}</span>
                                {isWinner && (
                                  <span className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-400">
                                    Best
                                  </span>
                                )}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* DRIVEIQ COMPARISON VERDICT & SUMMARY */}
      {selectedVehicles.length > 0 && (
        <section
          id="verdict"
          ref={el => {
            sectionRefs.current.verdict = el;
          }}
          className="scroll-mt-[190px] space-y-5"
        >
          <div className="card-level-3 p-4 sm:p-6 space-y-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-cyan-400 type-meta font-semibold uppercase tracking-wider">
                <Sparkles className="w-4 h-4" /> DriveIQ Comparison Verdict
              </div>
              <h2 className="type-section text-white">DriveIQ Comparison Verdict</h2>
              <p className="type-body text-slate-300">{analysis.aiVerdict}</p>
              <p className="type-meta text-slate-400">{analysis.verdictCriteriaNote}</p>
            </div>

            {/* Key Winner Highlights */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
              {[
                { label: 'Overall', value: findName(analysis.bestOverallVehicleId), icon: Trophy, tone: 'text-emerald-400' },
                { label: 'Value', value: findName(analysis.bestValueVehicleId), icon: Award, tone: 'text-cyan-400' },
                { label: 'Performance', value: findName(analysis.bestPerformanceVehicleId), icon: Zap, tone: 'text-blue-400' },
                {
                  label: 'Mileage / Range',
                  value: analysis.bestMileageVehicleId ? findName(analysis.bestMileageVehicleId) : analysis.bestMileageLabel,
                  icon: Fuel,
                  tone: 'text-amber-400'
                },
                { label: 'Ownership', value: findName(analysis.bestOwnershipVehicleId), icon: Wallet, tone: 'text-emerald-400' }
              ].map(card => {
                const Icon = card.icon;
                return (
                  <div key={card.label} className="card-level-1 p-3.5 space-y-1.5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 leading-tight">
                      <Icon className={`w-3.5 h-3.5 shrink-0 ${card.tone}`} />
                      <span>{card.label}</span>
                    </span>
                    <span className="text-sm font-bold text-white block leading-snug">
                      {card.value}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Key Advantages per Vehicle */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-[var(--border-subtle)]">
              {selectedVehicles.map(v => {
                const advs = analysis.vehicleAdvantages[v.id] || [];
                const isOverall = v.id === analysis.bestOverallVehicleId && selectedVehicles.length > 1;
                return (
                  <div
                    key={v.id}
                    className={`card-level-1 p-4 space-y-3 ${isOverall ? 'border-emerald-500/40' : ''}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[11px] uppercase tracking-wider text-cyan-400 font-semibold block">
                          {v.brand}
                        </span>
                        <h3 className="text-base font-bold text-white">{shortModelName(v)}</h3>
                      </div>
                      {isOverall && (
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/35 shrink-0">
                          Top Pick
                        </span>
                      )}
                    </div>
                    <ul className="space-y-1.5 text-[13px] text-slate-300">
                      {advs.map((a, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      to={v.canonicalRoute || `/cars/${v.id}`}
                      className="type-meta font-semibold text-cyan-400 hover:underline inline-flex items-center gap-1"
                    >
                      Inspect Full Specs <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* MULTI-SELECT VEHICLE PICKER MODAL */}
      {isPickerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Select Multiple Cars to Compare"
            className="w-full max-w-3xl card-level-3 overflow-hidden flex flex-col max-h-[88vh]"
          >
            <div className="p-4 sm:p-5 border-b border-[var(--border-subtle)] bg-[#0D1422] flex items-center justify-between gap-3">
              <div>
                <h3 className="type-card text-white flex items-center gap-2">
                  <ListChecks className="w-5 h-5 text-cyan-400" />
                  Select Cars to Compare (1–3)
                </h3>
                <p className="type-meta text-slate-400">
                  Selected: <span className="text-cyan-400 font-bold tabular-nums">{draftIds.length}/3</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsPickerOpen(false)}
                aria-label="Close Multi-Select Picker"
                className="min-w-[44px] min-h-[44px] rounded-xl text-slate-300 hover:text-white card-level-1 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search & Category Filter */}
            <div className="p-4 border-b border-[var(--border-subtle)] space-y-3 bg-[#080D18]/60">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={pickerSearch}
                  onChange={e => setPickerSearch(e.target.value)}
                  placeholder="Search model or brand (e.g. Creta, Syros, BE 6)..."
                  className="input-driveiq !pl-10 text-sm"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto no-scrollbar">
                {BODY_TYPES.map(b => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setPickerBodyFilter(b)}
                    className={`min-h-[36px] px-3 rounded-lg type-meta font-semibold whitespace-nowrap border transition-colors cursor-pointer ${
                      pickerBodyFilter === b
                        ? 'bg-[#2563EB] text-white border-blue-400'
                        : 'card-level-1 text-slate-300 hover:border-cyan-500/40'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            {/* Multi-Select Grid */}
            <div className="p-4 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
              {pickerCars.map(car => {
                const isSelected = draftIds.includes(car.id);
                return (
                  <button
                    key={car.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleDraftCar(car.id)}
                    className={`min-h-[68px] p-3 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-cyan-500/15 border-[#22D3EE]'
                        : 'card-level-1 hover:border-[var(--border-medium)]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-16 h-10 rounded-lg overflow-hidden shrink-0 border border-[var(--border-subtle)] bg-[#080D18]">
                        <VehicleImage src={car.images.hero || car.image} alt={car.name} />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[11px] text-cyan-400 uppercase font-semibold block truncate">
                          {car.brand} · {car.bodyType}
                        </span>
                        <span className="text-sm font-bold text-white block truncate">
                          {shortModelName(car)}
                        </span>
                        <span className="type-meta text-emerald-400 font-semibold tabular-nums">
                          ₹{car.startingPriceLakhs}L – ₹{car.maxPriceLakhs}L
                        </span>
                      </div>
                    </div>

                    <span
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-[#22D3EE] border-cyan-300 text-slate-950'
                          : 'border-slate-600'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-[var(--border-subtle)] bg-[#0D1422] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setDraftIds([])}
                className="type-meta font-semibold text-slate-400 hover:text-white cursor-pointer"
              >
                Uncheck All
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPickerOpen(false)}
                  className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={applyPickerSelection}
                  disabled={draftIds.length === 0}
                  className="btn-driveiq btn-driveiq-primary btn-driveiq-sm"
                >
                  Compare {draftIds.length} Selected <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
