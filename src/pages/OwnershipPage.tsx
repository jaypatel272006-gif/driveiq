import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CARS_DATA } from '../data/cars';
import { calculateOwnershipCost } from '../services/calculators';
import { Calculator, DollarSign, ArrowRight } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell, ReferenceLine } from 'recharts';
import { VehiclePreviewStrip } from '../components/ui/VehiclePreviewStrip';
import { ChartTooltip } from '../components/ui/ChartTooltip';

export const OwnershipPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialCarId = searchParams.get('carId');
  const [selectedCarId, setSelectedCarId] = useState<string>(
    initialCarId && CARS_DATA.some(c => c.id === initialCarId) ? initialCarId : CARS_DATA[0].id
  );
  const [annualKm, setAnnualKm] = useState<number>(15000);
  const [yearsOwned, setYearsOwned] = useState<number>(5);

  useEffect(() => {
    if (initialCarId && CARS_DATA.some(c => c.id === initialCarId)) {
      setSelectedCarId(initialCarId);
    }
  }, [initialCarId]);

  const car = CARS_DATA.find(c => c.id === selectedCarId) || CARS_DATA[0];
  const purchasePriceRs = (car.startingPriceLakhs + 2.0) * 100000;

  const tco = calculateOwnershipCost(car, purchasePriceRs, annualKm, yearsOwned);

  const chartData = [
    { category: 'Purchase', Cost: Number((tco.purchasePriceRs / 100000).toFixed(2)), color: '#06b6d4' },
    { category: 'Fuel/Energy', Cost: Number((tco.totalFuelCostRs / 100000).toFixed(2)), color: '#f59e0b' },
    { category: 'Service', Cost: Number((tco.totalMaintenanceRs / 100000).toFixed(2)), color: '#3b82f6' },
    { category: 'Insurance', Cost: Number((tco.totalInsuranceRs / 100000).toFixed(2)), color: '#64748b' },
    { category: 'Taxes/RTO', Cost: Number((tco.totalTaxesRs / 100000).toFixed(2)), color: '#94a3b8' },
    { category: 'Resale Credit', Cost: Number(((tco.depreciatedResaleRs / 100000) * -1).toFixed(2)), color: '#10b981' }
  ];

  return (
    <div className="driveiq-page">
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 type-meta font-semibold uppercase tracking-wider">
          <Calculator className="w-3.5 h-3.5" /> Total Cost of Ownership (TCO) Engine
        </div>
        <h1 className="type-hero text-white">
          True <span className="text-cyan-400">Ownership Cost</span> Calculator
        </h1>
        <p className="type-body text-slate-400 max-w-2xl">
          Calculate real-world 3, 5, and 7-year ownership outlay combining fuel, maintenance, insurance, taxes, and depreciated resale value.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        {/* Controls */}
        <div className="lg:col-span-5 card-level-3 p-4 sm:p-6 space-y-5">
          <VehiclePreviewStrip
            vehicle={car}
            subtitle={`Est. Purchase: ₹${(purchasePriceRs / 100000).toFixed(1)}L`}
          />

          <div className="space-y-1.5">
            <label htmlFor="tco-car-select" className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block font-mono">
              Target Vehicle
            </label>
            <select
              id="tco-car-select"
              value={selectedCarId}
              onChange={e => setSelectedCarId(e.target.value)}
              className="input-driveiq font-bold"
            >
              {CARS_DATA.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name} (Starts ₹{c.startingPriceLakhs}L)
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs text-slate-300 font-mono">
              <span>Annual Driving Distance</span>
              <span className="text-emerald-400 font-bold">{annualKm.toLocaleString('en-IN')} km/yr</span>
            </div>
            <input
              type="range"
              min={5000}
              max={35000}
              step={1000}
              value={annualKm}
              onChange={e => setAnnualKm(Number(e.target.value))}
              aria-label="Annual driving distance in kilometres"
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block font-mono">
              Ownership Period
            </span>
            <div className="grid grid-cols-3 gap-2.5 text-xs font-mono">
              {[3, 5, 7].map(yr => (
                <button
                  type="button"
                  key={yr}
                  onClick={() => setYearsOwned(yr)}
                  className={`py-2.5 rounded-xl border text-center font-bold transition-all cursor-pointer ${
                    yearsOwned === yr
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-lg shadow-emerald-500/20'
                      : 'card-level-1 text-slate-300 hover:border-emerald-500/40'
                  }`}
                >
                  {yr} Years
                </button>
              ))}
            </div>
          </div>

          <Link
            to={`/finance?carId=${car.id}`}
            className="btn-driveiq btn-driveiq-secondary w-full gap-2"
          >
            <DollarSign className="w-4 h-4 text-amber-400" />
            Model Loan EMI for {car.name}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* TCO Results Banner & Breakdown */}
        <div className="lg:col-span-7 space-y-6">
          <div className="card-level-3 p-6 sm:p-8 space-y-5">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
              Net Total Ownership Cost ({yearsOwned} Years)
            </span>

            <div>
              <div className="text-4xl sm:text-5xl font-black text-white font-tech-mono">
                ₹{tco.netOwnershipCostRs.toLocaleString('en-IN')}
              </div>
              <p className="text-xs text-slate-400 mt-1.5">
                Effective outlay after recovering est. {yearsOwned}-year resale value of{' '}
                <span className="text-emerald-400 font-semibold font-mono">
                  ₹{(tco.depreciatedResaleRs / 100000).toFixed(2)} Lakhs
                </span>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
              <div className="card-level-1 p-3.5 space-y-0.5">
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Cost / km</span>
                <span className="text-lg text-emerald-400 font-black">₹{tco.costPerKmRs} / km</span>
              </div>
              <div className="card-level-1 p-3.5 space-y-0.5">
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Effective Monthly</span>
                <span className="text-lg text-cyan-400 font-black">
                  ₹{tco.monthlyCostRs.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="card-level-1 p-3.5 space-y-0.5">
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Total Fuel</span>
                <span className="text-lg text-amber-400 font-black">
                  ₹{tco.totalFuelCostRs.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          {/* Breakdown Chart */}
          <div className="card-level-2 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
                {yearsOwned}-Year Cost Component Breakdown (₹ Lakhs)
              </h2>
              <span className="text-[10px] font-mono text-emerald-400">Negative bar = resale credit</span>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
                  <XAxis dataKey="category" stroke="#64748b" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#64748b" tick={{ fontSize: 11 }} tickFormatter={v => `₹${v}L`} />
                  <ReferenceLine y={0} stroke="rgba(148,163,184,0.3)" />
                  <Tooltip
                    cursor={{ fill: 'rgba(6,182,212,0.06)' }}
                    content={
                      <ChartTooltip valueFormatter={val => `₹${val.toFixed(2)} Lakhs`} />
                    }
                  />
                  <Bar dataKey="Cost" name="Cost" radius={[6, 6, 0, 0]}>
                    {chartData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Line-Item Breakdown */}
          <div className="card-level-2 p-6 space-y-2 text-xs font-mono">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Itemized {yearsOwned}-Year Ledger
            </h3>
            <div className="spec-row">
              <span className="text-slate-400">Est. Purchase Price</span>
              <span className="text-white font-bold">₹{tco.purchasePriceRs.toLocaleString('en-IN')}</span>
            </div>
            <div className="spec-row">
              <span className="text-slate-400">Fuel / Energy</span>
              <span className="text-amber-400 font-bold">₹{tco.totalFuelCostRs.toLocaleString('en-IN')}</span>
            </div>
            <div className="spec-row">
              <span className="text-slate-400">Scheduled Maintenance</span>
              <span className="text-cyan-400 font-bold">₹{tco.totalMaintenanceRs.toLocaleString('en-IN')}</span>
            </div>
            <div className="spec-row">
              <span className="text-slate-400">Insurance ({yearsOwned} renewals)</span>
              <span className="text-white font-bold">₹{tco.totalInsuranceRs.toLocaleString('en-IN')}</span>
            </div>
            <div className="spec-row">
              <span className="text-slate-400">Taxes / RTO</span>
              <span className="text-white font-bold">₹{tco.totalTaxesRs.toLocaleString('en-IN')}</span>
            </div>
            <div className="spec-row">
              <span className="text-emerald-400 font-bold">Less: Est. Resale Value</span>
              <span className="text-emerald-400 font-bold">- ₹{tco.depreciatedResaleRs.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
