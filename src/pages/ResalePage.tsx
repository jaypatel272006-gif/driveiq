import React, { useState } from 'react';
import { CARS_DATA } from '../data/cars';
import { predictResaleValue } from '../services/calculators';
import { TrendingDown, Info } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { VehiclePreviewStrip } from '../components/ui/VehiclePreviewStrip';
import { ChartTooltip } from '../components/ui/ChartTooltip';

export const ResalePage: React.FC = () => {
  const [selectedCarId, setSelectedCarId] = useState<string>(CARS_DATA[0].id);
  const [annualKm, setAnnualKm] = useState<number>(12000);
  const [condition, setCondition] = useState<number>(1.0);

  const car = CARS_DATA.find(c => c.id === selectedCarId) || CARS_DATA[0];
  const purchasePriceLakhs = Number((car.startingPriceLakhs + 2.0).toFixed(1));

  const curveData = predictResaleValue(car, purchasePriceLakhs, annualKm, condition);
  const yr3Val = curveData.find(c => c.year === 3) || curveData[0];
  const yr5Val = curveData.find(c => c.year === 5) || curveData[0];
  const yr7Val = curveData.find(c => c.year === 7) || curveData[curveData.length - 1];

  return (
    <div className="driveiq-page">
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 type-meta font-semibold uppercase tracking-wider">
          <TrendingDown className="w-3.5 h-3.5" /> Depreciation Intelligence Engine
        </div>
        <h1 className="type-hero text-white">
          7-Year <span className="text-cyan-400">Resale Value</span> Predictor
        </h1>
        <p className="type-body text-slate-400 max-w-2xl">
          Model vehicle depreciation across 7 years using Indian resale demand trends, annual kilometres driven, and vehicle condition.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        {/* Controls */}
        <div className="lg:col-span-5 card-level-3 p-4 sm:p-6 space-y-5">
          <VehiclePreviewStrip
            vehicle={car}
            subtitle={`Resale Index: ${car.resaleScore}/100`}
          />

          <div className="space-y-1.5">
            <label htmlFor="resale-car-select" className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block font-mono">
              Target Vehicle
            </label>
            <select
              id="resale-car-select"
              value={selectedCarId}
              onChange={e => setSelectedCarId(e.target.value)}
              className="input-driveiq font-bold"
            >
              {CARS_DATA.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name} (Resale Score: {c.resaleScore}/100)
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs text-slate-300 font-mono">
              <span>Expected Annual KM</span>
              <span className="text-cyan-400 font-bold">{annualKm.toLocaleString('en-IN')} km/yr</span>
            </div>
            <input
              type="range"
              min={6000}
              max={25000}
              step={1000}
              value={annualKm}
              onChange={e => setAnnualKm(Number(e.target.value))}
              aria-label="Expected annual kilometres"
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block font-mono">
              Vehicle Condition
            </span>
            <div className="grid grid-cols-3 gap-2.5 font-mono text-xs">
              {[
                { label: 'Excellent', val: 1.05 },
                { label: 'Good', val: 1.0 },
                { label: 'Fair', val: 0.9 }
              ].map(cond => (
                <button
                  type="button"
                  key={cond.label}
                  onClick={() => setCondition(cond.val)}
                  className={`py-2.5 rounded-xl border text-center font-bold transition-all cursor-pointer ${
                    condition === cond.val
                      ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-lg shadow-cyan-500/20'
                      : 'card-level-1 text-slate-300 hover:border-cyan-500/40'
                  }`}
                >
                  {cond.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Output Curve */}
        <div className="lg:col-span-7 space-y-6">
          <div className="card-level-3 p-6 sm:p-8 space-y-5">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
              Estimated 5-Year Resale Range
            </span>

            <div>
              <div className="text-3xl sm:text-5xl font-black text-white font-tech-mono">
                ₹{yr5Val.minEstimatedValueLakhs}L – ₹{yr5Val.maxEstimatedValueLakhs}L
              </div>
              <p className="text-xs text-slate-400 mt-1.5">
                Retains ~<span className="text-emerald-400 font-bold font-mono">{yr5Val.retentionPercentage}%</span> of est. purchase price (₹{purchasePriceLakhs}L) after 5 years.
              </p>
            </div>

            {/* 3 / 5 / 7 Year Snapshot */}
            <div className="grid grid-cols-3 gap-3 font-mono text-xs">
              {[
                { label: 'Year 3', val: yr3Val },
                { label: 'Year 5', val: yr5Val },
                { label: 'Year 7', val: yr7Val }
              ].map(snap => (
                <div key={snap.label} className="card-level-1 p-3.5 text-center space-y-0.5">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">{snap.label}</span>
                  <span className="text-base font-black text-white block">₹{snap.val.estimatedValueLakhs}L</span>
                  <span className="text-[10px] text-emerald-400 block">{snap.val.retentionPercentage}% retained</span>
                </div>
              ))}
            </div>

            <div className="card-level-1 p-3 text-[11px] text-slate-400 flex items-start gap-2">
              <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <span>Estimated band based on depreciation modeling — actual trade-in values vary by city, service history, and trim demand.</span>
            </div>
          </div>

          {/* Depreciation Area Chart */}
          <div className="card-level-2 p-6 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
              7-Year Value Retention Curve (₹ Lakhs)
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={curveData} margin={{ top: 10, right: 8, left: 0, bottom: 4 }}>
                  <defs>
                    <linearGradient id="resaleGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
                  <XAxis dataKey="year" stroke="#64748b" tick={{ fontSize: 11 }} tickFormatter={y => `Yr ${y}`} />
                  <YAxis stroke="#64748b" tick={{ fontSize: 11 }} tickFormatter={v => `₹${v}L`} />
                  <Tooltip
                    content={
                      <ChartTooltip
                        labelPrefix="Year "
                        valueFormatter={val => `₹${val.toFixed(2)} Lakhs`}
                      />
                    }
                  />
                  <Area
                    type="monotone"
                    dataKey="estimatedValueLakhs"
                    name="Est. Value"
                    stroke="#06b6d4"
                    strokeWidth={2.5}
                    fill="url(#resaleGrad)"
                    dot={{ r: 4, fill: '#06b6d4', strokeWidth: 0 }}
                    activeDot={{ r: 6 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
