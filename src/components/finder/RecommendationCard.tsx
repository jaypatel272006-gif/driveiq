import React from 'react';
import { useNavigate } from 'react-router-dom';
import { RecommendationResult } from '../../types/car';
import { useApp } from '../../context/AppContext';
import { calculateOwnershipCost } from '../../services/calculators';
import { ScoreRing } from '../ui/ScoreRing';
import { VehicleImage } from '../ui/VehicleImage';
import { Check, X, Shield, Fuel, Gauge, Sliders, ArrowRight, Bookmark, GitCompare, Calculator } from 'lucide-react';

interface RecommendationCardProps {
  result: RecommendationResult;
  rank: number;
  onWhyThisCarClick: () => void;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({
  result,
  rank,
  onWhyThisCarClick
}) => {
  const navigate = useNavigate();
  const { toggleShortlist, isShortlisted, toggleCompare, isInCompare, userProfile } = useApp();
  const { vehicle, matchPercentage, matchRingColor, whyRecommend, thingsToConsider } = result;

  const isSaved = isShortlisted(vehicle.id);
  const isCompared = isInCompare(vehicle.id);
  const targetRoute = vehicle.canonicalRoute || `/cars/${vehicle.id}`;

  const displayName = vehicle.name.toLowerCase().startsWith(vehicle.brand.toLowerCase())
    ? vehicle.name.slice(vehicle.brand.length).trim() || vehicle.name
    : vehicle.name;

  // Compute real 5-year & monthly ownership cost from dataset specs + user's monthly km
  const purchasePriceRs = Math.round(((vehicle.startingPriceLakhs + vehicle.maxPriceLakhs) / 2) * 100000);
  const annualKm = Math.max(3000, userProfile.monthlyKm * 12);
  const tco = calculateOwnershipCost(vehicle, purchasePriceRs, annualKm, 5);

  return (
    <article className="card-level-2 p-4 sm:p-6 flex flex-col lg:flex-row gap-5 lg:gap-6 relative group">
      {/* Image & Match Gauge */}
      <div className="lg:w-72 shrink-0 flex flex-col justify-between gap-4 card-level-1 p-3.5 relative">
        <span
          className={`absolute top-5 left-5 z-10 px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wide ${
            rank === 1
              ? 'bg-emerald-500 text-slate-950'
              : rank === 2
              ? 'bg-[#22D3EE] text-slate-950'
              : 'bg-[#080D18]/90 text-slate-200 border border-white/15'
          }`}
        >
          {rank === 1 ? 'Best Match' : `#${rank} Match`}
        </span>

        <div className="w-full aspect-[16/10] rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[#080D18]">
          <VehicleImage
            src={vehicle.images.hero || vehicle.image}
            alt={vehicle.name}
            loading="lazy"
            className="group-hover:scale-[1.03] transition-transform duration-200"
          />
        </div>

        <div className="flex items-center justify-between w-full px-1 pt-2 border-t border-[var(--border-subtle)]">
          <div>
            <span className="type-meta text-slate-400 uppercase font-medium block">Match Score</span>
            <span className="text-2xl font-extrabold text-white tabular-nums">{matchPercentage}%</span>
          </div>
          <ScoreRing score={matchPercentage} size={56} strokeWidth={5} color={matchRingColor} />
        </div>
      </div>

      {/* Main Details & Recommendations */}
      <div className="flex-1 flex flex-col justify-between gap-4 min-w-0">
        <div>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <span className="type-meta font-semibold text-cyan-400 uppercase tracking-wider">
                {vehicle.brand} · {vehicle.bodyType}
              </span>
              <h3 className="type-card text-white mt-0.5">{displayName}</h3>
              <p className="text-sm text-emerald-400 font-semibold tabular-nums mt-0.5">
                ₹{vehicle.startingPriceLakhs}L – ₹{vehicle.maxPriceLakhs}L ex-showroom
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-pressed={isSaved}
                onClick={() => toggleShortlist(vehicle.id)}
                aria-label={isSaved ? `Remove ${vehicle.name} from shortlist` : `Save ${vehicle.name} to Garage`}
                className={`min-w-[44px] min-h-[44px] rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                  isSaved
                    ? 'bg-amber-500 border-amber-400 text-slate-950'
                    : 'card-level-1 text-slate-300 hover:border-amber-400/50'
                }`}
                title={isSaved ? 'Saved in Garage' : 'Save to Garage'}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              </button>
              <button
                type="button"
                aria-pressed={isCompared}
                onClick={() => toggleCompare(vehicle.id)}
                aria-label={isCompared ? `Remove ${vehicle.name} from compare` : `Add ${vehicle.name} to compare`}
                className={`min-w-[44px] min-h-[44px] rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                  isCompared
                    ? 'bg-[#2563EB] border-blue-400 text-white'
                    : 'card-level-1 text-slate-300 hover:border-cyan-400/50'
                }`}
                title={isCompared ? 'In Compare' : 'Add to Compare'}
              >
                <GitCompare className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Specs Pill Ticker */}
          <div className="flex flex-wrap items-center gap-2 mt-3 type-meta">
            <span className="card-level-1 px-2.5 py-1 text-slate-200 inline-flex items-center gap-1.5">
              <Fuel className="w-3.5 h-3.5 text-cyan-400" />
              {vehicle.fuelTypes.join(' / ')}
            </span>
            <span className="card-level-1 px-2.5 py-1 text-slate-200 inline-flex items-center gap-1.5">
              <Gauge className="w-3.5 h-3.5 text-emerald-400" />
              {vehicle.transmissions.slice(0, 2).join(', ')}
            </span>
            <span className="card-level-1 px-2.5 py-1 text-slate-200 inline-flex items-center gap-1.5 tabular-nums">
              <Shield className="w-3.5 h-3.5 text-amber-400" />
              {vehicle.ncapRating}-Star Safety
            </span>
            <span className="card-level-1 px-2.5 py-1 text-slate-200 tabular-nums">
              {vehicle.bootSpaceLiters}L Boot
            </span>
          </div>
        </div>

        {/* Estimated Ownership Cost Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 tabular-nums">
          <div className="card-level-1 p-3">
            <span className="text-[11px] text-slate-400 uppercase font-medium block">Est. 5-Yr Net TCO</span>
            <span className="text-sm font-bold text-emerald-400">₹{(tco.netOwnershipCostRs / 100000).toFixed(2)} Lakhs</span>
          </div>
          <div className="card-level-1 p-3">
            <span className="text-[11px] text-slate-400 uppercase font-medium block">Monthly Ownership</span>
            <span className="text-sm font-bold text-cyan-400">₹{tco.monthlyCostRs.toLocaleString('en-IN')}/mo</span>
          </div>
          <div className="card-level-1 p-3">
            <span className="text-[11px] text-slate-400 uppercase font-medium block">Running Cost / km</span>
            <span className="text-sm font-bold text-amber-400">₹{tco.costPerKmRs}/km</span>
          </div>
        </div>

        {/* Why We Recommend & Considerations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 card-level-1 p-4 text-[13px]">
          <div>
            <h4 className="font-semibold text-emerald-400 mb-2 flex items-center gap-1.5">
              <Check className="w-4 h-4 shrink-0" /> Key Strengths
            </h4>
            <ul className="space-y-1.5 text-slate-300">
              {whyRecommend.map((rec, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">•</span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-amber-400 mb-2 flex items-center gap-1.5">
              <X className="w-4 h-4 shrink-0" /> Things to Consider
            </h4>
            <ul className="space-y-1.5 text-slate-400">
              {thingsToConsider.map((con, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Standardized Action Buttons */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={() => navigate(targetRoute)}
            className="btn-driveiq btn-driveiq-primary btn-driveiq-sm"
          >
            View Details <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onWhyThisCarClick}
            className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm"
          >
            Why This Car?
          </button>

          <button
            type="button"
            onClick={() => navigate(`/variants?carId=${vehicle.id}`)}
            className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm"
          >
            <Sliders className="w-3.5 h-3.5 text-emerald-400" /> Find Variant
          </button>

          <button
            type="button"
            onClick={() => navigate(`/ownership?carId=${vehicle.id}`)}
            className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm"
          >
            <Calculator className="w-3.5 h-3.5 text-amber-400" /> Full TCO
          </button>
        </div>
      </div>
    </article>
  );
};
