import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { vehicleDb } from '../data/db/vehicleDatabase';
import { convertModelToUIVehicle, getAllUIVehicles } from '../services/dataAdapter';
import { useRegistryVersion } from '../hooks/useRegistryVersion';
import { useApp } from '../context/AppContext';
import { VehicleGallery, ALL_GALLERY_ANGLES, IMAGE_ANGLE_META } from '../components/ui/VehicleGallery';
import { OnRoadPriceEstimator } from '../components/ui/OnRoadPriceEstimator';
import { VehicleCard } from '../components/ui/VehicleCard';
import { BrandLogo } from '../components/ui/BrandLogo';
import { getVehicleImageSet } from '../data/vehicles';
import {
  ChevronRight,
  Gauge,
  Sliders,
  Calculator,
  GitCompare,
  Bookmark,
  Shield,
  DollarSign,
  CheckCircle2,
  ExternalLink,
  Calendar,
  Check,
  X,
  Image as ImageIcon,
  Layers,
  Info,
  Sparkles
} from 'lucide-react';

type DetailTab = 'overview' | 'images' | 'specifications' | 'variants' | 'features' | 'ownership';

const DETAIL_TABS: { key: DetailTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: 'overview', label: 'Overview', icon: Info },
  { key: 'images', label: 'Images', icon: ImageIcon },
  { key: 'specifications', label: 'Specifications', icon: Gauge },
  { key: 'variants', label: 'Variants', icon: Layers },
  { key: 'features', label: 'Features', icon: Sparkles },
  { key: 'ownership', label: 'Ownership', icon: Calculator }
];

