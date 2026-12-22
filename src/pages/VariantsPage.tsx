import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CARS_DATA } from '../data/cars';
import { matchVehicleVariant, DesiredFeatureSelection } from '../services/variantMatcher';
import { Sliders, Check, X, ArrowRight, DollarSign } from 'lucide-react';
import { VehiclePreviewStrip } from '../components/ui/VehiclePreviewStrip';
import { getVehicleCanonicalRoute } from '../utils/slugify';

const FEATURE_OPTIONS: { key: keyof DesiredFeatureSelection; label: string }[] = [
  { key: 'automatic', label: 'Automatic Transmission' },
  { key: 'sunroof', label: 'Panoramic / Electric Sunroof' },
  { key: 'adas', label: 'Level-2 ADAS Tech' },
  { key: 'ventilatedSeats', label: 'Ventilated Front Seats' },
  { key: 'camera360', label: '360° Surround View Camera' },
  { key: 'wirelessCharger', label: 'Wireless Phone Charging' },
  { key: 'autoAC', label: 'Automatic Climate Control' }
];

export const VariantsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialCarId = searchParams.get('carId');
  const [selectedCarId, setSelectedCarId] = useState<string>(
    initialCarId && CARS_DATA.some(c => c.id === initialCarId) ? initialCarId : CARS_DATA[0].id
  );
  const [desires, setDesires] = useState<DesiredFeatureSelection>({
    sunroof: true,
    adas: false,
    ventilatedSeats: false,
    camera360: false,
    wirelessCharger: true,
    autoAC: true,
    automatic: true
  });
  const [targetBudget, setTargetBudget] = useState<number>(16);

  useEffect(() => {
    if (initialCarId && CARS_DATA.some(c => c.id === initialCarId)) {
      setSelectedCarId(initialCarId);
      const matched = CARS_DATA.find(c => c.id === initialCarId);
      if (matched) {
        setTargetBudget(Math.min(35, Math.max(8, Math.ceil(matched.maxPriceLakhs))));
      }
    }
  }, [initialCarId]);

  const car = CARS_DATA.find(c => c.id === selectedCarId) || CARS_DATA[0];
  const matchResult = matchVehicleVariant(car, desires, targetBudget);
  const targetRoute =
    car.canonicalRoute ||
    getVehicleCanonicalRoute(car.brand, car.name, car.slug, car.brandSlug);

  const toggleFeature = (key: keyof DesiredFeatureSelection) => {
    setDesires(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="driveiq-page">
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 type-meta font-semibold uppercase tracking-wider">
          <Sliders className="w-3.5 h-3.5" /> Exact Variant Matcher
        </div>
        <h1 className="type-hero text-white">
          Find Your <span className="text-cyan-400">Exact Trim</span> Variant
        </h1>
        <p className="type-body text-slate-400 max-w-2xl">
          Select your vehicle and toggle must-have features. DriveIQ scores every trim against your budget to recommend the best-value variant.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        {/* Left Column: Vehicle & Feature Selector */}
        <div className="lg:col-span-5 card-level-3 p-4 sm:p-6 space-y-5">
          <VehiclePreviewStrip
            vehicle={car}
            subtitle={`${car.variants.length} trims available`}
          />

          <div className="space-y-1.5">
            <label htmlFor="variant-car-select" className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block font-mono">
              Select Vehicle
            </label>
            <select
              id="variant-car-select"
              value={selectedCarId}
              onChange={e => setSelectedCarId(e.target.value)}
              className="input-driveiq font-bold"
            >
              {CARS_DATA.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name} (₹{c.startingPriceLakhs}L – ₹{c.maxPriceLakhs}L)
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs text-slate-300 font-mono">
              <span>Target Budget Limit</span>
              <span className="text-cyan-400 font-bold">₹{targetBudget} Lakhs</span>
            </div>
            <input
              type="range"
              min={8}
              max={35}
              step={1}
              value={targetBudget}
              onChange={e => setTargetBudget(Number(e.target.value))}
              aria-label="Target budget limit in Lakhs"
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          {/* Accessible Must-Have Feature Toggles */}
          <div className="space-y-3 pt-3 border-t border-white/10">
            <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block font-mono">
              Must-Have Features
            </span>

            <div className="space-y-2 text-xs">
              {FEATURE_OPTIONS.map(f => {
                const isSelected = Boolean(desires[f.key]);
                return (
                  <button
                    type="button"
                    key={f.key}
                    aria-pressed={isSelected}
                    onClick={() => toggleFeature(f.key)}
                    className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer text-left ${
                      isSelected
                        ? 'bg-cyan-500/15 border-cyan-500/45 text-cyan-400 font-bold'
                        : 'card-level-1 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span>{f.label}</span>
                    <span
                      className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-cyan-500 border-cyan-400 text-slate-950'
                          : 'border-slate-600'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Variant Recommendation Output */}
        <div className="lg:col-span-7 space-y-6">
          <div className="card-level-3 p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-500/15 text-emerald-400 border border-emerald-500/35 uppercase tracking-wider font-mono">
                Recommended Trim • {matchResult.matchScore}% Match
              </span>
              <span className="text-2xl font-black text-emerald-400 font-tech-mono">
                ₹{matchResult.recommendedVariant.priceLakhs} Lakhs
              </span>
            </div>

            <div>
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider font-mono">
                {car.name.toLowerCase().startsWith(car.brand.toLowerCase()) ? car.name : `${car.brand} ${car.name}`}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white mt-0.5">
                {matchResult.recommendedVariant.name}
              </h2>
              <p className="text-xs text-slate-400 font-mono mt-1.5">
                {matchResult.recommendedVariant.powerBhp} PS • {matchResult.recommendedVariant.torqueNm} Nm • {matchResult.recommendedVariant.transmission} ({matchResult.recommendedVariant.fuel})
              </p>
            </div>

            <div className="card-level-1 p-4 text-xs text-slate-300 leading-relaxed font-mono">
              <span className="text-emerald-400 font-bold uppercase block mb-1">
                Match Rationale
              </span>
              {matchResult.whyRecommended}
            </div>

            {/* Included & Missing Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="space-y-2">
                <h3 className="font-bold text-emerald-400 uppercase tracking-wider font-mono">
                  Included ({matchResult.includedFeatures.length})
                </h3>
                <ul className="space-y-1.5 text-slate-300">
                  {matchResult.includedFeatures.map((inc, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {matchResult.missingFeatures.length > 0 && (
                <div className="space-y-2">
                  <h3 className="font-bold text-amber-400 uppercase tracking-wider font-mono">
                    Missing ({matchResult.missingFeatures.length})
                  </h3>
                  <ul className="space-y-1.5 text-slate-400">
                    {matchResult.missingFeatures.map((mis, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <X className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{mis}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-3 pt-2 border-t border-white/10">
              <Link to={targetRoute} className="btn-driveiq btn-driveiq-primary gap-1.5">
                Inspect {car.name} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to={`/finance?carId=${car.id}`}
                className="btn-driveiq btn-driveiq-secondary gap-1.5"
              >
                <DollarSign className="w-3.5 h-3.5 text-amber-400" /> Calculate EMI
              </Link>
            </div>
          </div>

          {/* Alternatives Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {matchResult.cheapestAlternative && (
              <div className="card-level-2 p-5 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                  Cheaper Alternative
                </span>
                <h3 className="text-base font-extrabold text-white">
                  {matchResult.cheapestAlternative.name}
                </h3>
                <p className="text-sm font-black text-emerald-400 font-tech-mono">
                  ₹{matchResult.cheapestAlternative.priceLakhs} Lakhs
                </p>
                <p className="text-xs text-slate-400">
                  Value-oriented entry trim into the {car.name} lineup.
                </p>
              </div>
            )}

            {matchResult.fullyLoadedAlternative && (
              <div className="card-level-2 p-5 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 font-mono">
                  Fully-Loaded Alternative
                </span>
                <h3 className="text-base font-extrabold text-white">
                  {matchResult.fullyLoadedAlternative.name}
                </h3>
                <p className="text-sm font-black text-cyan-400 font-tech-mono">
                  ₹{matchResult.fullyLoadedAlternative.priceLakhs} Lakhs
                </p>
                <p className="text-xs text-slate-400">
                  Flagship trim unlocking the full safety and comfort suite.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
