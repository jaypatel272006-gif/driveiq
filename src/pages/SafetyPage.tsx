import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CARS_DATA } from '../data/cars';
import { ShieldCheck, CheckCircle, Lock, ArrowRight, Shield } from 'lucide-react';
import { ScoreRing } from '../components/ui/ScoreRing';
import { VehicleImage } from '../components/ui/VehicleImage';
import { getVehicleCanonicalRoute } from '../utils/slugify';

type SafetyFilter = 'all' | 'five-star' | 'adas';

export const SafetyPage: React.FC = () => {
  const [filter, setFilter] = useState<SafetyFilter>('all');

  const sortedSafetyCars = useMemo(() => {
    const base = [...CARS_DATA].sort((a, b) => b.safetyScore - a.safetyScore);
    if (filter === 'five-star') return base.filter(c => c.ncapRating >= 5);
    if (filter === 'adas') return base.filter(c => c.variants.some(v => v.hasADAS));
    return base;
  }, [filter]);

  const fiveStarCount = CARS_DATA.filter(c => c.ncapRating >= 5).length;
  const adasCount = CARS_DATA.filter(c => c.variants.some(v => v.hasADAS)).length;
  const avgSafety = Math.round(
    CARS_DATA.reduce((sum, c) => sum + c.safetyScore, 0) / Math.max(CARS_DATA.length, 1)
  );

  const safetyDictionary = [
    {
      name: 'Level-2 ADAS',
      desc: 'Autonomous Emergency Braking, Lane Keep Assist, Adaptive Cruise Control, and Forward Collision Warning.'
    },
    {
      name: 'Global / Bharat NCAP',
      desc: 'Independent crash tests evaluating adult and child occupant protection during frontal and side impacts.'
    },
    {
      name: 'Electronic Stability (ESC)',
      desc: 'Prevents skidding during sudden evasive maneuvers by selectively braking individual wheels.'
    },
    {
      name: 'ISOFIX Child Mounts',
      desc: 'Standardized rigid anchor points for securing child seats directly to the vehicle chassis.'
    }
  ];

  return (
    <div className="driveiq-page">
      {/* Header + KPI Strip */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-400 type-meta font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" /> Safety Intelligence Dashboard
          </div>
          <h1 className="type-hero text-white">
            Vehicle Safety & <span className="text-cyan-400">Crash Ratings</span>
          </h1>
          <p className="type-body text-slate-400 max-w-2xl">
            Compare GNCAP and Bharat NCAP ratings, standard airbag counts, ESC coverage, and Level-2 ADAS availability across the catalogue.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:gap-4 shrink-0">
          <div className="card-level-1 px-4 py-3 text-center">
            <span className="text-[11px] font-medium uppercase text-slate-400 block">5★ Rated</span>
            <span className="text-xl font-extrabold text-amber-400 tabular-nums">{fiveStarCount}</span>
          </div>
          <div className="card-level-1 px-4 py-3 text-center">
            <span className="text-[11px] font-medium uppercase text-slate-400 block">ADAS Models</span>
            <span className="text-xl font-extrabold text-cyan-400 tabular-nums">{adasCount}</span>
          </div>
          <div className="card-level-1 px-4 py-3 text-center">
            <span className="text-[11px] font-medium uppercase text-slate-400 block">Avg Score</span>
            <span className="text-xl font-extrabold text-emerald-400 tabular-nums">{avgSafety}</span>
          </div>
        </div>
      </div>

      {/* SAFETY DICTIONARY */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {safetyDictionary.map((item, idx) => (
          <div key={idx} className="card-level-1 p-4 space-y-1.5">
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5 font-mono">
              <Lock className="w-3.5 h-3.5 shrink-0" /> {item.name}
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* VEHICLES SAFETY RANKINGS LIST */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-2xl font-black text-white">
            Safety Leaderboard ({sortedSafetyCars.length})
          </h2>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: `All (${CARS_DATA.length})` },
              { id: 'five-star', label: `5★ NCAP (${fiveStarCount})` },
              { id: 'adas', label: `Level-2 ADAS (${adasCount})` }
            ].map(tab => (
              <button
                type="button"
                key={tab.id}
                onClick={() => setFilter(tab.id as SafetyFilter)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold font-mono border transition-all cursor-pointer ${
                  filter === tab.id
                    ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-lg shadow-cyan-500/20'
                    : 'card-level-1 text-slate-300 hover:border-cyan-500/40'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sortedSafetyCars.map((car, index) => {
            const hasADAS = car.variants.some(v => v.hasADAS);
            const targetRoute =
              car.canonicalRoute ||
              getVehicleCanonicalRoute(car.brand, car.name, car.slug, car.brandSlug);

            return (
              <div key={car.id} className="card-level-2 p-5 sm:p-6 space-y-4 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/25 text-[10px] font-bold font-mono text-cyan-400">
                        #{index + 1}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 font-mono">
                        {car.brand}
                      </span>
                    </div>
                    <h3 className="text-xl font-black text-white mt-1 truncate">{car.name}</h3>
                    <span className="text-xs text-amber-400 font-bold font-mono inline-flex items-center gap-1 mt-0.5">
                      <Shield className="w-3.5 h-3.5 shrink-0" />
                      {car.ncapRating}-Star Safety • {car.ncapTestAgency}
                    </span>
                  </div>
                  <ScoreRing score={car.safetyScore} size={62} strokeWidth={6} color="#3b82f6" label="Safety" />
                </div>

                <Link
                  to={targetRoute}
                  className="block w-full aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 bg-[#05070D]"
                >
                  <VehicleImage src={car.images.hero || car.image} alt={car.name} objectFit="contain" />
                </Link>

                {/* Safety Features Breakdown Grid */}
                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  <div className="card-level-1 p-2.5 flex items-center gap-2 text-slate-300">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{car.variants[0]?.airbagCount || 6} Airbags Std</span>
                  </div>
                  <div className="card-level-1 p-2.5 flex items-center gap-2 text-slate-300">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>ESC & Hill Hold</span>
                  </div>
                  <div
                    className={`p-2.5 rounded-xl border flex items-center gap-2 ${
                      hasADAS
                        ? 'bg-blue-500/10 border-blue-500/30 text-blue-400'
                        : 'card-level-1 text-slate-500'
                    }`}
                  >
                    <CheckCircle className="w-4 h-4 shrink-0" />
                    <span>ADAS {hasADAS ? 'Available' : 'N/A'}</span>
                  </div>
                  <div className="card-level-1 p-2.5 flex items-center gap-2 text-slate-300">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>ISOFIX Mounts</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs font-mono text-emerald-400 font-bold">
                    ₹{car.startingPriceLakhs}L – ₹{car.maxPriceLakhs}L
                  </span>
                  <Link
                    to={targetRoute}
                    className="btn-driveiq btn-driveiq-secondary !py-2 !px-3.5 !text-xs gap-1.5"
                  >
                    Full Safety & Specs <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