export const ModelDetailPage: React.FC = () => {
  const { brandSlug, modelSlug } = useParams<{ brandSlug: string; modelSlug: string }>();
  const registryVersion = useRegistryVersion();
  const { toggleShortlist, isShortlisted, toggleCompare, isInCompare, openTestDriveModal } = useApp();

  const resolved = useMemo(() => {
    void registryVersion;
    const modelData = vehicleDb.getModelBySlug(brandSlug || '', modelSlug || '');
    if (!modelData) return null;
    const complete = vehicleDb.getCompleteVehicleDataByModelId(modelData.id);
    if (!complete) return null;
    const uiVehicle = convertModelToUIVehicle(modelData.id);
    const imageRecords = vehicleDb.getVehicleImageRecords(modelData.id);
    return { complete, uiVehicle, imageRecords };
  }, [brandSlug, modelSlug, registryVersion]);

  const variants = useMemo(() => resolved?.complete.variants ?? [], [resolved]);
  const [selectedVariantId, setSelectedVariantId] = useState<string>(variants[0]?.id || '');
  const [activeTab, setActiveTab] = useState<DetailTab>('overview');

  useEffect(() => {
    if (variants[0]?.id && !variants.some(v => v.id === selectedVariantId)) {
      setSelectedVariantId(variants[0].id);
    }
  }, [resolved?.complete.model.id, variants, selectedVariantId]);

  const similarVehicles = useMemo(() => {
    void registryVersion;
    if (!resolved) return [];
    const current = resolved.complete.model;
    return getAllUIVehicles()
      .filter(v => v.id !== current.id && v.marketStatus === 'current')
      .map(v => {
        const priceDiff = Math.abs(v.startingPriceLakhs - current.startingPriceLakhs);
        const sameBody = v.bodyType === current.bodyType ? 25 : 0;
        const sameFuel = v.fuelTypes.some(f => current.availableFuelTypes.includes(f)) ? 10 : 0;
        return { v, score: sameBody + sameFuel - priceDiff };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(x => x.v);
  }, [resolved, registryVersion]);

  if (!resolved) {
    return (
      <div className="driveiq-page min-h-[60vh] items-center justify-center text-center">
        <h2 className="type-section text-white">Vehicle Model Not Found</h2>
        <p className="type-body text-slate-400">
          No model matching "{brandSlug}/{modelSlug}" was found in database.
        </p>
        <Link to="/cars" className="btn-driveiq btn-driveiq-primary btn-driveiq-sm">
          Back to Cars Catalogue
        </Link>
      </div>
    );
  }

  const { complete, uiVehicle, imageRecords } = resolved;
  const { brand, model, safety, scores, ownership, resale } = complete;
  const activeVariant = variants.find(v => v.id === selectedVariantId) || variants[0];
  const activeUIVariant = uiVehicle?.variants.find(v => v.id === activeVariant?.id) || uiVehicle?.variants[0];

  const isSaved = isShortlisted(model.id);
  const isCompared = isInCompare(model.id);
  const isEV = activeVariant ? activeVariant.fuelType === 'Electric' : model.availableFuelTypes.includes('Electric');
  const resolvedSet = getVehicleImageSet(model.id, model.heroImage);

  return (
    <div className="driveiq-page">
      {/* Breadcrumb Hierarchy */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
        <Link to="/" className="hover:text-cyan-400">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
        <Link to="/manufacturers" className="hover:text-cyan-400">Manufacturers</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
        <Link to={`/manufacturers/${brand.slug}`} className="hover:text-cyan-400 font-semibold uppercase">
          {brand.name}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
        <span className="text-cyan-400 font-semibold">{model.name}</span>
      </nav>

      {/* Hero Model Card */}
      <div className="card-level-3 p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-7">
          <VehicleGallery images={resolvedSet} records={imageRecords} vehicleName={`${brand.name} ${model.name}`} />
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Link to={`/manufacturers/${brand.slug}`} className="inline-flex items-center gap-2 hover:opacity-90">
                <BrandLogo brand={brand} size="sm" />
                <span className="type-meta font-semibold uppercase tracking-wider text-cyan-400">
                  {brand.name}
                </span>
              </Link>
              <span
                className={`px-2 py-0.5 rounded-md border text-[11px] font-semibold ${
                  model.verificationStatus === 'officially_verified'
                    ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-400'
                    : 'bg-amber-500/15 border-amber-500/35 text-amber-400'
                }`}
              >
                <CheckCircle2 className="w-3 h-3 inline mr-1" />
                {model.verificationStatus === 'officially_verified'
                  ? 'Officially Verified'
                  : model.verificationStatus === 'awaiting_verification'
                  ? 'Awaiting Verification'
                  : 'Third-Party Reported'}
              </span>
            </div>

            <h1 className="type-hero text-white">
              {brand.name} {model.name}
            </h1>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
              {model.generation && <span>{model.generation}</span>}
              {model.modelYear && <span>· MY {model.modelYear}</span>}
              {model.launchDate && <span>· Launched {model.launchDate}</span>}
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3 h-3" /> Last Updated: {model.lastUpdated || '2026-12-24'}
              </span>
            </div>

            <p className="text-xl font-extrabold text-emerald-400 tabular-nums pt-1">
              ₹{model.startingPriceLakhs} Lakh – ₹{model.endingPriceLakhs} Lakh
              <span className="text-[12px] font-normal text-slate-400 block">
                Ex-showroom price range ({variants.length} variant{variants.length === 1 ? '' : 's'})
              </span>
            </p>
          </div>

          {/* Scores Overview */}
          <div className="grid grid-cols-3 gap-2.5 card-level-1 p-3.5 text-center tabular-nums">
            <div>
              <span className="text-[11px] text-slate-400 block uppercase">Safety</span>
              <span className="text-lg font-extrabold text-blue-400">{scores.safetyScore}/100</span>
            </div>
            <div>
              <span className="text-[11px] text-slate-400 block uppercase">Comfort</span>
              <span className="text-lg font-extrabold text-cyan-400">{scores.comfortScore}/100</span>
            </div>
            <div>
              <span className="text-[11px] text-slate-400 block uppercase">5-Yr Resale</span>
              <span className="text-lg font-extrabold text-emerald-400">{resale.resaleAfter5YearsPercent}%</span>
            </div>
          </div>

          <p className="type-body text-slate-300 text-sm">{model.description}</p>

          {/* Primary Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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

          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)]">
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
              <GitCompare className="w-4 h-4" /> {isCompared ? 'In Compare List' : 'Compare Vehicle'}
            </button>

            <div className="flex flex-wrap items-center gap-2">
              {model.officialWebsiteUrl && (
                <a
                  href={model.officialWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm !px-3 !text-xs"
                >
                  Official Site <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              <Link to={`/finance?carId=${model.id}`} className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm !px-3 !text-xs">
                <DollarSign className="w-3.5 h-3.5 text-amber-400" /> EMI
              </Link>
              <Link to={`/ownership?carId=${model.id}`} className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm !px-3 !text-xs">
                <Calculator className="w-3.5 h-3.5 text-cyan-400" /> TCO
              </Link>
            </div>
          </div>

          <div className="card-level-1 p-3 flex items-center justify-between text-xs gap-2">
            <span className="text-slate-300 flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-blue-400 shrink-0" />
              {safety.airbagCount} Airbags · {safety.ncapTestingAgency || 'Pending Assessment'}
            </span>
            <span className="text-emerald-400 font-bold shrink-0">
              {safety.hasADAS ? 'ADAS L2' : safety.esc ? 'ESC + ABS' : 'ABS'}
            </span>
          </div>
        </div>
      </div>

      {/* Section Navigation Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1" role="tablist" aria-label="Vehicle detail sections">
        {DETAIL_TABS.map(tab => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.key)}
              className={`min-h-[44px] px-4 rounded-xl border text-sm font-semibold flex items-center gap-2 whitespace-nowrap cursor-pointer shrink-0 ${
                active
                  ? 'bg-[#2563EB] border-blue-400 text-white'
                  : 'card-level-1 text-slate-300 hover:border-cyan-400/50 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Variant Selector (shared across Specs / Features / Overview) */}
      {(activeTab === 'overview' || activeTab === 'specifications' || activeTab === 'features') && variants.length > 0 && (
        <div className="card-level-2 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="type-meta font-semibold uppercase tracking-wider text-slate-400">
              Active Variant Trim ({variants.length})
            </span>
            {activeVariant && (
              <Link
                to={`/cars/${brand.slug}/${model.slug}/${activeVariant.slug}`}
                className="type-meta text-cyan-400 font-semibold hover:underline"
              >
                Open dedicated trim page →
              </Link>
            )}
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {variants.map(v => (
              <button
                key={v.id}
                type="button"
                aria-pressed={selectedVariantId === v.id}
                onClick={() => setSelectedVariantId(v.id)}
                className={`min-h-[42px] px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap cursor-pointer border ${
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
      )}

      {/* TAB: OVERVIEW */}
      {activeTab === 'overview' && activeVariant && (
        <div className="space-y-6">
          <div className="card-level-2 p-5 sm:p-6 grid grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
            <div className="card-level-1 p-3.5">
              <span className="text-[11px] text-slate-400 uppercase block">Ex-Showroom</span>
              <span className="text-base font-extrabold text-emerald-400">₹{activeVariant.price.exShowroomPriceLakhs}L</span>
            </div>
            <div className="card-level-1 p-3.5">
              <span className="text-[11px] text-slate-400 uppercase block">Power / Torque</span>
              <span className="text-base font-extrabold text-white">
                {activeVariant.specifications.powerBhp} PS / {activeVariant.specifications.torqueNm} Nm
              </span>
            </div>
            <div className="card-level-1 p-3.5">
              <span className="text-[11px] text-slate-400 uppercase block">
                {isEV ? 'Claimed Range' : 'ARAI Mileage'}
              </span>
              <span className="text-base font-extrabold text-cyan-400">
                {isEV
                  ? `${activeVariant.specifications.claimedRangeKm ?? 'N/A'} km`
                  : `${activeVariant.specifications.claimedMileageKmpl ?? 'N/A'} km/l`}
              </span>
            </div>
            <div className="card-level-1 p-3.5">
              <span className="text-[11px] text-slate-400 uppercase block">Company Warranty</span>
              <span className="text-base font-extrabold text-amber-400">
                {ownership.warrantyYears} Yrs / {ownership.warrantyKm.toLocaleString('en-IN')} km
              </span>
            </div>
          </div>

          {uiVehicle && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="card-level-2 p-5 space-y-2.5">
                <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Check className="w-4 h-4" /> Key Strengths
                </h3>
                <ul className="space-y-1.5 text-sm text-slate-300">
                  {uiVehicle.pros.map((p, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card-level-2 p-5 space-y-2.5">
                <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                  <X className="w-4 h-4" /> Things to Consider
                </h3>
                <ul className="space-y-1.5 text-sm text-slate-300">
                  {uiVehicle.cons.map((c, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-amber-400 font-bold">•</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <OnRoadPriceEstimator
            carId={model.id}
            carName={`${brand.name} ${model.name} — ${activeVariant.name}`}
            exShowroomLakhs={activeVariant.price.exShowroomPriceLakhs}
            fuelType={activeVariant.fuelType}
          />
        </div>
      )}

      {/* TAB: IMAGES (10-Angle Checklist & Status) */}
      {activeTab === 'images' && (
        <div className="card-level-2 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="type-card text-white">10-Angle Verified Photo Coverage</h2>
              <p className="type-meta text-slate-400">
                Missing angles remain explicitly marked as unavailable rather than showing unrelated photos.
              </p>
            </div>
            <Link to={`/admin/vehicle-images?carId=${model.id}`} className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm">
              Manage Images in Studio →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {ALL_GALLERY_ANGLES.map(angle => {
              const rec = imageRecords.find(r => r.imageType === angle);
              return (
                <div key={angle} className="card-level-1 overflow-hidden flex flex-col">
                  <div className="aspect-[16/10] bg-[#080D18] flex items-center justify-center">
                    {rec ? (
                      <img
                        src={rec.imageUrl}
                        alt={IMAGE_ANGLE_META[angle].label}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <span className="text-[11px] text-slate-400 px-2 text-center">Image unavailable</span>
                    )}
                  </div>
                  <div className="p-2 text-center">
                    <span className="text-[11px] font-semibold text-white block">{IMAGE_ANGLE_META[angle].label}</span>
                    <span className={`text-[10px] ${rec ? 'text-emerald-400' : 'text-amber-400'}`}>
                      {rec
                        ? rec.verificationStatus === 'officially_verified'
                          ? 'Verified'
                          : 'Added'
                        : 'Pending'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB: SPECIFICATIONS */}
      {activeTab === 'specifications' && activeVariant && (
        <div className="card-level-2 p-5 sm:p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Gauge className="w-4 h-4 text-cyan-400" /> Powertrain & Performance
              </h3>
              <div className="space-y-2 text-xs tabular-nums">
                <div className="spec-row"><span className="text-slate-400">Fuel Type</span><span className="text-white font-semibold">{activeVariant.fuelType}</span></div>
                <div className="spec-row"><span className="text-slate-400">Transmission</span><span className="text-cyan-400 font-semibold">{activeVariant.transmission}</span></div>
                <div className="spec-row"><span className="text-slate-400">Max Power / Torque</span><span className="text-white font-semibold">{activeVariant.specifications.powerBhp} PS / {activeVariant.specifications.torqueNm} Nm</span></div>
                {!isEV ? (
                  <>
                    <div className="spec-row"><span className="text-slate-400">Engine Displacement</span><span className="text-white">{activeVariant.specifications.engineDisplacementCc ?? 'N/A'} cc ({activeVariant.specifications.cylinderCount ?? '-'} cyl)</span></div>
                    <div className="spec-row"><span className="text-slate-400">Claimed Mileage (ARAI)</span><span className="text-emerald-400 font-bold">{activeVariant.specifications.claimedMileageKmpl ?? 'N/A'} km/l</span></div>
                    <div className="spec-row"><span className="text-slate-400">Fuel Tank</span><span className="text-white">{activeVariant.specifications.fuelTankCapacityLiters ?? 'N/A'} Liters</span></div>
                  </>
                ) : (
                  <>
                    <div className="spec-row"><span className="text-slate-400">Battery Capacity</span><span className="text-cyan-400 font-bold">{activeVariant.specifications.batteryCapacityKwh ?? 'N/A'} kWh</span></div>
                    <div className="spec-row"><span className="text-slate-400">Claimed / Real-World Range</span><span className="text-emerald-400 font-bold">{activeVariant.specifications.claimedRangeKm ?? 'N/A'} km / {activeVariant.specifications.realWorldRangeKm ?? 'N/A'} km</span></div>
                    <div className="spec-row"><span className="text-slate-400">AC Home Charging</span><span className="text-white">{activeVariant.specifications.chargingTimeHours ?? 'N/A'} Hours</span></div>
                  </>
                )}
                <div className="spec-row"><span className="text-slate-400">0–100 km/h</span><span className="text-white">{activeVariant.specifications.acceleration0To100Sec ?? 'N/A'} s</span></div>
                <div className="spec-row"><span className="text-slate-400">Top Speed</span><span className="text-white">{activeVariant.specifications.topSpeedKmph ?? 'N/A'} km/h</span></div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                Dimensions & Safety
              </h3>
              <div className="space-y-2 text-xs tabular-nums">
                <div className="spec-row"><span className="text-slate-400">Dimensions (L × W × H)</span><span className="text-white">{activeVariant.specifications.lengthMm ?? '-'} × {activeVariant.specifications.widthMm ?? '-'} × {activeVariant.specifications.heightMm ?? '-'} mm</span></div>
                <div className="spec-row"><span className="text-slate-400">Wheelbase</span><span className="text-white">{activeVariant.specifications.wheelbaseMm ?? 'N/A'} mm</span></div>
                <div className="spec-row"><span className="text-slate-400">Ground Clearance</span><span className="text-white">{activeVariant.specifications.groundClearanceMm ?? 'N/A'} mm</span></div>
                <div className="spec-row"><span className="text-slate-400">Kerb Weight</span><span className="text-white">{activeVariant.specifications.kerbWeightKg ?? 'N/A'} kg</span></div>
                <div className="spec-row"><span className="text-slate-400">Boot Space</span><span className="text-cyan-400 font-bold">{activeVariant.specifications.bootSpaceLiters ?? 'N/A'} Liters</span></div>
                <div className="spec-row"><span className="text-slate-400">Seating Capacity</span><span className="text-white">{model.seatingCapacity} Passengers</span></div>
                <div className="spec-row"><span className="text-slate-400">NCAP Rating</span><span className="text-amber-400 font-bold">{safety.officialNcapRating ? `${safety.officialNcapRating}-Star (${safety.ncapTestingAgency})` : safety.ncapTestingAgency}</span></div>
                <div className="spec-row"><span className="text-slate-400">Company Warranty</span><span className="text-emerald-400 font-bold">{ownership.warrantyYears} Years / {ownership.warrantyKm.toLocaleString('en-IN')} km</span></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB: VARIANTS */}
      {activeTab === 'variants' && (
        <div className="card-level-2 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#0D1422] border-b border-[var(--border-subtle)] text-slate-400">
                  <th className="p-3.5">Variant Name</th>
                  <th className="p-3.5">Fuel / Gearbox</th>
                  <th className="p-3.5">Power / Torque</th>
                  <th className="p-3.5">Mileage / Range</th>
                  <th className="p-3.5">Ex-Showroom</th>
                  <th className="p-3.5">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)] tabular-nums">
                {variants.map(v => {
                  const vEV = v.fuelType === 'Electric';
                  return (
                    <tr key={v.id} className="hover:bg-slate-500/[0.05]">
                      <td className="p-3.5 font-semibold text-white">{v.name}</td>
                      <td className="p-3.5 text-slate-300">{v.fuelType} · {v.transmission}</td>
                      <td className="p-3.5 text-white">{v.specifications.powerBhp} PS / {v.specifications.torqueNm} Nm</td>
                      <td className="p-3.5 text-cyan-400 font-semibold">
                        {vEV
                          ? `${v.specifications.claimedRangeKm ?? 'N/A'} km`
                          : `${v.specifications.claimedMileageKmpl ?? 'N/A'} km/l`}
                      </td>
                      <td className="p-3.5 text-emerald-400 font-bold">₹{v.price.exShowroomPriceLakhs}L</td>
                      <td className="p-3.5">
                        <Link
                          to={`/cars/${brand.slug}/${model.slug}/${v.slug}`}
                          className="text-cyan-400 font-semibold hover:underline"
                        >
                          Inspect →
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB: FEATURES */}
      {activeTab === 'features' && activeUIVariant && (
        <div className="card-level-2 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="type-card text-white">Features — {activeUIVariant.name}</h2>
            <Link to={`/variants?carId=${model.id}`} className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm">
              <Sliders className="w-4 h-4 text-emerald-400" /> Match Exact Variant
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs font-semibold">
            {[
              ['Sunroof', activeUIVariant.hasSunroof],
              ['Level-2 ADAS', activeUIVariant.hasADAS],
              ['Ventilated Front Seats', activeUIVariant.hasVentilatedSeats],
              ['360° Surround Camera', activeUIVariant.has360Camera],
              ['Wireless Phone Charger', activeUIVariant.hasWirelessCharger],
              ['Automatic Climate Control', activeUIVariant.hasAutoAC],
              ['6+ Airbags', activeUIVariant.airbagCount >= 6],
              ['ABS + EBD', safety.abs],
              ['ESC Stability Control', safety.esc],
              ['ISOFIX Child Seat Mounts', safety.isofixChildSeatMounts],
              ['TPMS Tyre Pressure Monitor', safety.tpms],
              ['Hill-Hold Assist', safety.hillHold]
            ].map(([label, enabled]) => (
              <div
                key={label as string}
                className={`p-3 rounded-xl border flex items-center gap-2 ${
                  enabled
                    ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-400'
                    : 'card-level-1 text-slate-400'
                }`}
              >
                {enabled ? <Check className="w-4 h-4 shrink-0" /> : <X className="w-4 h-4 shrink-0" />}
                <span>{label as string}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: OWNERSHIP */}
      {activeTab === 'ownership' && activeVariant && (
        <div className="space-y-6">
          <div className="card-level-2 p-5 sm:p-6 grid grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
            <div className="card-level-1 p-4">
              <span className="text-[11px] text-slate-400 block uppercase">Annual Maintenance</span>
              <span className="text-lg font-extrabold text-emerald-400">~₹{ownership.annualMaintenanceEstRs.toLocaleString('en-IN')}/yr</span>
            </div>
            <div className="card-level-1 p-4">
              <span className="text-[11px] text-slate-400 block uppercase">Annual Insurance Est.</span>
              <span className="text-lg font-extrabold text-amber-400">~₹{ownership.annualInsuranceEstRs.toLocaleString('en-IN')}/yr</span>
            </div>
            <div className="card-level-1 p-4">
              <span className="text-[11px] text-slate-400 block uppercase">Service Interval</span>
              <span className="text-lg font-extrabold text-white">{ownership.serviceIntervalMonths} mo / {ownership.serviceIntervalKm.toLocaleString('en-IN')} km</span>
            </div>
            <div className="card-level-1 p-4">
              <span className="text-[11px] text-slate-400 block uppercase">Company Warranty</span>
              <span className="text-lg font-extrabold text-cyan-400">{ownership.warrantyYears} Yrs / {ownership.warrantyKm.toLocaleString('en-IN')} km</span>
            </div>
          </div>

          <OnRoadPriceEstimator
            carId={model.id}
            carName={`${brand.name} ${model.name} — ${activeVariant.name}`}
            exShowroomLakhs={activeVariant.price.exShowroomPriceLakhs}
            fuelType={activeVariant.fuelType}
          />
        </div>
      )}

      {/* Similar Vehicles */}
      {similarVehicles.length > 0 && (
        <section className="space-y-4">
          <h2 className="type-section text-white">Similar Vehicles to Consider</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {similarVehicles.map(sv => (
              <VehicleCard key={sv.id} vehicle={sv} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
