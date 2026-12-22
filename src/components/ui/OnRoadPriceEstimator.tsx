import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, DollarSign, ArrowRight, Info } from 'lucide-react';

interface CityTaxRule {
  city: string;
  state: string;
  rtoPetrolPct: number;
  rtoDieselPct: number;
  rtoEvPct: number;
}

const CITY_TAX_RULES: CityTaxRule[] = [
  { city: 'Delhi', state: 'DL', rtoPetrolPct: 7, rtoDieselPct: 9, rtoEvPct: 0 },
  { city: 'Mumbai', state: 'MH', rtoPetrolPct: 11, rtoDieselPct: 13, rtoEvPct: 0 },
  { city: 'Pune', state: 'MH', rtoPetrolPct: 11, rtoDieselPct: 13, rtoEvPct: 0 },
  { city: 'Bengaluru', state: 'KA', rtoPetrolPct: 14, rtoDieselPct: 16, rtoEvPct: 0 },
  { city: 'Hyderabad', state: 'TS', rtoPetrolPct: 12, rtoDieselPct: 14, rtoEvPct: 0 },
  { city: 'Ahmedabad', state: 'GJ', rtoPetrolPct: 6, rtoDieselPct: 6, rtoEvPct: 0 },
  { city: 'Chennai', state: 'TN', rtoPetrolPct: 10, rtoDieselPct: 12, rtoEvPct: 0 },
  { city: 'Kolkata', state: 'WB', rtoPetrolPct: 10, rtoDieselPct: 11, rtoEvPct: 0 }
];

interface OnRoadPriceEstimatorProps {
  carId: string;
  carName: string;
  exShowroomLakhs: number;
  fuelType: string;
}

export const OnRoadPriceEstimator: React.FC<OnRoadPriceEstimatorProps> = ({
  carId,
  carName,
  exShowroomLakhs,
  fuelType
}) => {
  const [selectedCity, setSelectedCity] = useState<string>('Delhi');

  const rule = CITY_TAX_RULES.find(c => c.city === selectedCity) || CITY_TAX_RULES[0];

  const breakdown = useMemo(() => {
    const exRs = Math.round(exShowroomLakhs * 100000);
    const isEV = fuelType.toLowerCase().includes('electric');
    const isDiesel = fuelType.toLowerCase().includes('diesel');

    const rtoPct = isEV ? rule.rtoEvPct : isDiesel ? rule.rtoDieselPct : rule.rtoPetrolPct;
    const rtoRs = Math.round((exRs * rtoPct) / 100);
    const insuranceRs = Math.round(exRs * (isEV ? 0.032 : 0.036));
    const tcsRs = exRs >= 1000000 ? Math.round(exRs * 0.01) : 0;
    const otherChargesRs = 2500; // FASTag + HSRP + registration fee
    const totalRs = exRs + rtoRs + insuranceRs + tcsRs + otherChargesRs;

    return { exRs, rtoRs, rtoPct, insuranceRs, tcsRs, otherChargesRs, totalRs, isEV };
  }, [exShowroomLakhs, fuelType, rule]);

  return (
    <div className="card-level-3 p-4 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="type-meta font-semibold uppercase tracking-wider text-cyan-400 inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" /> City On-Road Price Estimator
          </span>
          <h3 className="type-card text-white">Estimated On-Road Price — {carName}</h3>
        </div>

        <div className="w-full sm:w-52 shrink-0">
          <label htmlFor={`onroad-city-${carId}`} className="sr-only">
            Select city for on-road estimate
          </label>
          <select
            id={`onroad-city-${carId}`}
            value={selectedCity}
            onChange={e => setSelectedCity(e.target.value)}
            className="input-driveiq font-semibold"
          >
            {CITY_TAX_RULES.map(c => (
              <option key={c.city} value={c.city}>
                {c.city} ({c.state})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 space-y-1 text-sm tabular-nums">
          <div className="spec-row">
            <span className="text-slate-400">Ex-Showroom Price</span>
            <span className="text-white font-semibold">₹{breakdown.exRs.toLocaleString('en-IN')}</span>
          </div>
          <div className="spec-row">
            <span className="text-slate-400">
              RTO / Road Tax ({breakdown.rtoPct}%{breakdown.isEV ? ' EV Waiver' : ''})
            </span>
            <span className={breakdown.rtoRs === 0 ? 'text-emerald-400 font-semibold' : 'text-white font-semibold'}>
              {breakdown.rtoRs === 0 ? '₹0 (Exempt)' : `₹${breakdown.rtoRs.toLocaleString('en-IN')}`}
            </span>
          </div>
          <div className="spec-row">
            <span className="text-slate-400">Insurance (1st Yr Est.)</span>
            <span className="text-white font-semibold">₹{breakdown.insuranceRs.toLocaleString('en-IN')}</span>
          </div>
          {breakdown.tcsRs > 0 && (
            <div className="spec-row">
              <span className="text-slate-400">TCS (1% above ₹10L)</span>
              <span className="text-white font-semibold">₹{breakdown.tcsRs.toLocaleString('en-IN')}</span>
            </div>
          )}
          <div className="spec-row">
            <span className="text-slate-400">FASTag & Misc.</span>
            <span className="text-white font-semibold">₹{breakdown.otherChargesRs.toLocaleString('en-IN')}</span>
          </div>
        </div>

        <div className="lg:col-span-5 card-level-1 p-5 space-y-4">
          <div>
            <span className="type-meta uppercase tracking-wider text-slate-400 font-semibold block">
              Est. On-Road ({selectedCity})
            </span>
            <div className="text-3xl font-extrabold text-emerald-400 tabular-nums mt-1">
              ₹{(breakdown.totalRs / 100000).toFixed(2)} Lakhs
            </div>
            <span className="type-meta text-slate-400 tabular-nums">
              ₹{breakdown.totalRs.toLocaleString('en-IN')} total
            </span>
          </div>

          <Link to={`/finance?carId=${carId}`} className="btn-driveiq btn-driveiq-primary w-full">
            <DollarSign className="w-4 h-4" /> Calculate Loan EMI <ArrowRight className="w-4 h-4" />
          </Link>

          <p className="type-meta text-slate-400 flex items-start gap-1.5 leading-snug">
            <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-cyan-400" />
            <span>Indicative estimate. Exact dealer quotes vary by municipal cess, accessories, and insurance add-ons.</span>
          </p>
        </div>
      </div>
    </div>
  );
};
