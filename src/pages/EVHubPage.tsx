import React, { useState } from 'react';
import { CARS_DATA } from '../data/cars';
import { calculateFuelComparison } from '../services/calculators';
import { Zap, BatteryCharging, Fuel, TrendingDown, Shield } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import { VehicleCard } from '../components/ui/VehicleCard';
import { ChartTooltip } from '../components/ui/ChartTooltip';

export const EVHubPage: React.FC = () => {
  const [monthlyKm, setMonthlyKm] = useState<number>(1500);
  const [electricityRate, setElectricityRate] = useState<number>(8.5);
  const [petrolPrice, setPetrolPrice] = useState<number>(96.7);
  const [evPremiumLakhs, setEvPremiumLakhs] = useState<number>(3.0);

  const evCars = CARS_DATA.filter(c => c.fuelTypes.includes('Electric'));

  const fuelComp = calculateFuelComparison(monthlyKm, petrolPrice, 89.6, 76.5, electricityRate);
  const evData = fuelComp.find(f => f.fuelType.includes('Electric'))!;
  const petrolData = fuelComp.find(f => f.fuelType === 'Petrol')!;

  const monthlySavings = petrolData.monthlyCostRs - evData.monthlyCostRs;
  const fiveYearSavings = petrolData.fiveYearCostRs - evData.fiveYearCostRs;
  const breakevenMonths =
    monthlySavings > 0 ? Math.ceil((evPremiumLakhs * 100000) / monthlySavings) : null;
  const breakevenYearsLabel = breakevenMonths
    ? `${Math.floor(breakevenMonths / 12)}y ${breakevenMonths % 12}m`
    : 'N/A';

  const avgMaintSavings = Math.round(
    evCars.reduce((sum, c) => sum + c.annualMaintenanceEstRs, 0) / Math.max(evCars.length, 1)
  );

  const chartData = [
    { period: '1 Year', EV: evData.annualCostRs, Petrol: petrolData.annualCostRs },
    { period: '3 Years', EV: evData.threeYearCostRs, Petrol: petrolData.threeYearCostRs },
    { period: '5 Years', EV: evData.fiveYearCostRs, Petrol: petrolData.fiveYearCostRs }
  ];

  return (
    <div className="driveiq-page">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 type-meta font-semibold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" /> Electric Vehicle Intelligence Hub
          </div>
          <h1 className="type-hero text-white">
            EV Range & <span className="text-cyan-400">Lifetime Savings</span>
          </h1>
          <p className="type-body text-slate-400 max-w-2xl">
            Compare electric SUVs and hatchbacks, model home vs public charging tariffs, and estimate real 5-year running cost savings against petrol.
          </p>
        </div>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 shrink-0">
          <div className="card-level-1 px-4 py-3 text-center">
            <span className="text-[11px] font-medium uppercase text-slate-400 block">EV Models</span>
            <span className="text-xl font-extrabold text-cyan-400 tabular-nums">{evCars.length}</span>
          </div>
          <div className="card-level-1 px-4 py-3 text-center">
            <span className="text-[11px] font-medium uppercase text-slate-400 block">Avg Service</span>
            <span className="text-xl font-extrabold text-emerald-400 tabular-nums">
              ₹{(avgMaintSavings / 1000).toFixed(1)}k/yr
            </span>
          </div>
          <div className="card-level-1 px-4 py-3 text-center">
            <span className="text-[11px] font-medium uppercase text-slate-400 block">Cost / km</span>
            <span className="text-xl font-extrabold text-white tabular-nums">
              ₹{(evData.costPerKmRs || 1.28).toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* EV SAVINGS CALCULATOR SECTION */}
      <div className="card-level-3 p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Controls */}
        <div className="lg:col-span-5 space-y-5">
          <h2 className="type-card text-white flex items-center gap-2">
            <BatteryCharging className="w-5 h-5 text-cyan-400 shrink-0" />
            EV vs Petrol Savings Calculator
          </h2>

          <div className="space-y-2">
            <div className="flex justify-between text-sm text-slate-300">
              <span>Monthly Driving</span>
              <span className="text-cyan-400 font-semibold tabular-nums">{monthlyKm.toLocaleString('en-IN')} km/mo</span>
            </div>
            <input
              type="range"
              min={500}
              max={4000}
              step={100}
              value={monthlyKm}
              onChange={e => setMonthlyKm(Number(e.target.value))}
              aria-label="Monthly driving distance in kilometres"
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="flex justify-between type-meta text-slate-500 tabular-nums">
              <span>500 km</span>
              <span>2,000 km</span>
              <span>4,000 km</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs font-mono">
            <div className="space-y-1.5">
              <label htmlFor="ev-tariff" className="text-slate-400 block font-semibold">
                EV Tariff (₹/kWh)
              </label>
              <input
                id="ev-tariff"
                type="number"
                step="0.5"
                min={1}
                value={electricityRate}
                onChange={e => setElectricityRate(Math.max(1, Number(e.target.value) || 0))}
                className="input-driveiq font-mono font-bold text-cyan-400"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="petrol-price" className="text-slate-400 block font-semibold">
                Petrol Price (₹/L)
              </label>
              <input
                id="petrol-price"
                type="number"
                step="0.5"
                min={1}
                value={petrolPrice}
                onChange={e => setPetrolPrice(Math.max(1, Number(e.target.value) || 0))}
                className="input-driveiq font-mono font-bold text-amber-400"
              />
            </div>
          </div>

          {/* Savings Metric Box */}
          <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-2">
            <div className="flex items-center gap-1.5 text-[10px] uppercase font-bold font-mono tracking-wider text-emerald-400">
              <TrendingDown className="w-3.5 h-3.5" />
              Estimated 5-Year Fuel Savings
            </div>
            <div className="text-3xl sm:text-4xl font-black text-emerald-400 font-tech-mono">
              ₹{fiveYearSavings.toLocaleString('en-IN')}
            </div>
            <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-300 pt-1">
              <span>~₹{monthlySavings.toLocaleString('en-IN')}/mo saved</span>
              <span className="text-slate-600">•</span>
              <span className="inline-flex items-center gap-1 font-mono text-slate-400">
                <Fuel className="w-3 h-3 text-amber-400" /> ₹{petrolData.monthlyCostRs.toLocaleString('en-IN')}/mo petrol
              </span>
            </div>
          </div>
        </div>

        {/* Recharts Bar Chart */}
        <div className="lg:col-span-7 card-level-1 p-4 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
              Accumulated Energy Cost Comparison (₹)
            </h3>
            <span className="text-[10px] font-mono text-slate-500">EV vs Petrol (15 km/l baseline)</span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
                <XAxis dataKey="period" stroke="#64748b" tick={{ fontSize: 12 }} />
                <YAxis
                  stroke="#64748b"
                  tick={{ fontSize: 11 }}
                  tickFormatter={v => `₹${(Number(v) / 100000).toFixed(1)}L`}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(6,182,212,0.06)' }}
                  content={
                    <ChartTooltip valueFormatter={val => `₹${val.toLocaleString('en-IN')}`} />
                  }
                />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="EV" name="Electric (EV)" fill="#06b6d4" radius={[6, 6, 0, 0]} />
                <Bar dataKey="Petrol" name="Petrol" fill="#f59e0b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* EV BREAKEVEN & 4-FUEL COMPARISON MATRIX */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
        <div className="lg:col-span-5 card-level-3 p-4 sm:p-6 space-y-5 flex flex-col justify-between">
          <div className="space-y-2">
            <span className="type-meta font-semibold uppercase tracking-wider text-emerald-400">
              EV Breakeven Estimator
            </span>
            <h2 className="type-card text-white">When Does Going Electric Pay Off?</h2>
            <p className="text-sm text-slate-400">
              Adjust the upfront EV price premium over a similar petrol car to see how fast fuel savings recover it.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm text-slate-300">
              <span>Upfront EV Price Premium</span>
              <span className="text-cyan-400 font-semibold tabular-nums">₹{evPremiumLakhs.toFixed(1)} Lakhs</span>
            </div>
            <input
              type="range"
              min={1}
              max={8}
              step={0.5}
              value={evPremiumLakhs}
              onChange={e => setEvPremiumLakhs(Number(e.target.value))}
              aria-label="Upfront EV price premium in Lakhs"
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="card-level-1 p-4 space-y-1">
            <span className="type-meta uppercase tracking-wider text-slate-400 font-semibold block">
              Estimated Payback Period
            </span>
            <div className="text-3xl font-extrabold text-emerald-400 tabular-nums">
              {breakevenYearsLabel}
            </div>
            <span className="type-meta text-slate-400">
              At {monthlyKm.toLocaleString('en-IN')} km/mo driving (~₹{Math.max(0, monthlySavings).toLocaleString('en-IN')}/mo saved vs petrol).
            </span>
          </div>
        </div>

        <div className="lg:col-span-7 card-level-3 p-4 sm:p-6 space-y-4">
          <div className="space-y-1">
            <span className="type-meta font-semibold uppercase tracking-wider text-cyan-400">
              All-Powertrain Comparison
            </span>
            <h2 className="type-card text-white">EV vs CNG vs Diesel vs Petrol</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 tabular-nums">
            {fuelComp.map(item => {
              const isEVItem = item.fuelType.includes('Electric');
              return (
                <div
                  key={item.fuelType}
                  className={`card-level-1 p-4 space-y-2 ${isEVItem ? 'border-cyan-500/40' : ''}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-sm font-bold ${isEVItem ? 'text-cyan-400' : 'text-white'}`}>
                      {item.fuelType}
                    </span>
                    <span className="type-meta text-emerald-400 font-semibold">
                      ₹{item.costPerKmRs}/km
                    </span>
                  </div>
                  <div className="spec-row !py-1.5 text-sm">
                    <span className="text-slate-400">Monthly</span>
                    <span className="text-white font-semibold">₹{item.monthlyCostRs.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="spec-row !py-1.5 text-sm">
                    <span className="text-slate-400">5-Year Total</span>
                    <span className="text-amber-400 font-semibold">₹{item.fiveYearCostRs.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ELECTRIC VEHICLES DISCOVERY */}
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-black text-white">Electric Vehicles in Database</h2>
            <p className="text-xs text-slate-400">
              Standardized studio view with quick compare, garage save, and direct spec access.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
            <Shield className="w-3.5 h-3.5" /> Verified DriveIQ Data
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {evCars.map(car => (
            <VehicleCard key={car.id} vehicle={car} />
          ))}
        </div>
      </div>
    </div>
  );
};
