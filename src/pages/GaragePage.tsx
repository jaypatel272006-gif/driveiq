import React from 'react';
import { CARS_DATA } from '../data/cars';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';
import { VehicleCard } from '../components/ui/VehicleCard';
import { VehicleImage } from '../components/ui/VehicleImage';
import {
  Bookmark,
  GitCompare,
  Calendar,
  Sliders,
  CheckCircle2,
  ArrowRight,
  Trash2,
  Compass,
  MapPin
} from 'lucide-react';
import { getVehicleCanonicalRoute } from '../utils/slugify';

export const GaragePage: React.FC = () => {
  const {
    userProfile,
    shortlistIds,
    compareIds,
    toggleCompare,
    testDrives,
    purchaseStage,
    setPurchaseStage
  } = useApp();

  const shortlistedCars = CARS_DATA.filter(c => shortlistIds.includes(c.id));
  const comparedCars = CARS_DATA.filter(c => compareIds.includes(c.id));

  const journeyStages = [
    { id: 'RESEARCH', label: 'Research' },
    { id: 'SHORTLIST', label: 'Shortlist' },
    { id: 'COMPARE', label: 'Compare' },
    { id: 'TEST_DRIVE', label: 'Test Drive' },
    { id: 'FINANCE', label: 'Finance' },
    { id: 'PURCHASE', label: 'Purchase' }
  ];

  const activeStageIndex = Math.max(
    0,
    journeyStages.findIndex(s => s.id === purchaseStage)
  );

  return (
    <div className="driveiq-page">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 type-meta font-semibold uppercase tracking-wider">
            <Bookmark className="w-3.5 h-3.5" /> Personal Buying Workspace
          </div>
          <h1 className="type-hero text-white">
            My <span className="text-cyan-400">Garage</span>
          </h1>
          <p className="type-body text-slate-400">
            Track your shortlisted cars, comparison queue, scheduled test drives, and buying journey stage.
          </p>
        </div>

        <Link to="/find-my-car" className="btn-driveiq btn-driveiq-primary w-full md:w-auto shrink-0">
          <Sliders className="w-4 h-4" /> Re-Run Finder Wizard
        </Link>
      </div>

      {/* 6-STAGE PURCHASE JOURNEY TRACKER */}
      <div className="card-level-3 p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="type-meta font-semibold uppercase tracking-wider text-slate-400">
            Purchase Journey Tracker
          </h2>
          <span className="type-meta text-cyan-400 font-semibold tabular-nums">
            Stage {activeStageIndex + 1} of {journeyStages.length}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {journeyStages.map((stg, idx) => {
            const isActive = purchaseStage === stg.id;
            const isCompleted = idx < activeStageIndex;

            return (
              <button
                type="button"
                key={stg.id}
                onClick={() => setPurchaseStage(stg.id)}
                className={`p-3 rounded-2xl border text-center font-bold text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  isActive
                    ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-lg shadow-cyan-500/20'
                    : isCompleted
                    ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-400'
                    : 'card-level-1 text-slate-400 hover:text-white'
                }`}
              >
                {isCompleted && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                <span>
                  {idx + 1}. {stg.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ACTIVE USER PROFILE SUMMARY CARD */}
      <div className="card-level-2 p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
        <div className="card-level-1 p-3.5 space-y-1">
          <span className="text-slate-400 block uppercase font-bold text-[10px]">Budget Target</span>
          <span className="text-lg font-black text-cyan-400">₹{userProfile.budgetLakhs} Lakhs</span>
        </div>
        <div className="card-level-1 p-3.5 space-y-1">
          <span className="text-slate-400 block uppercase font-bold text-[10px]">Powertrain & Fuel</span>
          <span className="text-base font-extrabold text-white">
            {userProfile.fuelPreference} / {userProfile.transmissionPreference}
          </span>
        </div>
        <div className="card-level-1 p-3.5 space-y-1">
          <span className="text-slate-400 block uppercase font-bold text-[10px]">Usage Pattern</span>
          <span className="text-base font-extrabold text-emerald-400">
            {userProfile.monthlyKm.toLocaleString('en-IN')} km/mo ({userProfile.cityPercentage}% City)
          </span>
        </div>
        <div className="card-level-1 p-3.5 space-y-1">
          <span className="text-slate-400 block uppercase font-bold text-[10px]">Family & Boot</span>
          <span className="text-base font-extrabold text-amber-400">
            {userProfile.familySize} Members • {userProfile.bootRequirement}
          </span>
        </div>
      </div>

      {/* COMPARE QUEUE SECTION */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-black text-white flex items-center gap-2">
            <GitCompare className="w-5 h-5 text-cyan-400" /> Compare Queue ({comparedCars.length})
          </h2>
          {comparedCars.length > 0 && (
            <Link to="/compare" className="btn-driveiq btn-driveiq-secondary !py-2 !px-4 !text-xs gap-1.5">
              Open Side-by-Side Compare <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>

        {comparedCars.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {comparedCars.map(car => {
              const route =
                car.canonicalRoute ||
                getVehicleCanonicalRoute(car.brand, car.name, car.slug, car.brandSlug);
              return (
                <div key={car.id} className="card-level-2 p-3.5 flex items-center gap-3.5">
                  <Link
                    to={route}
                    className="w-24 aspect-[16/10] rounded-xl overflow-hidden bg-[#05070D] border border-white/10 shrink-0"
                  >
                    <VehicleImage src={car.images.hero || car.image} alt={car.name} objectFit="contain" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-mono font-bold uppercase text-cyan-400 block">
                      {car.brand}
                    </span>
                    <Link to={route} className="text-sm font-extrabold text-white truncate block hover:text-cyan-400">
                      {car.name}
                    </Link>
                    <span className="text-[11px] font-mono text-emerald-400">
                      ₹{car.startingPriceLakhs}L – ₹{car.maxPriceLakhs}L
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleCompare(car.id)}
                    aria-label={`Remove ${car.name} from compare queue`}
                    className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer shrink-0"
                    title="Remove from compare"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="card-level-1 py-8 px-4 text-center space-y-3">
            <p className="text-xs text-slate-400">No vehicles queued for comparison yet.</p>
            <Link to="/compare" className="btn-driveiq btn-driveiq-secondary !py-2 !px-4 !text-xs gap-1.5">
              <GitCompare className="w-3.5 h-3.5 text-cyan-400" /> Go to Compare
            </Link>
          </div>
        )}
      </div>

      {/* SHORTLISTED CARS SECTION */}
      <div className="space-y-4">
        <h2 className="text-2xl font-black text-white flex items-center gap-2">
          <Bookmark className="w-5 h-5 text-amber-400" /> Shortlisted Vehicles ({shortlistedCars.length})
        </h2>

        {shortlistedCars.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {shortlistedCars.map(car => (
              <VehicleCard key={car.id} vehicle={car} />
            ))}
          </div>
        ) : (
          <div className="card-level-1 py-10 px-4 text-center space-y-3">
            <p className="text-xs text-slate-400">
              Your shortlist is empty. Explore the catalogue and click the bookmark icon on any vehicle.
            </p>
            <Link to="/cars" className="btn-driveiq btn-driveiq-primary !py-2 !px-4 !text-xs gap-1.5">
              <Compass className="w-3.5 h-3.5" /> Explore Cars
            </Link>
          </div>
        )}
      </div>

      {/* BOOKED TEST DRIVES */}
      <div className="space-y-4">
        <h2 className="text-2xl font-black text-white flex items-center gap-2">
          <Calendar className="w-5 h-5 text-emerald-400" /> Booked Test Drives ({testDrives.length})
        </h2>

        {testDrives.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {testDrives.map(td => (
              <div key={td.id} className="card-level-2 p-5 space-y-2.5 text-xs font-mono">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-extrabold text-white text-sm font-sans">{td.carName}</span>
                  <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[10px] uppercase font-bold">
                    {td.status}
                  </span>
                </div>
                <p className="text-slate-400">{td.variantName}</p>
                <div className="flex flex-wrap items-center justify-between gap-2 text-slate-300 pt-2 border-t border-white/10">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    {td.preferredDate} ({td.preferredTime})
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    {td.city}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card-level-1 py-8 px-4 text-center space-y-1">
            <p className="text-xs text-slate-400">
              No test drives requested yet. Schedule one directly from any vehicle detail page.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
