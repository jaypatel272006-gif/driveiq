import React from 'react';
import { Link } from 'react-router-dom';
import { Vehicle } from '../../types/car';
import { useApp } from '../../context/AppContext';
import { VehicleImage } from './VehicleImage';
import { ScoreRing } from './ScoreRing';
import { Shield, Fuel, Gauge, GitCompare, Bookmark, ArrowRight, Zap } from 'lucide-react';
import { getVehicleCanonicalRoute } from '../../utils/slugify';

interface VehicleCardProps {
  vehicle: Vehicle;
  matchPercentage?: number;
  showMatchScore?: boolean;
  layout?: 'grid' | 'list';
}

export const VehicleCard: React.FC<VehicleCardProps> = ({
  vehicle,
  matchPercentage,
  showMatchScore = false,
  layout = 'grid'
}) => {
  const { toggleShortlist, isShortlisted, toggleCompare, isInCompare } = useApp();

  const isSaved = isShortlisted(vehicle.id);
  const isCompared = isInCompare(vehicle.id);

  const targetRoute =
    vehicle.canonicalRoute ||
    getVehicleCanonicalRoute(vehicle.brand, vehicle.name, vehicle.slug, vehicle.brandSlug);

  const isEV = vehicle.fuelTypes.includes('Electric');
  const leadEfficiency = vehicle.variants[0]?.mileageKmpl;
  const efficiencyText = leadEfficiency
    ? leadEfficiency > 100
      ? `${leadEfficiency} km`
      : `${leadEfficiency} km/l`
    : isEV
    ? '350+ km'
    : '17+ km/l';

  const displayName = vehicle.name.toLowerCase().startsWith(vehicle.brand.toLowerCase())
    ? vehicle.name.slice(vehicle.brand.length).trim() || vehicle.name
    : vehicle.name;

  const isList = layout === 'list';

  return (
    <article
      className={`card-level-2 overflow-hidden flex group h-full ${
        isList ? 'flex-col md:flex-row' : 'flex-col'
      }`}
    >
      {/* Standardized 16:10 Studio Image Stage */}
      <div
        className={`relative overflow-hidden bg-[#080D18] shrink-0 ${
          isList ? 'w-full md:w-72 lg:w-80 aspect-[16/10] md:aspect-auto md:min-h-[220px]' : 'w-full aspect-[16/10]'
        }`}
      >
        <Link to={targetRoute} className="block w-full h-full" aria-label={`View ${vehicle.brand} ${displayName}`}>
          <VehicleImage
            src={vehicle.images.hero || vehicle.image}
            alt={`${vehicle.brand} ${displayName}`}
            objectFit="contain"
            loading="lazy"
            className="group-hover:scale-[1.03]"
          />
        </Link>

        {/* Top Badges & Action Icons (44px touch targets) */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between pointer-events-none z-10 gap-2">
          <div className="flex flex-wrap gap-1.5">
            <span className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#080D18]/85 border border-white/15 text-[#22D3EE] backdrop-blur-md">
              {vehicle.bodyType}
            </span>
            {vehicle.dataStatus && (
              <span
                className={`px-2 py-1 rounded-lg text-[11px] font-semibold backdrop-blur-md uppercase tracking-wide ${
                  vehicle.dataStatus === 'verified'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/35'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/35'
                }`}
              >
                {vehicle.dataStatus}
              </span>
            )}
          </div>

          <div className="flex gap-1.5 pointer-events-auto shrink-0">
            <button
              type="button"
              onClick={() => toggleShortlist(vehicle.id)}
              aria-label={isSaved ? `Remove ${vehicle.name} from Garage` : `Save ${vehicle.name} to Garage`}
              aria-pressed={isSaved}
              className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl backdrop-blur-md transition-colors border cursor-pointer ${
                isSaved
                  ? 'bg-amber-500 border-amber-400 text-slate-950'
                  : 'bg-[#080D18]/85 border-white/20 text-slate-200 hover:border-amber-400/60'
              }`}
              title={isSaved ? 'Saved in Garage' : 'Save to Garage'}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => toggleCompare(vehicle.id)}
              aria-label={isCompared ? `Remove ${vehicle.name} from comparison` : `Add ${vehicle.name} to comparison`}
              aria-pressed={isCompared}
              className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl backdrop-blur-md transition-colors border cursor-pointer ${
                isCompared
                  ? 'bg-[#2563EB] border-blue-400 text-white'
                  : 'bg-[#080D18]/85 border-white/20 text-slate-200 hover:border-[#22D3EE]/60'
              }`}
              title={isCompared ? 'In Compare List' : 'Add to Compare'}
            >
              <GitCompare className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Optional Match Score Badge */}
        {showMatchScore && matchPercentage !== undefined && (
          <div className="absolute bottom-3 right-3 backdrop-blur-md bg-[#080D18]/90 border border-white/20 rounded-xl px-3 py-1.5 flex items-center gap-2 z-10">
            <ScoreRing score={matchPercentage} size={28} strokeWidth={3} />
            <div className="text-left">
              <span className="text-[10px] text-slate-300 block uppercase font-medium">Match</span>
              <span className="text-xs font-bold text-[#22D3EE] tabular-nums">{matchPercentage}%</span>
            </div>
          </div>
        )}
      </div>

      {/* Card Body (16px mobile / 24px desktop padding) */}
      <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          {/* Brand + NCAP Safety */}
          <div className="flex items-center justify-between gap-2">
            <span className="type-meta font-semibold uppercase tracking-wider text-cyan-400">
              {vehicle.brand}
            </span>
            <span
              className="px-2 py-0.5 rounded-lg bg-amber-500/10 border border-amber-500/25 type-meta text-amber-400 font-semibold inline-flex items-center gap-1 shrink-0 tabular-nums"
              title={vehicle.ncapTestAgency}
            >
              <Shield className="w-3.5 h-3.5" />
              {vehicle.ncapRating}★ ({vehicle.safetyScore})
            </span>
          </div>

          {/* Model Name & Price */}
          <div className={isList ? 'flex flex-wrap items-baseline justify-between gap-2' : 'space-y-1'}>
            <h3 className="type-card text-white group-hover:text-cyan-400 transition-colors">
              <Link to={targetRoute}>{displayName}</Link>
            </h3>
            <p className="text-[15px] font-bold text-emerald-400 tabular-nums">
              ₹{vehicle.startingPriceLakhs}L – ₹{vehicle.maxPriceLakhs}L
              <span className="type-meta font-normal text-slate-400 ml-1.5">Ex-showroom</span>
            </p>
          </div>

          {isList && (
            <p className="text-sm text-slate-400 leading-relaxed line-clamp-2">{vehicle.overview}</p>
          )}
        </div>

        {/* Clean Specification Grid (theme-aware level-1 tiles) */}
        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[var(--border-subtle)]">
          <div className="card-level-1 p-2.5 space-y-0.5">
            <span className="text-[11px] text-slate-400 flex items-center gap-1 font-medium">
              <Fuel className="w-3 h-3 text-cyan-400 shrink-0" /> Fuel
            </span>
            <span className="type-meta text-white font-semibold block truncate">
              {vehicle.fuelTypes.join(' / ')}
            </span>
          </div>

          <div className="card-level-1 p-2.5 space-y-0.5">
            <span className="text-[11px] text-slate-400 flex items-center gap-1 font-medium">
              <Zap className="w-3 h-3 text-emerald-400 shrink-0" /> {isEV ? 'Range' : 'Mileage'}
            </span>
            <span className="type-meta text-emerald-400 font-semibold block tabular-nums truncate">
              {efficiencyText}
            </span>
          </div>

          <div className="card-level-1 p-2.5 space-y-0.5">
            <span className="text-[11px] text-slate-400 flex items-center gap-1 font-medium">
              <Gauge className="w-3 h-3 text-blue-400 shrink-0" /> Gearbox
            </span>
            <span className="type-meta text-white font-semibold block truncate">
              {vehicle.transmissions.slice(0, 2).join(', ')}
            </span>
          </div>
        </div>

        {/* Consistent 48px Bottom CTA */}
        <div className="mt-auto pt-1">
          <Link to={targetRoute} className="btn-driveiq btn-driveiq-primary w-full">
            View Details
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
};
