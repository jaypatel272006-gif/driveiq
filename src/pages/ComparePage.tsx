import React, { useState } from 'react';
import { CARS_DATA } from '../data/cars';
import { useApp } from '../context/AppContext';
import { compareVehicles } from '../services/comparisonEngine';
import { GitCompare, Trophy, Plus, X, Sparkles, ArrowRight, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { VehicleImage } from '../components/ui/VehicleImage';

interface SpecRowDef {
  key: string;
  label: string;
  values: Array<string | number>;
  winnerIndex?: number;
  highlightClass?: string;
}

export const ComparePage: React.FC = () => {
  const { compareIds, userProfile } = useApp();
  const [selectedIds, setSelectedIds] = useState<string[]>(
    compareIds.length > 0 ? compareIds : ['model-creta', 'model-seltos', 'model-grand-vitara']
  );
  const [showDifferencesOnly, setShowDifferencesOnly] = useState(false);

  const selectedVehicles = selectedIds
    .map(id => CARS_DATA.find(c => c.id === id))
    .filter(Boolean) as typeof CARS_DATA;

  const analysis = compareVehicles(selectedVehicles, userProfile);

  const handleAddCar = (carId: string) => {
    if (selectedIds.length < 3 && !selectedIds.includes(carId)) {
      setSelectedIds([...selectedIds, carId]);
    }
  };

  const handleRemoveCar = (carId: string) => {
    setSelectedIds(selectedIds.filter(id => id !== carId));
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
            label: 'Starting Price',
            values: selectedVehicles.map(v => `₹${v.startingPriceLakhs} Lakhs`),
            winnerIndex: getMinWinnerIdx(selectedVehicles.map(v => v.startingPriceLakhs))
          },
          {
            key: 'body',
            label: 'Body Type',
            values: selectedVehicles.map(v => v.bodyType)
          },
          {
            key: 'fuel',
            label: 'Fuel Powertrains',
            values: selectedVehicles.map(v => v.fuelTypes.join(', '))
          },
          {
            key: 'tx',
            label: 'Transmissions',
            values: selectedVehicles.map(v => v.transmissions.join(', '))
          },
          {
            key: 'safety',
            label: 'NCAP Safety Rating',
            values: selectedVehicles.map(v => `${v.ncapRating}-Star (${v.safetyScore}/100)`),
            winnerIndex: getMaxWinnerIdx(selectedVehicles.map(v => v.safetyScore))
          },
          {
            key: 'gc',
            label: 'Ground Clearance',
            values: selectedVehicles.map(v => `${v.groundClearanceMm} mm`),
            winnerIndex: getMaxWinnerIdx(selectedVehicles.map(v => v.groundClearanceMm))
          },
          {
            key: 'boot',
            label: 'Boot Capacity',
            values: selectedVehicles.map(v => `${v.bootSpaceLiters} Liters`),
            winnerIndex: getMaxWinnerIdx(selectedVehicles.map(v => v.bootSpaceLiters))
          },
          {
            key: 'power',
            label: 'Power Output',
            values: selectedVehicles.map(v => `${v.variants[0]?.powerBhp || 'N/A'} PS`),
            winnerIndex: getMaxWinnerIdx(selectedVehicles.map(v => v.variants[0]?.powerBhp || 0))
          },
          {
            key: 'torque',
            label: 'Torque Output',
            values: selectedVehicles.map(v => `${v.variants[0]?.torqueNm || 'N/A'} Nm`),
            winnerIndex: getMaxWinnerIdx(selectedVehicles.map(v => v.variants[0]?.torqueNm || 0))
          },
          {
            key: 'eff',
            label: 'Fuel Efficiency / Range',
            values: selectedVehicles.map(v => {
              const m = v.variants[0]?.mileageKmpl || 16;
              return m > 100 ? `${m} km Range` : `${m} km/l`;
            }),
            winnerIndex: getMaxWinnerIdx(selectedVehicles.map(v => v.variants[0]?.mileageKmpl || 0))
          },
          {
            key: 'adas',
            label: 'Level-2 ADAS Tech',
            values: selectedVehicles.map(v => (v.variants.some(varItem => varItem.hasADAS) ? 'Available' : 'Unavailable'))
          },
          {
            key: 'sunroof',
            label: 'Panoramic / Sunroof',
            values: selectedVehicles.map(v => (v.variants.some(varItem => varItem.hasSunroof) ? 'Available' : 'Unavailable'))
          },
          {
            key: 'vent',
            label: 'Ventilated Seats',
            values: selectedVehicles.map(v =>
              v.variants.some(varItem => varItem.hasVentilatedSeats) ? 'Available' : 'Unavailable'
            )
          },
          {
            key: 'maint',
            label: 'Annual Maintenance',
            values: selectedVehicles.map(v => `~₹${v.annualMaintenanceEstRs.toLocaleString()}/yr`),
            winnerIndex: getMinWinnerIdx(selectedVehicles.map(v => v.annualMaintenanceEstRs))
          },
          {
            key: 'warranty',
            label: 'Factory Warranty',
            values: selectedVehicles.map(v => `${v.warrantyYears} Yrs / ${v.warrantyKm.toLocaleString()} km`)
          },
          {
            key: 'resale',
            label: '5-Year Resale Value',
            values: selectedVehicles.map(v => `${v.resaleValue5YrPercent}% Retention`),
            winnerIndex: getMaxWinnerIdx(selectedVehicles.map(v => v.resaleValue5YrPercent))
          }
        ]
      : [];

  const visibleRows = showDifferencesOnly
    ? specRows.filter(row => new Set(row.values.map(String)).size > 1)
    : specRows;

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-2">
            <GitCompare className="w-7 h-7 text-cyan-400" />
            Intelligent Vehicle Comparison
          </h1>
          <p className="text-xs text-slate-400">
            Head-to-head comparison of up to 3 vehicles with visual winner highlighting and category verdicts.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {selectedVehicles.length >= 2 && (
            <button
              onClick={() => setShowDifferencesOnly(prev => !prev)}
              className={`px-4 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-all ${
                showDifferencesOnly
                  ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              {showDifferencesOnly ? 'Showing Differences Only' : 'Highlight Differences Only'}
            </button>
          )}
          {selectedIds.length > 0 && (
            <button
              onClick={() => setSelectedIds([])}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white bg-slate-900 border border-slate-800"
            >
              Clear Selected Cars
            </button>
          )}
        </div>
      </div>

      {/* Vehicle Selector Slots */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[0, 1, 2].map(slotIdx => {
          const car = selectedVehicles[slotIdx];

          if (car) {
            return (
              <div key={car.id} className="glass-card p-4 rounded-3xl border border-slate-800 relative space-y-3">
                <button
                  onClick={() => handleRemoveCar(car.id)}
                  aria-label={`Remove ${car.name} from comparison`}
                  className="absolute top-3 right-3 p-1.5 rounded-full bg-slate-950/80 text-slate-400 hover:text-white border border-slate-800 z-10"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="w-full h-40 rounded-2xl overflow-hidden border border-slate-800">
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
              className="glass-panel p-6 rounded-3xl border border-dashed border-slate-800 flex flex-col items-center justify-center text-center space-y-3 min-h-[220px]"
            >
              <div className="p-3 rounded-2xl bg-slate-900 text-slate-500">
                <Plus className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-slate-400">Add Vehicle #{slotIdx + 1}</span>
              <select
                aria-label={`Select Vehicle ${slotIdx + 1}`}
                onChange={e => e.target.value && handleAddCar(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none max-w-full"
                defaultValue=""
              >
                <option value="" disabled>
                  Select Car...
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
        <div className="glass-panel p-6 rounded-3xl border border-cyan-500/30 bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 space-y-3">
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
              <div key={idx} className="glass-card p-4 rounded-2xl border border-slate-800 space-y-2">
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
            <div key={row.key} className="glass-card p-4 rounded-2xl border border-slate-800 space-y-2.5">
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
                          : 'bg-slate-950/60 border-slate-800 text-slate-200'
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
        <div className="hidden md:block glass-panel rounded-3xl border border-slate-800 overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-950 border-b border-slate-800">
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

    </div>
  );
};
