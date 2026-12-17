import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CARS_DATA } from '../data/cars';
import { rankVehicles } from '../services/recommendationEngine';
import { UserProfile, FuelType, TransmissionType, BootRequirement, BodyType, DesiredFeatureTag, Vehicle } from '../types/car';
import { RecommendationCard } from '../components/finder/RecommendationCard';
import { WhyThisCarModal } from '../components/finder/WhyThisCarModal';
import { SkeletonCard } from '../components/ui/SkeletonCard';
import {
  Sliders,
  DollarSign,
  Fuel,
  Gauge,
  Navigation,
  Users,
  Award,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  RefreshCw,
  Check
} from 'lucide-react';
import { motion } from 'framer-motion';

const BODY_CATEGORY_OPTIONS: Array<BodyType | "Doesn't matter"> = [
  "Doesn't matter",
  'SUV',
  'Compact SUV',
  'Sedan',
  'Hatchback',
  'MPV'
];

const IMPORTANT_FEATURES: DesiredFeatureTag[] = [
  'Sunroof',
  'ADAS',
  '360 Camera',
  'Ventilated Seats',
  '6+ Airbags'
];

export const FinderPage: React.FC = () => {
  const { userProfile, updateProfile } = useApp();

  const [step, setStep] = useState<number>(1);
  const [profile, setProfileState] = useState<UserProfile>(userProfile);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [showResults, setShowResults] = useState<boolean>(false);
  const [selectedWhyCar, setSelectedWhyCar] = useState<Vehicle | null>(null);

  const toggleDesiredFeature = (feat: DesiredFeatureTag) => {
    const current = profile.desiredFeatures || [];
    const updated = current.includes(feat) ? current.filter(f => f !== feat) : [...current, feat];
    setProfileState({ ...profile, desiredFeatures: updated });
  };

  const toggleBodyCategory = (cat: BodyType | "Doesn't matter") => {
    if (cat === "Doesn't matter") {
      setProfileState({ ...profile, bodyPreference: "Doesn't matter", bodyPreferences: [] });
      return;
    }
    const current = profile.bodyPreferences || [];
    const updated = current.includes(cat) ? current.filter(c => c !== cat) : [...current, cat];
    setProfileState({
      ...profile,
      bodyPreferences: updated,
      bodyPreference: updated.length === 0 ? "Doesn't matter" : updated[0]
    });
  };

  const toggleFuelPreference = (fuel: FuelType) => {
    if (fuel === "Doesn't matter") {
      setProfileState({ ...profile, fuelPreference: "Doesn't matter", fuelPreferences: [] });
      return;
    }
    const current = profile.fuelPreferences || (profile.fuelPreference !== "Doesn't matter" ? [profile.fuelPreference] : []);
    const updated = current.includes(fuel) ? current.filter(f => f !== fuel) : [...current, fuel];
    setProfileState({
      ...profile,
      fuelPreferences: updated,
      fuelPreference: updated.length === 0 ? "Doesn't matter" : updated[0]
    });
  };

  const toggleTransmissionPreference = (tx: TransmissionType) => {
    if (tx === "Doesn't matter") {
      setProfileState({ ...profile, transmissionPreference: "Doesn't matter", transmissionPreferences: [] });
      return;
    }
    const current =
      profile.transmissionPreferences ||
      (profile.transmissionPreference !== "Doesn't matter" ? [profile.transmissionPreference] : []);
    const updated = current.includes(tx) ? current.filter(t => t !== tx) : [...current, tx];
    setProfileState({
      ...profile,
      transmissionPreferences: updated,
      transmissionPreference: updated.length === 0 ? "Doesn't matter" : updated[0]
    });
  };

  const movePriorityUp = (index: number) => {
    if (index === 0) return;
    const updated = [...profile.priorities];
    const temp = updated[index - 1];
    updated[index - 1] = updated[index];
    updated[index] = temp;
    setProfileState({ ...profile, priorities: updated });
  };

  const movePriorityDown = (index: number) => {
    if (index === profile.priorities.length - 1) return;
    const updated = [...profile.priorities];
    const temp = updated[index + 1];
    updated[index + 1] = updated[index];
    updated[index] = temp;
    setProfileState({ ...profile, priorities: updated });
  };

  const handleUsageChange = (field: 'cityPercentage' | 'highwayPercentage', value: number) => {
    if (field === 'cityPercentage') {
      const city = value;
      const highway = 100 - city;
      setProfileState({ ...profile, cityPercentage: city, highwayPercentage: highway, hillsPercentage: 0 });
    } else {
      const highway = value;
      const city = 100 - highway;
      setProfileState({ ...profile, cityPercentage: city, highwayPercentage: highway, hillsPercentage: 0 });
    }
  };

  const handleRunAnalysis = () => {
    setIsAnalyzing(true);
    updateProfile(profile);

    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResults(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 650);
  };

  const rankedResults = rankVehicles(CARS_DATA, profile);
  const topMatches = rankedResults.slice(0, 5);

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-tech-mono uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          DriveIQ Multi-Factor Matching Engine
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Find Your <span className="text-gradient-cyan">Perfect Vehicle Match</span>
        </h1>
        <p className="text-sm text-slate-400">
          Answer 7 quick lifestyle questions. You can select one or multiple options in category, fuel, transmission, and features to compare contenders.
        </p>
      </div>

      {/* Progress Bar */}
      {!showResults && (
        <div className="max-w-2xl mx-auto space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-tech-mono">
            <span>STEP {step} OF 7</span>
            <span>{Math.round((step / 7) * 100)}% COMPLETED</span>
          </div>
          <div className="h-2 w-full bg-[#080C14] rounded-full overflow-hidden border border-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-emerald-400"
              initial={{ width: '0%' }}
              animate={{ width: `${(step / 7) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      )}

      {/* Wizard Form Area */}
      {!showResults && (
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="max-w-2xl mx-auto card-level-3 p-6 sm:p-8 space-y-6"
        >
          {/* STEP 1: BUDGET */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                  <DollarSign className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Target On-Road Budget</h2>
                  <p className="text-xs text-slate-400">What is your maximum target budget for your new car?</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-tech-mono">
                {[8, 12, 15, 20, 25, 30].map(b => (
                  <button
                    key={b}
                    onClick={() => setProfileState({ ...profile, budgetLakhs: b })}
                    className={`p-4 rounded-xl text-center border font-bold transition-all ${
                      profile.budgetLakhs === b
                        ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-lg shadow-cyan-500/20'
                        : 'bg-[#080C14] border-white/10 text-slate-200 hover:border-white/20'
                    }`}
                  >
                    ₹{b} Lakhs
                  </button>
                ))}
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2 font-tech-mono">
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span>Custom Budget:</span>
                  <span className="text-cyan-400 font-bold text-sm">₹{profile.budgetLakhs} Lakhs</span>
                </div>
                <input
                  type="range"
                  aria-label="Target Budget in Lakhs"
                  min={5}
                  max={45}
                  step={1}
                  value={profile.budgetLakhs}
                  onChange={e => setProfileState({ ...profile, budgetLakhs: Number(e.target.value) })}
                  className="w-full accent-cyan-400"
                />
              </div>
            </div>
          )}

          {/* STEP 2: VEHICLE CATEGORY & FUEL (MULTI-SELECT) */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  <Fuel className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Vehicle Category & Fuel</h2>
                  <p className="text-xs text-slate-400">Select one or more body categories and fuels to compare.</p>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
                  Vehicle Category (Multi-Select)
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {BODY_CATEGORY_OPTIONS.map(cat => {
                    const selectedBodies = profile.bodyPreferences || [];
                    const isActive =
                      cat === "Doesn't matter"
                        ? selectedBodies.length === 0
                        : selectedBodies.includes(cat);

                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => toggleBodyCategory(cat)}
                        className={`p-3 rounded-xl text-center border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                          isActive
                            ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-md shadow-cyan-500/20'
                            : 'bg-[#080C14] border-white/10 text-slate-200 hover:border-white/20'
                        }`}
                      >
                        {isActive && cat !== "Doesn't matter" && <Check className="w-3.5 h-3.5" />}
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-white/10">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
                  Fuel Preference (Multi-Select)
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {(['Petrol', 'Diesel', 'CNG', 'Hybrid', 'Electric', "Doesn't matter"] as FuelType[]).map(f => {
                    const selectedFuels =
                      profile.fuelPreferences ||
                      (profile.fuelPreference !== "Doesn't matter" ? [profile.fuelPreference] : []);
                    const isActive =
                      f === "Doesn't matter" ? selectedFuels.length === 0 : selectedFuels.includes(f);

                    return (
                      <button
                        key={f}
                        type="button"
                        onClick={() => toggleFuelPreference(f)}
                        className={`p-3 rounded-xl text-center border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                          isActive
                            ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-lg shadow-emerald-500/20'
                            : 'bg-[#080C14] border-white/10 text-slate-200 hover:border-white/20'
                        }`}
                      >
                        {isActive && f !== "Doesn't matter" && <Check className="w-3.5 h-3.5" />}
                        {f}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: TRANSMISSION & IMPORTANT FEATURES (MULTI-SELECT) */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/30">
                  <Gauge className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Transmission & Important Features</h2>
                  <p className="text-xs text-slate-400">Select one or more gearbox types and must-have features.</p>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
                  Transmission (Multi-Select)
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {(['Manual', 'Any Automatic', 'CVT', 'DCT', 'Torque Converter', "Doesn't matter"] as TransmissionType[]).map(t => {
                    const selectedTxs =
                      profile.transmissionPreferences ||
                      (profile.transmissionPreference !== "Doesn't matter" ? [profile.transmissionPreference] : []);
                    const isActive =
                      t === "Doesn't matter" ? selectedTxs.length === 0 : selectedTxs.includes(t);

                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => toggleTransmissionPreference(t)}
                        className={`p-3 rounded-xl text-center border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                          isActive
                            ? 'bg-indigo-500 text-white border-indigo-400 shadow-lg shadow-indigo-500/20'
                            : 'bg-[#080C14] border-white/10 text-slate-200 hover:border-white/20'
                        }`}
                      >
                        {isActive && t !== "Doesn't matter" && <Check className="w-3.5 h-3.5" />}
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-white/10">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
                  Important Features (Multi-Select)
                </span>
                <div className="flex flex-wrap gap-2">
                  {IMPORTANT_FEATURES.map(feat => {
                    const active = (profile.desiredFeatures || []).includes(feat);
                    return (
                      <button
                        key={feat}
                        type="button"
                        onClick={() => toggleDesiredFeature(feat)}
                        className={`px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all ${
                          active
                            ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                            : 'bg-[#080C14] border-white/10 text-slate-300 hover:border-white/20'
                        }`}
                      >
                        {active && <Check className="w-3.5 h-3.5" />}
                        {feat}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: USAGE SLIDERS */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                  <Navigation className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">City vs Highway Usage Split</h3>
                  <p className="text-xs text-slate-400">Adjust the sliders to reflect your expected driving environment.</p>
                </div>
              </div>

              <div className="space-y-6 bg-[#080C14] p-6 rounded-xl border border-white/10">
                <div className="space-y-2 font-tech-mono">
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>City Traffic Commute:</span>
                    <span className="text-cyan-400 font-bold">{profile.cityPercentage}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={profile.cityPercentage}
                    onChange={e => handleUsageChange('cityPercentage', Number(e.target.value))}
                    className="w-full accent-cyan-400"
                  />
                </div>

                <div className="space-y-2 font-tech-mono">
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Highway Road Trips:</span>
                    <span className="text-emerald-400 font-bold">{profile.highwayPercentage}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={profile.highwayPercentage}
                    onChange={e => handleUsageChange('highwayPercentage', Number(e.target.value))}
                    className="w-full accent-emerald-400"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: MONTHLY KM */}
          {step === 5 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30">
                  <Navigation className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Monthly Driving Distance</h3>
                  <p className="text-xs text-slate-400">How many kilometres do you expect to drive per month?</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-tech-mono">
                {[500, 1000, 1500, 2000, 3000].map(km => (
                  <button
                    key={km}
                    onClick={() => setProfileState({ ...profile, monthlyKm: km })}
                    className={`p-4 rounded-xl text-center border font-bold transition-all ${
                      profile.monthlyKm === km
                        ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/20'
                        : 'bg-[#080C14] border-white/10 text-slate-200 hover:border-white/20'
                    }`}
                  >
                    {km} km / month
                  </button>
                ))}
              </div>

              {/* Custom KM Slider */}
              <div className="pt-4 border-t border-white/10 space-y-2 font-tech-mono">
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span>Custom Distance:</span>
                  <span className="text-amber-400 font-bold text-sm">{profile.monthlyKm} km/mo</span>
                </div>
                <input
                  type="range"
                  min={300}
                  max={5000}
                  step={100}
                  value={profile.monthlyKm}
                  onChange={e => setProfileState({ ...profile, monthlyKm: Number(e.target.value) })}
                  className="w-full accent-amber-400"
                />
              </div>
            </div>
          )}

          {/* STEP 6: FAMILY SIZE & BOOT */}
          {step === 6 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/30">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Family Size & Boot Capacity</h3>
                  <p className="text-xs text-slate-400">How many family members travel together and how much luggage room is required?</p>
                </div>
              </div>

              {/* Family Size */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                  Family Seating Requirement:
                </label>
                <div className="grid grid-cols-4 gap-3 font-tech-mono">
                  {[2, 4, 5, 7].map(num => (
                    <button
                      key={num}
                      onClick={() => setProfileState({ ...profile, familySize: num })}
                      className={`p-3 rounded-xl border text-center font-bold transition-all ${
                        profile.familySize === num
                          ? 'bg-purple-500 text-white border-purple-400'
                          : 'bg-[#080C14] border-white/10 text-slate-200'
                      }`}
                    >
                      {num === 7 ? '6 – 7' : num === 2 ? '1 – 2' : num === 4 ? '3 – 4' : '5'} Persons
                    </button>
                  ))}
                </div>
              </div>

              {/* Boot Requirement */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                  Boot Luggage Capacity:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(['Small', 'Medium', 'Large', 'Very Large'] as BootRequirement[]).map(b => (
                    <button
                      key={b}
                      onClick={() => setProfileState({ ...profile, bootRequirement: b })}
                      className={`p-3 rounded-xl border text-center font-bold text-xs transition-all ${
                        profile.bootRequirement === b
                          ? 'bg-purple-500 text-white border-purple-400'
                          : 'bg-[#080C14] border-white/10 text-slate-200'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 7: PRIORITY RANKING */}
          {step === 7 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Rank Your Priorities</h3>
                  <p className="text-xs text-slate-400">Order your priorities from top (#1) to lowest. Highest priorities receive maximum weight in the matching score.</p>
                </div>
              </div>

              <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                {profile.priorities.map((item, idx) => (
                  <div
                    key={item}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#080C14] border border-white/10 hover:border-cyan-500/40 text-xs transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-6 h-6 rounded-md flex items-center justify-center font-bold font-tech-mono text-xs ${
                        idx === 0 ? 'bg-emerald-500 text-slate-950' : idx === 1 ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                      }`}>
                        #{idx + 1}
                      </span>
                      <span className="font-bold text-white">{item}</span>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => movePriorityUp(idx)}
                        disabled={idx === 0}
                        className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-slate-300 text-xs font-mono"
                      >
                        ▲
                      </button>
                      <button
                        onClick={() => movePriorityDown(idx)}
                        disabled={idx === profile.priorities.length - 1}
                        className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-slate-300 text-xs font-mono"
                      >
                        ▼
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-6 border-t border-white/10">
            {step > 1 ? (
              <button
                onClick={() => setStep(step - 1)}
                className="btn-driveiq btn-driveiq-secondary text-xs flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
            ) : <div />}

            {step < 7 ? (
              <button
                onClick={() => setStep(step + 1)}
                className="btn-driveiq btn-driveiq-primary text-xs flex items-center gap-2"
              >
                Next Step <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleRunAnalysis}
                disabled={isAnalyzing}
                className="btn-driveiq btn-driveiq-primary text-xs flex items-center gap-2"
              >
                {isAnalyzing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Evaluating Match Algorithm...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Analyze & Generate Shortlist →
                  </>
                )}
              </button>
            )}
          </div>
        </motion.div>
      )}

      {/* RESULTS DISPLAY AREA (YOUR DRIVEIQ SHORTLIST) */}
      {isAnalyzing && (
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="h-8 w-64 bg-slate-900 rounded-lg animate-pulse" />
          <div className="grid grid-cols-1 gap-6">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        </div>
      )}

      {showResults && !isAnalyzing && (
        <div className="space-y-8 animate-fade-in">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 font-tech-mono">
                MATCHED RECOMMENDATIONS
              </span>
              <h2 className="text-3xl font-black text-white">YOUR DRIVEIQ SHORTLIST</h2>
              <p className="text-xs text-slate-400">
                Top vehicles calculated specifically for your budget (₹{profile.budgetLakhs}L), fuel, usage, and priorities.
              </p>
            </div>
            <button
              onClick={() => {
                setShowResults(false);
                setStep(1);
              }}
              className="btn-driveiq btn-driveiq-secondary text-xs flex items-center gap-2 shrink-0"
            >
              <Sliders className="w-4 h-4" /> Edit Answers & Re-Analyze
            </button>
          </div>

          {/* Top Recommendation Cards */}
          <div className="space-y-6">
            {topMatches.map((result, idx) => (
              <RecommendationCard
                key={result.vehicle.id}
                result={result}
                rank={idx + 1}
                onWhyThisCarClick={() => setSelectedWhyCar(result.vehicle)}
              />
            ))}
          </div>

        </div>
      )}

      {/* Signature "Why This Car?" Modal */}
      <WhyThisCarModal
        vehicle={selectedWhyCar}
        profile={profile}
        onClose={() => setSelectedWhyCar(null)}
      />

    </div>
  );
};
