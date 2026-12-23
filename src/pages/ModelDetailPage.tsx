import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { vehicleDb } from '../data/db/vehicleDatabase';
import { useApp } from '../context/AppContext';
import {
  ChevronRight,
  Gauge,
  Sliders,
  Calculator,
  GitCompare,
  Bookmark,
  Shield,
  DollarSign
} from 'lucide-react';

import { VehicleGallery } from '../components/ui/VehicleGallery';
import { OnRoadPriceEstimator } from '../components/ui/OnRoadPriceEstimator';
import { getVehicleImageSet } from '../data/vehicles';

export const ModelDetailPage: React.FC = () => {
  const { brandSlug, modelSlug } = useParams<{ brandSlug: string; modelSlug: string }>();
  const { toggleShortlist, isShortlisted, toggleCompare, isInCompare, openTestDriveModal } = useApp();

  const modelData = vehicleDb.getModelBySlug(brandSlug || '', modelSlug || '');
  const complete = modelData ? vehicleDb.getCompleteVehicleDataByModelId(modelData.id) : undefined;
  const variants = useMemo(() => complete?.variants ?? [], [complete]);

  const [selectedVariantId, setSelectedVariantId] = useState<string>(variants[0]?.id || '');

  useEffect(() => {
    if (variants[0]?.id && !variants.some(v => v.id === selectedVariantId)) {
      setSelectedVariantId(variants[0].id);
    }
  }, [modelData?.id, variants, selectedVariantId]);

  if (!modelData || !complete) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-4 space-y-4">
        <h2 className="text-2xl font-bold text-white">Vehicle Model Not Found</h2>
        <p className="text-xs text-slate-400">No model matching "{brandSlug}/{modelSlug}" was found in database.</p>
        <Link to="/cars" className="px-4 py-2 rounded-xl text-xs font-bold text-slate-950 bg-cyan-400">
          Back to Cars Catalogue
        </Link>
      </div>
    );
  }

  const { brand, model, safety, scores, ownership, resale } = complete;
  const activeVariant = variants.find(v => v.id === selectedVariantId) || variants[0];

  const isSaved = isShortlisted(model.id);
  const isCompared = isInCompare(model.id);
  const isEV = model.availableFuelTypes.includes('Electric');

  const resolvedSet = getVehicleImageSet(model.id, model.heroImage);
  const galleryImageSet = {
    hero: resolvedSet.hero,
    front: model.gallery[0] || resolvedSet.front || resolvedSet.hero,
    side: model.gallery[1] || resolvedSet.side || resolvedSet.hero,
    interior: model.gallery[2] || resolvedSet.interior || resolvedSet.hero
  };

  return (
    <div className="driveiq-page">
      
      {/* Breadcrumb Hierarchy */}
      <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
        <Link to="/" className="hover:text-cyan-400">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <Link to="/cars" className="hover:text-cyan-400">Cars</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <span className="text-slate-300 font-bold uppercase">{brand.name}</span>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <span className="text-cyan-400 font-bold">{model.name}</span>
      </div>

      {/* Hero Model Card */}
      <div className="glass-panel p-4 sm:p-6 rounded-2xl border border-[var(--border-subtle)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        <div className="lg:col-span-7">
          <VehicleGallery images={galleryImageSet} vehicleName={model.name} />
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-mono">{brand.name}</span>
            <h1 className="text-3xl sm:text-4xl font-black text-white">{brand.name} {model.name}</h1>
            <p className="text-lg font-bold text-emerald-400 font-mono mt-1">
              ₹{model.startingPriceLakhs} Lakh – ₹{model.endingPriceLakhs} Lakh
              <span className="text-[11px] font-normal text-slate-400 block font-sans">Ex-Showroom Base to Top Trim Range</span>
            </p>
          </div>

          {/* DriveIQ Calculated Scores Overview */}
          <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-950/80 border border-[var(--border-subtle)] text-center font-mono">
            <div>
              <span className="text-[10px] text-slate-400 block uppercase">SAFETY SCORE</span>
              <span className="text-lg font-black text-blue-400">{scores.safetyScore}/100</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block uppercase">COMFORT</span>
              <span className="text-lg font-black text-cyan-400">{scores.comfortScore}/100</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block uppercase">5-YR RESALE</span>
              <span className="text-lg font-black text-emerald-400">{resale.resaleAfter5YearsPercent}%</span>
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">{model.description}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={() => openTestDriveModal(model.id, `${brand.name} ${model.name}`, activeVariant?.name)}
              className="btn-driveiq btn-driveiq-primary w-full"
            >
              Request Test Drive →
            </button>
            <button
              type="button"
              aria-pressed={isSaved}
              onClick={() => toggleShortlist(model.id)}
              className={`btn-driveiq w-full border ${
                isSaved
                  ? 'bg-amber-500 border-amber-400 text-slate-950 hover:bg-amber-400'
                  : 'btn-driveiq-secondary'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              {isSaved ? 'Saved in Garage' : 'Save to Garage'}
            </button>
          </div>

          {/* Secondary Utility Links */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-3 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              aria-pressed={isCompared}
              onClick={() => toggleCompare(model.id)}
              className={`btn-driveiq btn-driveiq-sm border ${
                isCompared
                  ? 'bg-[#2563EB] border-blue-400 text-white hover:bg-[#1D4ED8]'
                  : 'btn-driveiq-secondary'
              }`}
            >
              <GitCompare className="w-4 h-4" /> {isCompared ? 'In Compare List' : 'Add to Compare'}
            </button>
            <div className="flex flex-wrap items-center gap-2">
              <Link to={`/variants?carId=${model.id}`} className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm !px-3 !text-xs">
                <Sliders className="w-3.5 h-3.5 text-emerald-400" /> Variants
              </Link>
              <Link to={`/finance?carId=${model.id}`} className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm !px-3 !text-xs">
                <DollarSign className="w-3.5 h-3.5 text-amber-400" /> EMI
              </Link>
              <Link to={`/ownership?carId=${model.id}`} className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm !px-3 !text-xs">
                <Calculator className="w-3.5 h-3.5 text-cyan-400" /> TCO
              </Link>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/60 border border-[var(--border-subtle)] flex items-center justify-between text-[11px] font-mono">
            <span className="text-slate-400 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-blue-400" /> {safety.airbagCount} Airbags • {safety.ncapTestingAgency || 'Standard Safety'}
            </span>
            <span className="text-emerald-400 font-bold">{safety.hasADAS ? 'ADAS L2' : 'ESC + ABS'}</span>
          </div>

        </div>

      </div>

      {/* VARIANT TRIM SELECTOR & DETAILED POWERTRAIN SPECS */}
      <div className="glass-panel p-4 sm:p-6 rounded-2xl border border-[var(--border-subtle)] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
          <div>
            <h2 className="text-xl font-bold text-white">Model Trims & Variants ({variants.length})</h2>
            <p className="text-xs text-slate-400">Select a specific trim variant to inspect exact engine/battery specs and pricing.</p>
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {variants.map(v => (
              <button
                key={v.id}
                type="button"
                aria-pressed={selectedVariantId === v.id}
                onClick={() => setSelectedVariantId(v.id)}
                className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer border ${
                  selectedVariantId === v.id
                    ? 'bg-[#2563EB] border-blue-400 text-white shadow-sm'
                    : 'card-level-1 text-slate-300 hover:border-cyan-400/50 hover:text-white'
                }`}
              >
                {v.name} (₹{v.price.exShowroomPriceLakhs}L)
              </button>
            ))}
          </div>
        </div>

        {/* Selected Variant Spec Sheet */}
        {activeVariant && (
          <div className="space-y-6">
            
            {/* Price Structure Breakdown */}
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-[var(--border-subtle)] grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-xs">
              <div>
                <span className="text-slate-500 block text-[10px]">EX-SHOWROOM PRICE:</span>
                <span className="text-sm font-bold text-emerald-400">₹{activeVariant.price.exShowroomPriceLakhs} Lakhs</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">ESTIMATED ON-ROAD:</span>
                <span className="text-sm font-bold text-white">₹{activeVariant.price.estimatedOnRoadPriceLakhs} Lakhs</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">ESTIMATED INSURANCE:</span>
                <span className="text-sm font-bold text-amber-400">~₹{activeVariant.price.insuranceEstRs.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">RTO / REGISTRATION:</span>
                <span className="text-sm font-bold text-cyan-400">~₹{activeVariant.price.registrationEstRs.toLocaleString()}</span>
              </div>
            </div>

            {/* Powertrain Specifications */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 font-mono flex items-center gap-1.5">
                  <Gauge className="w-4 h-4 text-cyan-400" />
                  Powertrain & Performance
                </h3>
                <div className="space-y-2 text-xs font-mono">
                  <div className="flex justify-between py-2 border-b border-[var(--border-subtle)]/60">
                    <span className="text-slate-400">Fuel Type:</span>
                    <span className="text-white font-bold">{activeVariant.fuelType}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[var(--border-subtle)]/60">
                    <span className="text-slate-400">Transmission:</span>
                    <span className="text-indigo-400 font-bold">{activeVariant.transmission}</span>
                  </div>

                  {!isEV ? (
                    <>
                      <div className="flex justify-between py-2 border-b border-[var(--border-subtle)]/60">
                        <span className="text-slate-400">Engine Displacement:</span>
                        <span className="text-white">{activeVariant.specifications.engineDisplacementCc} cc ({activeVariant.specifications.cylinderCount} Cylinders)</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-[var(--border-subtle)]/60">
                        <span className="text-slate-400">Max Power / Torque:</span>
                        <span className="text-white">{activeVariant.specifications.powerBhp} PS / {activeVariant.specifications.torqueNm} Nm</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-[var(--border-subtle)]/60">
                        <span className="text-slate-400">Claimed Mileage:</span>
                        <span className="text-cyan-400 font-bold">{activeVariant.specifications.claimedMileageKmpl} km/l</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex justify-between py-2 border-b border-[var(--border-subtle)]/60">
                        <span className="text-slate-400">Battery Pack Capacity:</span>
                        <span className="text-cyan-400 font-bold">{activeVariant.specifications.batteryCapacityKwh} kWh</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-[var(--border-subtle)]/60">
                        <span className="text-slate-400">Claimed / Real-World Range:</span>
                        <span className="text-emerald-400 font-bold">{activeVariant.specifications.claimedRangeKm} km / {activeVariant.specifications.realWorldRangeKm} km</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-[var(--border-subtle)]/60">
                        <span className="text-slate-400">Home Charging Time:</span>
                        <span className="text-white">{activeVariant.specifications.chargingTimeHours} Hours</span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Dimensions & Practicality */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 font-mono">
                  Dimensions & Practicality
                </h3>
                <div className="space-y-2 text-xs font-mono">
                  <div className="flex justify-between py-2 border-b border-[var(--border-subtle)]/60">
                    <span className="text-slate-400">Dimensions (L x W x H):</span>
                    <span className="text-white">{activeVariant.specifications.lengthMm} x {activeVariant.specifications.widthMm} x {activeVariant.specifications.heightMm} mm</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[var(--border-subtle)]/60">
                    <span className="text-slate-400">Ground Clearance:</span>
                    <span className="text-white">{activeVariant.specifications.groundClearanceMm} mm</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[var(--border-subtle)]/60">
                    <span className="text-slate-400">Boot Capacity:</span>
                    <span className="text-cyan-400 font-bold">{activeVariant.specifications.bootSpaceLiters} Liters</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[var(--border-subtle)]/60">
                    <span className="text-slate-400">Seating Capacity:</span>
                    <span className="text-white">{model.seatingCapacity} Passengers</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[var(--border-subtle)]/60">
                    <span className="text-slate-400">Company Warranty:</span>
                    <span className="text-emerald-400 font-bold">{ownership.warrantyYears} Years / {ownership.warrantyKm.toLocaleString()} km</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Direct Variant Link Button */}
            <div className="pt-4 border-t border-[var(--border-subtle)] flex justify-end">
              <Link
                to={`/cars/${brand.slug}/${model.slug}/${activeVariant.slug}`}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-all flex items-center gap-1.5 shadow-md shadow-cyan-500/20"
              >
                Inspect Specific Variant Page ({activeVariant.name}) →
              </Link>
            </div>

          </div>
        )}

      </div>

      {activeVariant && (
        <OnRoadPriceEstimator
          carId={model.id}
          carName={`${brand.name} ${model.name} — ${activeVariant.name}`}
          exShowroomLakhs={activeVariant.price.exShowroomPriceLakhs}
          fuelType={activeVariant.fuelType}
        />
      )}

    </div>
  );
};
