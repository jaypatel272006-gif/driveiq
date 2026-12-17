import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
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
      ? `${leadEfficiency} km Range`
      : `${leadEfficiency} km/l`
    : isEV
    ? '350+ km Range'
    : '17+ km/l';

  const displayName = vehicle.name.toLowerCase().startsWith(vehicle.brand.toLowerCase())
    ? vehicle.name.slice(vehicle.brand.length).trim() || vehicle.name
    : vehicle.name;

  const isList = layout === 'list';

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={`card-level-2 rounded-2xl overflow-hidden flex group h-full border border-white/10 hover:border-cyan-500/45 ${
        isList ? 'flex-col md:flex-row' : 'flex-col'
      }`}
    >
      {/* Standardized 16:10 Dark Studio Image Stage */}
      <div
        className={`relative overflow-hidden bg-[#05070D] shrink-0 ${
          isList ? 'w-full md:w-72 lg:w-80 aspect-[16/10] md:aspect-auto md:min-h-[210px]' : 'w-full aspect-[16/10]'
        }`}
      >
        <Link to={targetRoute} className="block w-full h-full" aria-label={`View ${vehicle.brand} ${displayName}`}>
          <VehicleImage
            src={vehicle.images.hero || vehicle.image}
            alt={`${vehicle.brand} ${displayName}`}
            objectFit="contain"
            loading="lazy"
            className="group-hover:scale-[1.04]"
          />
        </Link>

        {/* Top Badges & Action Icons */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between pointer-events-none z-10 gap-2">
          <div className="flex flex-wrap gap-1.5">
            <span className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-[#05070D]/90 border border-white/10 text-cyan-400 backdrop-blur-md">
              {vehicle.bodyType}
            </span>
            {vehicle.dataStatus && (
              <span
                className={`px-2 py-1 rounded-md text-[9px] font-extrabold backdrop-blur-md uppercase tracking-wider ${
                  vehicle.dataStatus === 'verified'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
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
              className={`p-2 rounded-xl backdrop-blur-md transition-all border ${
                isSaved
                  ? 'bg-amber-500 border-amber-400 text-slate-950 shadow-md shadow-amber-500/25'
                  : 'bg-[#05070D]/85 border-white/15 text-slate-300 hover:text-white hover:border-amber-400/50'
              }`}
              title={isSaved ? 'Saved in Garage' : 'Save to Garage'}
            >
              <Bookmark className="w-3.5 h-3.5 fill-current" />
            </button>
            <button
              type="button"
              onClick={() => toggleCompare(vehicle.id)}
              aria-label={isCompared ? `Remove ${vehicle.name} from comparison` : `Add ${vehicle.name} to comparison`}
              aria-pressed={isCompared}
              className={`p-2 rounded-xl backdrop-blur-md transition-all border ${
                isCompared
                  ? 'bg-cyan-500 border-cyan-400 text-slate-950 shadow-md shadow-cyan-500/25'
                  : 'bg-[#05070D]/85 border-white/15 text-slate-300 hover:text-white hover:border-cyan-400/50'
              }`}
              title={isCompared ? 'In Compare List' : 'Add to Compare'}
            >
              <GitCompare className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Optional Match Score Badge */}
        {showMatchScore && matchPercentage !== undefined && (
          <div className="absolute bottom-3 right-3 backdrop-blur-md bg-[#05070D]/90 border border-cyan-500/40 rounded-xl px-3 py-1.5 flex items-center gap-2 z-10">
            <ScoreRing score={matchPercentage} size={28} strokeWidth={3} />
            <div className="text-left font-tech-mono">
              <span className="text-[9px] text-slate-400 block uppercase">MATCH</span>
              <span className="text-xs font-bold text-cyan-400">{matchPercentage}%</span>
            </div>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          {/* Brand + NCAP Safety */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-cyan-400 font-mono">
              {vehicle.brand}
            </span>
            <span
              className="px-2 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/25 text-[10px] text-amber-300 font-bold font-tech-mono inline-flex items-center gap-1 shrink-0"
              title={vehicle.ncapTestAgency}
            >
              <Shield className="w-3 h-3 text-amber-400" />
              {vehicle.ncapRating}★ NCAP ({vehicle.safetyScore})
            </span>
          </div>

          {/* Model Name & Price */}
          <div className={isList ? 'flex flex-wrap items-baseline justify-between gap-2' : 'space-y-1'}>
            <h3 className="text-xl font-extrabold text-white group-hover:text-cyan-400 transition-colors leading-tight">
              <Link to={targetRoute}>{displayName}</Link>
            </h3>
            <p className="text-base font-extrabold text-emerald-400 font-tech-mono">
              ₹{vehicle.startingPriceLakhs}L – ₹{vehicle.maxPriceLakhs}L
              <span className="text-[10px] font-normal text-slate-400 font-sans ml-1.5">Ex-Showroom</span>
            </p>
          </div>

          {isList && (
            <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">{vehicle.overview}</p>
          )}
        </div>

        {/* Clean Non-Truncated Specification Grid */}
        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10 text-[11px] font-mono">
          <div className="p-2 rounded-xl bg-[#080C14] border border-white/5 space-y-0.5">
            <span className="text-[9px] text-slate-500 uppercase flex items-center gap-1 font-sans font-bold">
              <Fuel className="w-3 h-3 text-cyan-400" /> Fuel
            </span>
            <span className="text-slate-200 font-semibold block leading-snug">
              {vehicle.fuelTypes.join(' / ')}
            </span>
          </div>

          <div className="p-2 rounded-xl bg-[#080C14] border border-white/5 space-y-0.5">
            <span className="text-[9px] text-slate-500 uppercase flex items-center gap-1 font-sans font-bold">
              <Zap className="w-3 h-3 text-emerald-400" /> {isEV ? 'Range' : 'Mileage'}
            </span>
            <span className="text-emerald-300 font-semibold block leading-snug">
              {efficiencyText}
            </span>
          </div>

          <div className="p-2 rounded-xl bg-[#080C14] border border-white/5 space-y-0.5">
            <span className="text-[9px] text-slate-500 uppercase flex items-center gap-1 font-sans font-bold">
              <Gauge className="w-3 h-3 text-indigo-400" /> Gearbox
            </span>
            <span className="text-slate-200 font-semibold block leading-snug">
              {vehicle.transmissions.slice(0, 2).join(', ')}
            </span>
          </div>
        </div>

        {/* Consistent Bottom CTA */}
        <div className="mt-auto pt-1">
          <Link
            to={targetRoute}
            className="btn-driveiq btn-driveiq-primary w-full flex items-center justify-center gap-1.5"
          >
            View Details
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};
