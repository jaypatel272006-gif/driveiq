import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { vehicleDb } from '../data/db/vehicleDatabase';
import { FEATURES_DB } from '../data/db/features';
import { VARIANT_FEATURES_DB } from '../data/db/variantFeatures';
import { useApp } from '../context/AppContext';
import {
  ChevronRight,
  Shield,
  Gauge,
  Bookmark,
  CheckCircle,
  XCircle,
  Zap,
  DollarSign,
  Calculator,
  GitCompare,
  ArrowLeft
} from 'lucide-react';

export const VariantDetailPage: React.FC = () => {
  const { brandSlug, modelSlug, variantSlug } = useParams<{ brandSlug: string; modelSlug: string; variantSlug: string }>();
  const { openTestDriveModal, toggleShortlist, isShortlisted, toggleCompare, isInCompare } = useApp();

  const data = vehicleDb.getVariantBySlug(brandSlug || '', modelSlug || '', variantSlug || '');

  if (!data) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-4 space-y-4">
        <h2 className="text-2xl font-bold text-white">Trim Variant Not Found</h2>
        <p className="text-xs text-slate-400">No variant matching "{brandSlug}/{modelSlug}/{variantSlug}" was found.</p>
        <Link to="/cars" className="px-4 py-2 rounded-xl text-xs font-bold text-slate-950 bg-cyan-400">
          Back to Cars Catalogue
        </Link>
      </div>
    );
  }

  const { model, variant } = data;
  const brand = vehicleDb.getBrandById(model.brandId)!;
  const complete = vehicleDb.getCompleteVehicleDataByModelId(model.id)!;
  const { safety, ownership, resale, variants } = complete;

  const isEV = variant.fuelType === 'Electric' || model.availableFuelTypes.includes('Electric');
  const isSaved = isShortlisted(model.id);
  const isCompared = isInCompare(model.id);

  // Resolve explicit feature assignments if available, otherwise derive from safety/model tier
  const explicitAssignments = VARIANT_FEATURES_DB.filter(vf => vf.variantId === variant.id);
  const featureRows = explicitAssignments.length > 0
    ? explicitAssignments.map(vf => {
        const feat = FEATURES_DB.find(f => f.id === vf.featureId);
        return {
          name: feat?.name || vf.featureId,
          category: feat?.category || 'Feature',
          available: vf.status === 'standard' || vf.status === 'optional'
        };
      })
    : [
        { name: `${safety.airbagCount} Airbags`, category: 'Safety', available: true },
        { name: 'ABS with EBD & ESC', category: 'Safety', available: safety.esc },
        { name: 'ISOFIX Child Seat Mounts', category: 'Safety', available: safety.isofixChildSeatMounts },
        { name: '360° Surround Camera', category: 'Parking', available: safety.camera360 },
        { name: 'Level-2 ADAS Suite', category: 'Safety', available: safety.hasADAS },
        { name: 'Automatic Climate Control', category: 'Comfort', available: model.startingPriceLakhs >= 7 },
        { name: 'Touchscreen Infotainment (CarPlay / Android Auto)', category: 'Technology', available: true },
        { name: 'Hill Hold & Traction Control', category: 'Safety', available: safety.hillHold }
      ];

  return (
    <div className="driveiq-page">
      
      {/* Breadcrumb Hierarchy */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
        <Link to="/" className="hover:text-cyan-400">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <Link to="/cars" className="hover:text-cyan-400">Cars</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <Link to={`/cars/${brand.slug}/${model.slug}`} className="hover:text-cyan-400">{brand.name} {model.name}</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <span className="text-cyan-400 font-bold">{variant.name}</span>
      </div>

      {/* Variant Banner Header */}
      <div className="glass-panel p-4 sm:p-6 rounded-2xl border border-[var(--border-subtle)] space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-mono">{brand.name} • {model.bodyType}</span>
            <h1 className="text-3xl font-black text-white">{variant.name}</h1>
            <p className="text-xs text-slate-400 font-mono mt-1">
              {variant.specifications.powerBhp} PS • {variant.specifications.torqueNm} Nm • {variant.transmission} ({variant.fuelType})
            </p>
          </div>

          <div className="md:text-right font-mono">
            <span className="text-xs text-slate-400 block uppercase">EX-SHOWROOM PRICE</span>
            <span className="text-3xl font-black text-emerald-400">₹{variant.price.exShowroomPriceLakhs} Lakhs</span>
            <span className="text-[11px] text-slate-400 block font-sans">Est. On-Road: ₹{variant.price.estimatedOnRoadPriceLakhs}L</span>
          </div>
        </div>

        {/* On-Road Price Breakdown */}
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-[var(--border-subtle)] grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-xs">
          <div>
            <span className="text-slate-500 block text-[10px]">EX-SHOWROOM</span>
            <span className="text-sm font-bold text-emerald-400">₹{variant.price.exShowroomPriceLakhs} Lakhs</span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px]">EST. REGISTRATION / RTO</span>
            <span className="text-sm font-bold text-cyan-400">₹{variant.price.registrationEstRs.toLocaleString()}</span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px]">EST. INSURANCE (1 YR)</span>
            <span className="text-sm font-bold text-amber-400">₹{variant.price.insuranceEstRs.toLocaleString()}</span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px]">EST. ON-ROAD TOTAL</span>
            <span className="text-sm font-bold text-white">₹{variant.price.estimatedOnRoadPriceLakhs} Lakhs</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap gap-3 pt-4 border-t border-[var(--border-subtle)]">
          <button
            onClick={() => openTestDriveModal(model.id, `${brand.name} ${model.name}`, variant.name)}
            className="px-6 py-2.5 rounded-xl text-xs font-extrabold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-all shadow-md shadow-cyan-500/20"
          >
            Request Test Drive for this Trim →
          </button>
          <button
            onClick={() => toggleShortlist(model.id)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-all ${
              isSaved ? 'bg-amber-500/20 border-amber-500/40 text-amber-300' : 'bg-slate-950 border-[var(--border-subtle)] text-slate-300 hover:text-white'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5 fill-current" />
            {isSaved ? 'Saved in Garage' : 'Save Model'}
          </button>
          <button
            onClick={() => toggleCompare(model.id)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-all ${
              isCompared ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300' : 'bg-slate-950 border-[var(--border-subtle)] text-slate-300 hover:text-white'
            }`}
          >
            <GitCompare className="w-3.5 h-3.5" />
            {isCompared ? 'In Compare' : 'Compare'}
          </button>
          <Link
            to={`/finance?carId=${model.id}`}
            className="px-5 py-2.5 rounded-xl text-xs font-bold text-amber-300 bg-amber-950/60 border border-amber-500/40 hover:bg-amber-900/60 flex items-center gap-1.5"
          >
            <DollarSign className="w-3.5 h-3.5" /> Calculate EMI
          </Link>
          <Link
            to={`/ownership?carId=${model.id}`}
            className="px-5 py-2.5 rounded-xl text-xs font-bold text-emerald-300 bg-emerald-950/60 border border-emerald-500/40 hover:bg-emerald-900/60 flex items-center gap-1.5"
          >
            <Calculator className="w-3.5 h-3.5" /> 5-Yr Ownership
          </Link>
        </div>
      </div>

      {/* Technical Specifications & Feature Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Powertrain & Dimensions */}
        <div className="lg:col-span-6 glass-card p-6 rounded-2xl border border-[var(--border-subtle)] space-y-6">
          <div className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 font-mono flex items-center gap-2">
              <Gauge className="w-4 h-4 text-cyan-400" /> Powertrain & Performance
            </h2>
            <div className="space-y-2 text-xs font-mono">
              <div className="spec-row"><span className="text-slate-400">Fuel Type</span><span className="text-white font-bold">{variant.fuelType}</span></div>
              <div className="spec-row"><span className="text-slate-400">Transmission</span><span className="text-indigo-400 font-bold">{variant.transmission}</span></div>
              <div className="spec-row"><span className="text-slate-400">Max Power / Torque</span><span className="text-white font-bold">{variant.specifications.powerBhp} PS / {variant.specifications.torqueNm} Nm</span></div>
              {!isEV ? (
                <>
                  <div className="spec-row"><span className="text-slate-400">Displacement</span><span className="text-white">{variant.specifications.engineDisplacementCc || 1497} cc</span></div>
                  <div className="spec-row"><span className="text-slate-400">Claimed Mileage</span><span className="text-cyan-400 font-bold">{variant.specifications.claimedMileageKmpl || 17.5} km/l</span></div>
                </>
              ) : (
                <>
                  <div className="spec-row"><span className="text-slate-400">Battery Capacity</span><span className="text-cyan-400 font-bold">{variant.specifications.batteryCapacityKwh || 45} kWh</span></div>
                  <div className="spec-row"><span className="text-slate-400">Claimed / Real Range</span><span className="text-emerald-400 font-bold">{variant.specifications.claimedRangeKm || 420} km / {variant.specifications.realWorldRangeKm || 330} km</span></div>
                </>
              )}
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 font-mono">
              Dimensions & Ownership
            </h2>
            <div className="space-y-2 text-xs font-mono">
              <div className="spec-row"><span className="text-slate-400">Ground Clearance</span><span className="text-white">{variant.specifications.groundClearanceMm || 190} mm</span></div>
              <div className="spec-row"><span className="text-slate-400">Boot Space</span><span className="text-cyan-400 font-bold">{variant.specifications.bootSpaceLiters || 400} Liters</span></div>
              <div className="spec-row"><span className="text-slate-400">Annual Maintenance Est.</span><span className="text-emerald-400 font-bold">~₹{ownership.annualMaintenanceEstRs.toLocaleString()}/yr</span></div>
              <div className="spec-row"><span className="text-slate-400">5-Year Resale Retention</span><span className="text-cyan-400 font-bold">{resale.resaleAfter5YearsPercent}%</span></div>
              <div className="spec-row"><span className="text-slate-400">Factory Warranty</span><span className="text-white">{ownership.warrantyYears} Years / {ownership.warrantyKm.toLocaleString()} km</span></div>
            </div>
          </div>
        </div>

        {/* Features & Safety */}
        <div className="lg:col-span-6 glass-card p-6 rounded-2xl border border-[var(--border-subtle)] space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 font-mono flex items-center gap-2">
              <Shield className="w-4 h-4 text-blue-400" /> Safety & Equipment List
            </h2>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold font-mono bg-blue-500/15 text-blue-300 border border-blue-500/30">
              {safety.officialNcapRating ? `${safety.officialNcapRating}-Star NCAP` : 'Standard Safety'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            {featureRows.map((feat, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-xl border flex items-center gap-2 ${
                  feat.available
                    ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-300'
                    : 'bg-slate-950/60 border-[var(--border-subtle)] text-slate-500'
                }`}
              >
                {feat.available ? (
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : (
                  <XCircle className="w-4 h-4 text-slate-600 shrink-0" />
                )}
                <span className="truncate">{feat.name}</span>
              </div>
            ))}
          </div>

          {/* Sibling Variants Switcher */}
          {variants.length > 1 && (
            <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-cyan-400" /> Other Trims of {model.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {variants.map(v => (
                  <Link
                    key={v.id}
                    to={`/cars/${brand.slug}/${model.slug}/${v.slug}`}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                      v.id === variant.id
                        ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                        : 'bg-slate-950 text-slate-300 border-[var(--border-subtle)] hover:border-cyan-500/40'
                    }`}
                  >
                    {v.name} (₹{v.price.exShowroomPriceLakhs}L)
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="pt-2">
            <Link
              to={`/cars/${brand.slug}/${model.slug}`}
              className="text-xs font-bold text-cyan-400 hover:underline inline-flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to {brand.name} {model.name} Overview
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
};
