import React, { useState } from 'react';
import { CARS_DATA } from '../data/cars';
import { Calculator, ShieldCheck, CheckCircle, AlertTriangle } from 'lucide-react';
import { VehiclePreviewStrip } from '../components/ui/VehiclePreviewStrip';

export const UsedCarsPage: React.FC = () => {
  const [selectedCarId, setSelectedCarId] = useState<string>(CARS_DATA[0].id);
  const [usedAgeYears, setUsedAgeYears] = useState<number>(3);

  const car = CARS_DATA.find(c => c.id === selectedCarId) || CARS_DATA[0];
  const newPriceLakhs = Number((car.startingPriceLakhs + 2.5).toFixed(2));

  const usedPriceLakhs = Number((newPriceLakhs * (1 - usedAgeYears * 0.11)).toFixed(2));
  const priceSavingsLakhs = Number((newPriceLakhs - usedPriceLakhs).toFixed(2));

  const new5YrMaintRs = car.annualMaintenanceEstRs * 5;
  const used5YrMaintRs = Math.round(car.annualMaintenanceEstRs * 1.55 * 5);

  const new5YrDepreciationRs = Math.round(newPriceLakhs * 100000 * 0.45);
  const used5YrDepreciationRs = Math.round(usedPriceLakhs * 100000 * 0.28);

  const new5YrTotalExposure = new5YrDepreciationRs + new5YrMaintRs;
  const used5YrTotalExposure = used5YrDepreciationRs + used5YrMaintRs;
  const net5YrDelta = new5YrTotalExposure - used5YrTotalExposure;

  return (
    <div className="driveiq-page">
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 type-meta font-semibold uppercase tracking-wider">
          <Calculator className="w-3.5 h-3.5" /> Financial Verdict Engine
        </div>
        <h1 className="type-hero text-white">
          Buy <span className="text-cyan-400">New or Used?</span>
        </h1>
        <p className="type-body text-slate-400 max-w-2xl">
          Compare 5-year depreciation exposure, warranty peace of mind, and maintenance cost between a brand new car and a {usedAgeYears}-year-old used alternative.
        </p>
      </div>

      {/* Control Inputs + Studio Preview */}
      <div className="card-level-3 p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
        <div className="lg:col-span-4">
          <VehiclePreviewStrip
            vehicle={car}
            subtitle={`New Mid-Trim: ₹${newPriceLakhs}L`}
          />
        </div>

        <div className="lg:col-span-8 space-y-5">
          <div className="space-y-1.5">
            <label htmlFor="used-car-select" className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block font-mono">
              Target Vehicle
            </label>
            <select
              id="used-car-select"
              value={selectedCarId}
              onChange={e => setSelectedCarId(e.target.value)}
              className="input-driveiq font-bold"
            >
              {CARS_DATA.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name} (New Mid-Trim ~₹{(c.startingPriceLakhs + 2.5).toFixed(1)}L)
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs text-slate-300 font-mono">
              <span>Used Vehicle Age</span>
              <span className="text-amber-400 font-bold">{usedAgeYears} {usedAgeYears === 1 ? 'Year' : 'Years'} Old</span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              step={1}
              value={usedAgeYears}
              onChange={e => setUsedAgeYears(Number(e.target.value))}
              aria-label="Used car age in years"
              className="w-full accent-amber-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-500">
              {[1, 2, 3, 4, 5].map(y => (
                <span key={y}>{y}y</span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
            <div className="card-level-1 p-3.5 space-y-0.5">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Upfront Savings</span>
              <span className="text-lg font-black text-emerald-400">₹{priceSavingsLakhs}L</span>
            </div>
            <div className="card-level-1 p-3.5 space-y-0.5">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">5-Yr Cost Delta</span>
              <span className="text-lg font-black text-cyan-400">
                ₹{(Math.abs(net5YrDelta) / 100000).toFixed(2)}L
              </span>
            </div>
            <div className="card-level-1 p-3.5 space-y-0.5">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Financial Edge</span>
              <span className="text-lg font-black text-amber-400">
                {net5YrDelta > 0 ? 'Used Car' : 'Brand New'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* NEW VS USED SIDE-BY-SIDE MATRIX */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* BRAND NEW CAR */}
        <div className="card-level-2 p-6 space-y-5 border-cyan-500/30">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="px-2.5 py-0.5 rounded-md bg-cyan-500/15 border border-cyan-500/30 text-[10px] font-mono font-bold text-cyan-400 uppercase">
              Option A
            </span>
            <h2 className="text-lg font-black text-white">Brand New {car.name}</h2>
          </div>

          <div className="space-y-1 font-mono text-xs">
            <div className="spec-row">
              <span className="text-slate-400">Initial Outlay</span>
              <span className="text-white font-bold">₹{newPriceLakhs} Lakhs</span>
            </div>
            <div className="spec-row">
              <span className="text-slate-400">5-Yr Depreciation Loss</span>
              <span className="text-amber-400 font-bold">₹{new5YrDepreciationRs.toLocaleString('en-IN')}</span>
            </div>
            <div className="spec-row">
              <span className="text-slate-400">5-Yr Maintenance</span>
              <span className="text-emerald-400 font-bold">₹{new5YrMaintRs.toLocaleString('en-IN')}</span>
            </div>
            <div className="spec-row">
              <span className="text-slate-400">Company Warranty</span>
              <span className="text-emerald-400 font-bold">{car.warrantyYears} Yrs / {car.warrantyKm.toLocaleString('en-IN')} km</span>
            </div>
          </div>

          <div className="card-level-1 p-3.5 text-xs text-slate-300 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400">
              <CheckCircle className="w-3.5 h-3.5 shrink-0" />
              <span>Full company warranty & latest safety/infotainment updates</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <CheckCircle className="w-3.5 h-3.5 shrink-0" />
              <span>Zero hidden wear-and-tear or accident history risk</span>
            </div>
          </div>
        </div>

        {/* USED CAR */}
        <div className="card-level-2 p-6 space-y-5 border-amber-500/30">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="px-2.5 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/30 text-[10px] font-mono font-bold text-amber-400 uppercase">
              Option B
            </span>
            <h2 className="text-lg font-black text-white">{usedAgeYears}-Yr Used {car.name}</h2>
          </div>

          <div className="space-y-1 font-mono text-xs">
            <div className="spec-row">
              <span className="text-slate-400">Initial Outlay</span>
              <span className="text-emerald-400 font-bold">₹{usedPriceLakhs}L (Saves ₹{priceSavingsLakhs}L)</span>
            </div>
            <div className="spec-row">
              <span className="text-slate-400">5-Yr Depreciation Loss</span>
              <span className="text-emerald-400 font-bold">₹{used5YrDepreciationRs.toLocaleString('en-IN')}</span>
            </div>
            <div className="spec-row">
              <span className="text-slate-400">5-Yr Maintenance</span>
              <span className="text-amber-400 font-bold">₹{used5YrMaintRs.toLocaleString('en-IN')}</span>
            </div>
            <div className="spec-row">
              <span className="text-slate-400">Company Warranty</span>
              <span className="text-amber-400 font-bold">Expired / Extended Only</span>
            </div>
          </div>

          <div className="card-level-1 p-3.5 text-xs text-slate-300 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400">
              <CheckCircle className="w-3.5 h-3.5 shrink-0" />
              <span>Much lower upfront outlay & slower depreciation curve</span>
            </div>
            <div className="flex items-center gap-2 text-amber-400">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>Requires pre-delivery inspection & service-history check</span>
            </div>
          </div>
        </div>
      </div>

      {/* AI VERDICT */}
      <div className="card-level-3 p-6 sm:p-8 space-y-2.5">
        <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-cyan-400" />
          DriveIQ Financial Verdict
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Buying a {usedAgeYears}-year-old used <strong>{car.name}</strong> saves you <strong>₹{priceSavingsLakhs} Lakhs</strong> upfront with lower subsequent depreciation (total 5-year depreciation + maintenance delta of ~<strong>₹{(Math.abs(net5YrDelta) / 100000).toFixed(2)} Lakhs</strong>). If you drive <strong>&gt;1,500 km/month</strong> or prioritize company warranty peace of mind, <strong>Brand New</strong> justifies the premium.
        </p>
      </div>
    </div>
  );
};
