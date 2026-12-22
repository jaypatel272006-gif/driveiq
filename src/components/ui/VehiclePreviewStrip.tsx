import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, ArrowRight } from 'lucide-react';
import { Vehicle } from '../../types/car';
import { VehicleImage } from './VehicleImage';
import { getVehicleCanonicalRoute } from '../../utils/slugify';

interface VehiclePreviewStripProps {
  vehicle: Vehicle;
  subtitle?: string;
}

export const VehiclePreviewStrip: React.FC<VehiclePreviewStripProps> = ({ vehicle, subtitle }) => {
  const targetRoute =
    vehicle.canonicalRoute ||
    getVehicleCanonicalRoute(vehicle.brand, vehicle.name, vehicle.slug, vehicle.brandSlug);

  const displayName = vehicle.name.toLowerCase().startsWith(vehicle.brand.toLowerCase())
    ? vehicle.name.slice(vehicle.brand.length).trim() || vehicle.name
    : vehicle.name;

  return (
    <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#080D18]">
        <VehicleImage
          src={vehicle.images.hero || vehicle.image}
          alt={`${vehicle.brand} ${displayName}`}
          objectFit="contain"
          loading="lazy"
        />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#080D18]/85 border border-white/15 text-[11px] font-semibold text-[#22D3EE] backdrop-blur-md">
          {vehicle.bodyType}
        </span>
        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-[#080D18]/85 border border-amber-500/35 text-[11px] font-semibold text-amber-300 backdrop-blur-md inline-flex items-center gap-1 tabular-nums">
          <Shield className="w-3.5 h-3.5 text-amber-400" />
          {vehicle.ncapRating}★
        </span>
      </div>
      <div className="p-4 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)]">
        <div className="min-w-0">
          <span className="type-meta font-semibold uppercase tracking-wider text-cyan-400 block">
            {vehicle.brand}
          </span>
          <div className="text-[16px] font-bold text-white truncate">{displayName}</div>
          <div className="type-meta text-emerald-400 font-semibold tabular-nums">
            {subtitle || `₹${vehicle.startingPriceLakhs}L – ₹${vehicle.maxPriceLakhs}L`}
          </div>
        </div>
        <Link
          to={targetRoute}
          className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm shrink-0"
        >
          Specs <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
};
