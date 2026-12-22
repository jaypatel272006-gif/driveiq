import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CARS_DATA } from '../data/cars';
import { calculateEMI } from '../services/calculators';
import { DollarSign, Wallet, CheckCircle2, AlertTriangle, TrendingUp } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { VehiclePreviewStrip } from '../components/ui/VehiclePreviewStrip';
import { ChartTooltip } from '../components/ui/ChartTooltip';

export const FinancePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialCarId = searchParams.get('carId');
  const initialCar = initialCarId ? CARS_DATA.find(c => c.id === initialCarId) : undefined;

  const defaultCar = initialCar || CARS_DATA[0];
  const [selectedCarId, setSelectedCarId] = useState<string>(defaultCar?.id || '');
  const [carPriceLakhs, setCarPriceLakhs] = useState<number>(
    defaultCar ? Number((defaultCar.startingPriceLakhs + 1.5).toFixed(1)) : 15
  );
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(8.8);
  const [tenureMonths, setTenureMonths] = useState<number>(60);
  const [userMonthlyIncome, setUserMonthlyIncome] = useState<number>(120000);

  useEffect(() => {
    if (initialCar) {
      setSelectedCarId(initialCar.id);
      setCarPriceLakhs(Number((initialCar.startingPriceLakhs + 1.5).toFixed(1)));
    }
  }, [initialCarId, initialCar]);

  const selectedCar = CARS_DATA.find(c => c.id === selectedCarId) || CARS_DATA[0];
  const carPriceRs = carPriceLakhs * 100000;
  const downPaymentRs = Math.round((carPriceRs * downPaymentPercent) / 100);

  const emiResult = calculateEMI(carPriceRs, downPaymentRs, interestRate, tenureMonths, userMonthlyIncome);

  const emi3Yr = calculateEMI(carPriceRs, downPaymentRs, interestRate, 36, userMonthlyIncome);
  const emi5Yr = calculateEMI(carPriceRs, downPaymentRs, interestRate, 60, userMonthlyIncome);
  const emi7Yr = calculateEMI(carPriceRs, downPaymentRs, interestRate, 84, userMonthlyIncome);

  const pieData = [
    { name: 'Loan Principal', value: emiResult.loanAmountRs, color: '#06b6d4' },
    { name: 'Total Interest', value: emiResult.totalInterestRs, color: '#f59e0b' }
  ];

  const emiToIncomePercent = userMonthlyIncome > 0
    ? Math.round((emiResult.monthlyEmiRs / userMonthlyIncome) * 100)
    : 0;

  return (
    <div className="driveiq-page">
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 type-meta font-semibold uppercase tracking-wider">
          <DollarSign className="w-3.5 h-3.5" /> Finance & Loan EMI Studio
        </div>
        <h1 className="type-hero text-white">
          Car Loan EMI & <span className="text-cyan-400">Affordability Studio</span>
        </h1>
        <p className="type-body text-slate-400 max-w-2xl">
          Model down payments, interest rates, and loan tenures against your monthly income with instant principal vs interest breakdowns.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        {/* Left Column: Preview + Interactive Inputs */}
        <div className="lg:col-span-5 card-level-3 p-4 sm:p-6 space-y-5">
          {selectedCar && (
            <VehiclePreviewStrip
              vehicle={selectedCar}
              subtitle={`Est. On-Road: ₹${carPriceLakhs.toFixed(1)}L`}
            />
          )}

          {/* Preset Car Select */}
          <div className="space-y-1.5">
            <label htmlFor="finance-car-select" className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block font-mono">
              Load Car Price Preset
            </label>
            <select
              id="finance-car-select"
              value={selectedCarId}
              onChange={e => {
                const car = CARS_DATA.find(c => c.id === e.target.value);
                setSelectedCarId(e.target.value);
                if (car) setCarPriceLakhs(Number((car.startingPriceLakhs + 1.5).toFixed(1)));
              }}
              className="input-driveiq font-bold"
            >
              {CARS_DATA.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name} (~₹{c.startingPriceLakhs}L Ex-Showroom)
                </option>
              ))}
            </select>
          </div>

          {/* Car Price */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-slate-300 font-mono">
              <span>On-Road Price</span>
              <span className="text-amber-400 font-bold">₹{carPriceLakhs.toFixed(1)} Lakhs</span>
            </div>
            <input
              type="range"
              min={5}
              max={40}
              step={0.5}
              value={carPriceLakhs}
              onChange={e => setCarPriceLakhs(Number(e.target.value))}
              aria-label="Vehicle on-road price in Lakhs"
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          {/* Down Payment % */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-slate-300 font-mono">
              <span>Down Payment ({downPaymentPercent}%)</span>
              <span className="text-emerald-400 font-bold">₹{(downPaymentRs / 100000).toFixed(2)} Lakhs</span>
            </div>
            <input
              type="range"
              min={10}
              max={60}
              step={5}
              value={downPaymentPercent}
              onChange={e => setDownPaymentPercent(Number(e.target.value))}
              aria-label="Down payment percentage"
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>

          {/* Interest Rate */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-slate-300 font-mono">
              <span>Annual Interest Rate</span>
              <span className="text-cyan-400 font-bold">{interestRate.toFixed(1)}% p.a.</span>
            </div>
            <input
              type="range"
              min={7.0}
              max={14.0}
              step={0.1}
              value={interestRate}
              onChange={e => setInterestRate(Number(e.target.value))}
              aria-label="Annual interest rate percentage"
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          {/* Loan Tenure */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block font-mono">
              Loan Tenure
            </span>
            <div className="grid grid-cols-3 gap-2.5 font-mono text-xs">
              {[36, 60, 84].map(m => (
                <button
                  type="button"
                  key={m}
                  onClick={() => setTenureMonths(m)}
                  className={`py-2.5 px-2 rounded-xl border text-center font-bold transition-all cursor-pointer ${
                    tenureMonths === m
                      ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-lg shadow-cyan-500/20'
                      : 'card-level-1 text-slate-300 hover:border-cyan-500/40'
                  }`}
                >
                  {m / 12} Yrs
                </button>
              ))}
            </div>
          </div>

          {/* User Monthly Income */}
          <div className="pt-3 border-t border-white/10 space-y-1.5">
            <label htmlFor="monthly-income" className="text-[11px] font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5 font-mono">
              <Wallet className="w-3.5 h-3.5 text-cyan-400" /> Monthly Net Income (₹)
            </label>
            <input
              id="monthly-income"
              type="number"
              step="5000"
              min={10000}
              value={userMonthlyIncome}
              onChange={e => setUserMonthlyIncome(Math.max(0, Number(e.target.value) || 0))}
              className="input-driveiq font-mono font-bold"
            />
          </div>
        </div>

        {/* Right Column: Output Metrics & Charts */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main EMI Metric Banner */}
          <div className="card-level-3 p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4" /> Monthly Loan EMI
              </span>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold font-mono inline-flex items-center gap-1.5 border ${
                  emiResult.affordabilityStatus === 'Comfortable'
                    ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/35'
                    : emiResult.affordabilityStatus === 'Stretch'
                    ? 'bg-amber-500/15 text-amber-400 border-amber-500/35'
                    : 'bg-red-500/15 text-red-400 border-red-500/35'
                }`}
              >
                {emiResult.affordabilityStatus === 'Comfortable' ? (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                ) : (
                  <AlertTriangle className="w-3.5 h-3.5" />
                )}
                {emiResult.affordabilityStatus} ({emiToIncomePercent}% of income)
              </span>
            </div>

            <div>
              <div className="text-4xl sm:text-5xl font-black text-white font-tech-mono">
                ₹{emiResult.monthlyEmiRs.toLocaleString('en-IN')}
                <span className="text-base font-semibold text-slate-400 font-sans ml-1.5">/mo</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                For {tenureMonths / 12} years ({tenureMonths} monthly installments) at {interestRate.toFixed(1)}% p.a.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
              <div className="card-level-1 p-3.5 space-y-0.5">
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Loan Amount</span>
                <span className="text-base text-cyan-400 font-black">
                  ₹{emiResult.loanAmountRs.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="card-level-1 p-3.5 space-y-0.5">
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Total Interest</span>
                <span className="text-base text-amber-400 font-black">
                  ₹{emiResult.totalInterestRs.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="card-level-1 p-3.5 space-y-0.5">
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Total Repayment</span>
                <span className="text-base text-white font-black">
                  ₹{emiResult.totalRepaymentRs.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          {/* Principal vs Interest Pie Chart */}
          <div className="card-level-2 p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    innerRadius={50}
                    outerRadius={78}
                    paddingAngle={4}
                    stroke="none"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    content={
                      <ChartTooltip valueFormatter={val => `₹${val.toLocaleString('en-IN')}`} />
                    }
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3 text-xs font-mono">
              <h3 className="font-extrabold text-white font-sans text-sm uppercase tracking-wider">
                Repayment Composition
              </h3>
              <div className="card-level-1 flex items-center justify-between p-3">
                <span className="text-cyan-400 font-bold flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                  Principal
                </span>
                <span className="text-white font-bold">
                  ₹{(emiResult.loanAmountRs / 100000).toFixed(2)}L ({emiResult.principalRatioPercent}%)
                </span>
              </div>
              <div className="card-level-1 flex items-center justify-between p-3">
                <span className="text-amber-400 font-bold flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  Interest
                </span>
                <span className="text-white font-bold">
                  ₹{(emiResult.totalInterestRs / 100000).toFixed(2)}L ({100 - emiResult.principalRatioPercent}%)
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-sans leading-relaxed pt-1">
                Tip: Keeping car EMI under 15–20% of net monthly income leaves comfortable room for fuel, insurance, and service.
              </p>
            </div>
          </div>

          {/* Interactive Tenure Comparison Grid */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
              Compare Loan Tenures (Click to Select)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono text-center">
              {[
                { months: 36, label: '3 Years (36M)', data: emi3Yr },
                { months: 60, label: '5 Years (60M)', data: emi5Yr },
                { months: 84, label: '7 Years (84M)', data: emi7Yr }
              ].map(t => {
                const isSelected = tenureMonths === t.months;
                return (
                  <button
                    type="button"
                    key={t.months}
                    onClick={() => setTenureMonths(t.months)}
                    className={`p-4 rounded-2xl border space-y-1 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-cyan-500/15 border-cyan-400 shadow-lg shadow-cyan-500/15'
                        : 'card-level-1 hover:border-cyan-500/35'
                    }`}
                  >
                    <span className={`text-[10px] block uppercase font-bold ${isSelected ? 'text-cyan-400' : 'text-slate-400'}`}>
                      {t.label}
                    </span>
                    <span className="text-lg font-black text-white block">
                      ₹{t.data.monthlyEmiRs.toLocaleString('en-IN')}/mo
                    </span>
                    <span className="text-[11px] text-amber-400 block">
                      Interest: ₹{(t.data.totalInterestRs / 100000).toFixed(2)}L
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
