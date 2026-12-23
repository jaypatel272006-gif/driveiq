import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CARS_DATA } from '../data/cars';
import { rankVehicles } from '../services/recommendationEngine';
import { storageService, DEFAULT_USER_PROFILE, SavedWizardProgress } from '../services/storageService';
import {
  UserProfile,
  FuelType,
  TransmissionType,
  BootRequirement,
  BodyType,
  DesiredFeatureTag,
  PriorityCategory,
  RecommendationResult,
  Vehicle
} from '../types/car';
import { RecommendationCard } from '../components/finder/RecommendationCard';
import { WhyThisCarModal } from '../components/finder/WhyThisCarModal';
import {
  Sliders,
  DollarSign,
  Fuel,
  Navigation,
  Users,
  Award,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Check,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  ChevronUp,
  ChevronDown,
  Play
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type WizardPhase = 'intro' | 'steps' | 'evaluating' | 'error' | 'results';

interface StepMeta {
  id: number;
  shortLabel: string;
  title: string;
}

const WIZARD_STEPS: StepMeta[] = [
  { id: 1, shortLabel: 'Budget', title: 'Budget & Body Style' },
  { id: 2, shortLabel: 'Fuel', title: 'Fuel & Transmission' },
  { id: 3, shortLabel: 'Usage', title: 'Driving Usage & Distance' },
  { id: 4, shortLabel: 'Space', title: 'Space & Key Features' },
  { id: 5, shortLabel: 'Rank', title: 'Rank Your Priorities' }
];

const BODY_CATEGORY_OPTIONS: Array<{ value: BodyType | "Doesn't matter"; note: string }> = [
  { value: "Doesn't matter", note: 'Compare all body styles' },
  { value: 'Compact SUV', note: 'Easy parking, high stance' },
  { value: 'SUV', note: 'Commanding view & space' },
  { value: 'Sedan', note: 'Highway stability & boot' },
  { value: 'Hatchback', note: 'Compact city agility' },
  { value: 'MPV', note: '6–7 seat family hauling' }
];

const FUEL_OPTIONS: Array<{ value: FuelType; note: string }> = [
  { value: 'Petrol', note: 'Smooth & lower purchase price' },
  { value: 'Diesel', note: 'Strong torque for highways' },
  { value: 'CNG', note: 'Lowest fossil-fuel running cost' },
  { value: 'Hybrid', note: 'High city mileage, no plug' },
  { value: 'Electric', note: 'Lowest ₹/km & quiet drive' },
  { value: "Doesn't matter", note: 'Keep all fuels open' }
];

const TX_OPTIONS: Array<{ value: TransmissionType; note: string }> = [
  { value: 'Any Automatic', note: 'Stress-free city driving' },
  { value: 'Manual', note: 'Lower cost & full control' },
  { value: 'CVT', note: 'Smoothest in heavy traffic' },
  { value: 'DCT', note: 'Quick, sporty shifts' },
  { value: 'Torque Converter', note: 'Durable & smooth shifts' },
  { value: "Doesn't matter", note: 'Open to any gearbox' }
];

const IMPORTANT_FEATURES: Array<{ value: DesiredFeatureTag; note: string }> = [
  { value: '6+ Airbags', note: 'Enhanced cabin crash protection' },
  { value: 'ADAS', note: 'Lane keep, AEB & adaptive cruise' },
  { value: '360 Camera', note: 'Easier tight parking visibility' },
  { value: 'Sunroof', note: 'Airy cabin & natural light' },
  { value: 'Ventilated Seats', note: 'Cooler comfort in Indian summers' }
];

const BOOT_OPTIONS: Array<{ value: BootRequirement; note: string }> = [
  { value: 'Small', note: '250–320L · 2 cabin bags' },
  { value: 'Medium', note: '350–400L · Weekend trips' },
  { value: 'Large', note: '420–470L · Family luggage' },
  { value: 'Very Large', note: '480L+ · Long road trips' }
];

const PRIORITY_HELP: Record<PriorityCategory, string> = {
  Safety: 'Crash test ratings, airbags, ESC & active safety tech.',
  Mileage: 'Fuel efficiency / EV range & lower per-km energy cost.',
  Comfort: 'Suspension compliance, seat support & cabin quietness.',
  Features: 'Infotainment, sunroof, cameras & convenience tech.',
  Reliability: 'Proven engines, fewer defects & brand dependability.',
  Resale: 'Stronger trade-in value retention after 5 years.',
  Performance: 'Acceleration, overtaking power & highway punch.',
  Maintenance: 'Affordable annual servicing & spare-parts cost.',
  Space: 'Rear legroom, headroom & luggage capacity.',
  Looks: 'Exterior styling & cabin design appeal.',
  'Driving Experience': 'Steering feel, chassis poise & agility.',
  Technology: 'Digital cockpit, connected car & ADAS suite.'
};

const EVALUATION_STAGES = [
  'Analysing your requirements',
  'Checking your budget and preferences',
  'Comparing matching vehicles',
  'Evaluating ownership suitability',
  'Preparing your personalised recommendations'
];

export const FinderPage: React.FC = () => {
  const navigate = useNavigate();
  const { userProfile, updateProfile } = useApp();

  // Safely check saved wizard draft on initial load without overwriting it
  const [savedDraft, setSavedDraft] = useState<SavedWizardProgress | null>(() =>
    storageService.getWizardProgress()
  );

  const [phase, setPhase] = useState<WizardPhase>('intro');
  const [step, setStep] = useState<number>(1);
  const [profile, setProfileState] = useState<UserProfile>(() => userProfile || DEFAULT_USER_PROFILE);
  const [hasActiveSession, setHasActiveSession] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string>('');

  // Evaluation & error state
  const [evalStageIndex, setEvalStageIndex] = useState<number>(0);
  const [evalError, setEvalError] = useState<string>('');
  const [results, setResults] = useState<RecommendationResult[]>([]);
  const [selectedWhyCar, setSelectedWhyCar] = useState<Vehicle | null>(null);
  const evaluatingRef = useRef<boolean>(false);
  const mountedRef = useRef<boolean>(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  // Auto-save wizard progress ONLY while user is actively editing steps
  useEffect(() => {
    if (hasActiveSession && phase === 'steps') {
      storageService.saveWizardProgress(step, profile);
    }
  }, [hasActiveSession, phase, step, profile]);

  const startFreshWizard = useCallback(() => {
    storageService.clearWizardProgress();
    setSavedDraft(null);
    setProfileState({ ...DEFAULT_USER_PROFILE, ...userProfile });
    setStep(1);
    setValidationError('');
    setEvalError('');
    setHasActiveSession(true);
    setPhase('steps');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [userProfile]);

  const continueSavedDraft = useCallback(() => {
    if (!savedDraft) {
      startFreshWizard();
      return;
    }
    setProfileState(savedDraft.profile);
    setStep(savedDraft.step);
    setValidationError('');
    setEvalError('');
    setHasActiveSession(true);
    setPhase('steps');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [savedDraft, startFreshWizard]);

  const handleResetSavedProgress = useCallback(() => {
    storageService.clearWizardProgress();
    setSavedDraft(null);
    setProfileState(DEFAULT_USER_PROFILE);
    setStep(1);
    setHasActiveSession(false);
    setValidationError('');
    setEvalError('');
    setPhase('intro');
  }, []);

  const toggleDesiredFeature = (feat: DesiredFeatureTag) => {
    const current = profile.desiredFeatures || [];
    const updated = current.includes(feat) ? current.filter(f => f !== feat) : [...current, feat];
    setProfileState(prev => ({ ...prev, desiredFeatures: updated }));
  };

  const toggleBodyCategory = (cat: BodyType | "Doesn't matter") => {
    if (cat === "Doesn't matter") {
      setProfileState(prev => ({ ...prev, bodyPreference: "Doesn't matter", bodyPreferences: [] }));
      return;
    }
    const current = profile.bodyPreferences || [];
    const updated = current.includes(cat) ? current.filter(c => c !== cat) : [...current, cat];
    setProfileState(prev => ({
      ...prev,
      bodyPreferences: updated,
      bodyPreference: updated.length === 0 ? "Doesn't matter" : updated[0]
    }));
  };

  const toggleFuelPreference = (fuel: FuelType) => {
    if (fuel === "Doesn't matter") {
      setProfileState(prev => ({ ...prev, fuelPreference: "Doesn't matter", fuelPreferences: [] }));
      return;
    }
    const current =
      profile.fuelPreferences || (profile.fuelPreference !== "Doesn't matter" ? [profile.fuelPreference] : []);
    const updated = current.includes(fuel) ? current.filter(f => f !== fuel) : [...current, fuel];
    setProfileState(prev => ({
      ...prev,
      fuelPreferences: updated,
      fuelPreference: updated.length === 0 ? "Doesn't matter" : updated[0]
    }));
  };

  const toggleTransmissionPreference = (tx: TransmissionType) => {
    if (tx === "Doesn't matter") {
      setProfileState(prev => ({
        ...prev,
        transmissionPreference: "Doesn't matter",
        transmissionPreferences: []
      }));
      return;
    }
    const current =
      profile.transmissionPreferences ||
      (profile.transmissionPreference !== "Doesn't matter" ? [profile.transmissionPreference] : []);
    const updated = current.includes(tx) ? current.filter(t => t !== tx) : [...current, tx];
    setProfileState(prev => ({
      ...prev,
      transmissionPreferences: updated,
      transmissionPreference: updated.length === 0 ? "Doesn't matter" : updated[0]
    }));
  };

  const movePriorityUp = (index: number) => {
    if (index === 0) return;
    setProfileState(prev => {
      const updated = [...prev.priorities];
      [updated[index - 1], updated[index]] = [updated[index], updated[index - 1]];
      return { ...prev, priorities: updated };
    });
  };

  const movePriorityDown = (index: number) => {
    setProfileState(prev => {
      if (index === prev.priorities.length - 1) return prev;
      const updated = [...prev.priorities];
      [updated[index + 1], updated[index]] = [updated[index], updated[index + 1]];
      return { ...prev, priorities: updated };
    });
  };

  const handleUsageChange = (field: 'cityPercentage' | 'highwayPercentage', value: number) => {
    if (field === 'cityPercentage') {
      setProfileState(prev => ({
        ...prev,
        cityPercentage: value,
        highwayPercentage: 100 - value,
        hillsPercentage: 0
      }));
    } else {
      setProfileState(prev => ({
        ...prev,
        cityPercentage: 100 - value,
        highwayPercentage: value,
        hillsPercentage: 0
      }));
    }
  };

  const getStepValidationError = (targetStep: number): string => {
    if (targetStep === 1 && (!Number.isFinite(profile.budgetLakhs) || profile.budgetLakhs < 5 || profile.budgetLakhs > 80)) {
      return 'Please select a valid target budget between ₹5 and ₹80 Lakhs.';
    }
    if (targetStep === 3) {
      if (!Number.isFinite(profile.monthlyKm) || profile.monthlyKm < 100) {
        return 'Please enter a monthly driving distance of at least 100 km.';
      }
      if (profile.cityPercentage + profile.highwayPercentage !== 100) {
        return 'City and highway driving split must total 100%.';
      }
    }
    if (targetStep === 5 && (!Array.isArray(profile.priorities) || profile.priorities.length === 0)) {
      return 'At least one priority must be selected to generate recommendations.';
    }
    return '';
  };

  const currentStepError = getStepValidationError(step);

  const handleNextStep = () => {
    const err = getStepValidationError(step);
    if (err) {
      setValidationError(err);
      return;
    }
    setValidationError('');
    if (step < WIZARD_STEPS.length) {
      setStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBackStep = () => {
    setValidationError('');
    if (step > 1) {
      setStep(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Save draft before exiting to intro/home
      if (hasActiveSession) {
        storageService.saveWizardProgress(step, profile);
        setSavedDraft(storageService.getWizardProgress());
      }
      setPhase('intro');
    }
  };

  const handleRunAnalysis = async () => {
    if (evaluatingRef.current) return;
    const err = getStepValidationError(step);
    if (err) {
      setValidationError(err);
      return;
    }

    evaluatingRef.current = true;
    setValidationError('');
    setEvalError('');
    setPhase('evaluating');
    setEvalStageIndex(0);

    const delay = (ms: number) => new Promise(resolve => window.setTimeout(resolve, ms));

    try {
      // Stage 1: Analysing requirements
      await delay(220);
      if (!mountedRef.current) return;
      if (!CARS_DATA || CARS_DATA.length === 0) {
        throw new Error('The vehicle database is currently empty or unavailable.');
      }

      // Stage 2: Checking budget & preferences
      setEvalStageIndex(1);
      updateProfile(profile);
      await delay(240);
      if (!mountedRef.current) return;

      // Stage 3: Comparing matching vehicles using real algorithm
      setEvalStageIndex(2);
      const ranked = rankVehicles(CARS_DATA, profile);
      await delay(260);
      if (!mountedRef.current) return;

      if (!ranked || ranked.length === 0) {
        throw new Error('No vehicles could be scored against the current requirements.');
      }

      // Stage 4: Evaluating ownership suitability
      setEvalStageIndex(3);
      const topMatches = ranked.slice(0, 5);
      await delay(220);
      if (!mountedRef.current) return;

      // Stage 5: Preparing personalised recommendations
      setEvalStageIndex(4);
      await delay(180);
      if (!mountedRef.current) return;

      setResults(topMatches);
      storageService.clearWizardProgress();
      setSavedDraft(null);
      setHasActiveSession(false);
      setPhase('results');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      if (!mountedRef.current) return;
      const message =
        error instanceof Error && error.message
          ? error.message
          : 'Recommendations could not be generated right now.';
      setEvalError(message);
      setPhase('error');
    } finally {
      evaluatingRef.current = false;
    }
  };

  const progressPercent = Math.round((step / WIZARD_STEPS.length) * 100);
  const currentStepMeta = WIZARD_STEPS[step - 1] || WIZARD_STEPS[0];
  const annualKm = profile.monthlyKm * 12;
  const usageLabel =
    profile.cityPercentage >= 70
      ? 'City-Focused'
      : profile.highwayPercentage >= 60
      ? 'Highway-Focused'
      : 'Mixed';
  const distanceTierLabel =
    annualKm < 10000
      ? 'Occasional usage (<10,000 km/yr)'
      : annualKm <= 20000
      ? 'Regular usage (10,000–20,000 km/yr)'
      : 'Frequent usage (>20,000 km/yr)';

  const selectableBtnClass = (isActive: boolean) =>
    `min-h-[48px] p-3 rounded-xl border text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080D18] ${
      isActive
        ? 'bg-cyan-500/15 border-[#22D3EE] text-white'
        : 'card-level-1 text-slate-200 hover:border-[var(--border-medium)]'
    }`;

  return (
    <div className="driveiq-page pb-28 xl:pb-16">
      {/* 1. COMPACT WIZARD INTRODUCTION SCREEN */}
      {phase === 'intro' && (
        <div className="max-w-3xl mx-auto w-full space-y-5">
          <div className="card-level-3 p-5 sm:p-8 text-center space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 type-meta font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              DriveIQ Matching Engine
            </div>

            <div className="space-y-2.5 max-w-2xl mx-auto">
              <h1 className="type-hero text-white">Find Your Perfect Car</h1>
              <p className="type-body text-slate-400">
                DriveIQ analyses your budget, driving usage, fuel preference, transmission, ownership requirements, and ranked priorities across all {CARS_DATA.length} vehicles to recommend the strongest matches.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto text-center">
              <div className="card-level-1 p-3">
                <span className="text-lg font-extrabold text-cyan-400 block tabular-nums">{WIZARD_STEPS.length} Steps</span>
                <span className="type-meta text-slate-400">Focused flow</span>
              </div>
              <div className="card-level-1 p-3">
                <span className="text-lg font-extrabold text-emerald-400 block tabular-nums">{CARS_DATA.length} Cars</span>
                <span className="type-meta text-slate-400">Evaluated live</span>
              </div>
              <div className="card-level-1 p-3">
                <span className="text-lg font-extrabold text-white block">Top 5</span>
                <span className="type-meta text-slate-400">Ranked shortlist</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={startFreshWizard}
                className="btn-driveiq btn-driveiq-primary w-full sm:w-auto px-7"
              >
                <Sparkles className="w-4 h-4" /> Start Finding My Car <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/cars')}
                className="btn-driveiq btn-driveiq-secondary w-full sm:w-auto"
              >
                Browse All Cars
              </button>
            </div>
          </div>

          {/* Saved Progress Resume Banner */}
          {savedDraft && (
            <div className="card-level-2 p-4 sm:p-5 border-cyan-500/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1 text-left">
                <span className="type-meta font-semibold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                  <Play className="w-3.5 h-3.5" /> Continue where you left off?
                </span>
                <p className="text-sm font-semibold text-white">
                  Saved at Step {savedDraft.step} of {WIZARD_STEPS.length} ({WIZARD_STEPS[savedDraft.step - 1]?.title})
                </p>
                <p className="type-meta text-slate-400 tabular-nums">
                  Budget: ₹{savedDraft.profile.budgetLakhs}L · {savedDraft.profile.monthlyKm.toLocaleString('en-IN')} km/mo · {savedDraft.profile.fuelPreference}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleResetSavedProgress}
                  className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Start Again
                </button>
                <button
                  type="button"
                  onClick={continueSavedDraft}
                  className="btn-driveiq btn-driveiq-primary btn-driveiq-sm"
                >
                  Continue <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 2. ACTIVE WIZARD STEPS */}
      {phase === 'steps' && (
        <div className="max-w-3xl mx-auto w-full space-y-5">
          {/* Progress Header & Step Overview */}
          <div className="card-level-2 p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 type-meta font-semibold text-slate-300 tabular-nums">
                <span className="text-cyan-400">
                  Step {step} of {WIZARD_STEPS.length}
                </span>
                <span className="text-slate-500">|</span>
                <span>{progressPercent}% Completed</span>
                <span className="text-slate-500 hidden sm:inline">·</span>
                <span className="text-white hidden sm:inline">{currentStepMeta.title}</span>
              </div>
              <button
                type="button"
                onClick={handleResetSavedProgress}
                className="type-meta font-semibold text-slate-400 hover:text-cyan-400 inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>

            <div className="h-2 w-full bg-[#080D18] rounded-full overflow-hidden border border-[var(--border-subtle)]">
              <div
                className="h-full bg-[#22D3EE] transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Compact Clickable Step Overview */}
            <div className="grid grid-cols-5 gap-1.5 sm:gap-2" role="tablist" aria-label="Wizard steps">
              {WIZARD_STEPS.map(meta => {
                const isCurrent = meta.id === step;
                const isCompleted = meta.id < step;
                return (
                  <button
                    key={meta.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    onClick={() => {
                      setValidationError('');
                      setStep(meta.id);
                    }}
                    className={`min-h-[40px] px-1 sm:px-2 py-1.5 rounded-xl border text-center text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center gap-1 whitespace-nowrap ${
                      isCurrent
                        ? 'bg-[#2563EB] border-blue-400 text-white'
                        : isCompleted
                        ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
                        : 'card-level-1 text-slate-400 hover:text-white'
                    }`}
                  >
                    {isCompleted && <Check className="w-3 h-3 shrink-0 hidden sm:inline" />}
                    <span className="truncate">{meta.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="card-level-3 p-4 sm:p-6 space-y-6"
            >
              {/* STEP 1: BUDGET & BODY STYLE */}
              {step === 1 && (
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 flex items-center justify-center shrink-0">
                      <DollarSign className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="type-card text-white">Budget & Preferred Body Style</h2>
                      <p className="type-body text-sm text-slate-400 mt-0.5">
                        Choose your maximum target budget and one or more body shapes you would consider.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <span className="type-meta font-semibold uppercase tracking-wider text-slate-300 block">
                      Target Budget
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {[8, 12, 15, 20, 25, 35].map(b => {
                        const isActive = profile.budgetLakhs === b;
                        return (
                          <button
                            key={b}
                            type="button"
                            aria-pressed={isActive}
                            onClick={() => setProfileState(prev => ({ ...prev, budgetLakhs: b }))}
                            className={`${selectableBtnClass(isActive)} flex items-center justify-between gap-2 tabular-nums`}
                          >
                            <span className="font-bold text-sm">₹{b} Lakhs</span>
                            {isActive && <Check className="w-4 h-4 text-[#22D3EE] shrink-0" />}
                          </button>
                        );
                      })}
                    </div>

                    <div className="card-level-1 p-4 space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-300">Fine-tune budget</span>
                        <span className="text-cyan-400 font-bold tabular-nums">₹{profile.budgetLakhs} Lakhs</span>
                      </div>
                      <input
                        type="range"
                        aria-label="Target Budget in Lakhs"
                        min={5}
                        max={60}
                        step={1}
                        value={profile.budgetLakhs}
                        onChange={e => setProfileState(prev => ({ ...prev, budgetLakhs: Number(e.target.value) }))}
                        className="w-full accent-[#22D3EE] cursor-pointer"
                      />
                      <p className="type-meta text-slate-400">
                        DriveIQ allows up to ~15% stretch to highlight strong-value upgrades slightly above your target.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-[var(--border-subtle)]">
                    <div>
                      <span className="type-meta font-semibold uppercase tracking-wider text-slate-300 block">
                        Preferred Body Style (Multi-Select)
                      </span>
                      <p className="type-meta text-slate-400 mt-0.5">Select multiple styles to compare across segments.</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {BODY_CATEGORY_OPTIONS.map(opt => {
                        const selectedBodies = profile.bodyPreferences || [];
                        const isActive =
                          opt.value === "Doesn't matter"
                            ? selectedBodies.length === 0
                            : selectedBodies.includes(opt.value);
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            aria-pressed={isActive}
                            onClick={() => toggleBodyCategory(opt.value)}
                            className={selectableBtnClass(isActive)}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-bold text-white">{opt.value}</span>
                              {isActive && <Check className="w-4 h-4 text-[#22D3EE] shrink-0" />}
                            </div>
                            <span className="type-meta text-slate-400 block mt-0.5">{opt.note}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: FUEL & TRANSMISSION */}
              {step === 2 && (
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0">
                      <Fuel className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="type-card text-white">Fuel Type & Transmission</h2>
                      <p className="type-body text-sm text-slate-400 mt-0.5">
                        Pick one or more powertrains and gearbox types that match your driving comfort.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <span className="type-meta font-semibold uppercase tracking-wider text-slate-300 block">
                      Fuel Preference (Multi-Select)
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {FUEL_OPTIONS.map(opt => {
                        const selectedFuels =
                          profile.fuelPreferences ||
                          (profile.fuelPreference !== "Doesn't matter" ? [profile.fuelPreference] : []);
                        const isActive =
                          opt.value === "Doesn't matter"
                            ? selectedFuels.length === 0
                            : selectedFuels.includes(opt.value);
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            aria-pressed={isActive}
                            onClick={() => toggleFuelPreference(opt.value)}
                            className={selectableBtnClass(isActive)}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-bold text-white">{opt.value}</span>
                              {isActive && <Check className="w-4 h-4 text-[#22D3EE] shrink-0" />}
                            </div>
                            <span className="type-meta text-slate-400 block mt-0.5">{opt.note}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-[var(--border-subtle)]">
                    <span className="type-meta font-semibold uppercase tracking-wider text-slate-300 block">
                      Transmission Preference (Multi-Select)
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {TX_OPTIONS.map(opt => {
                        const selectedTxs =
                          profile.transmissionPreferences ||
                          (profile.transmissionPreference !== "Doesn't matter"
                            ? [profile.transmissionPreference]
                            : []);
                        const isActive =
                          opt.value === "Doesn't matter"
                            ? selectedTxs.length === 0
                            : selectedTxs.includes(opt.value);
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            aria-pressed={isActive}
                            onClick={() => toggleTransmissionPreference(opt.value)}
                            className={selectableBtnClass(isActive)}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-bold text-white">{opt.value}</span>
                              {isActive && <Check className="w-4 h-4 text-[#22D3EE] shrink-0" />}
                            </div>
                            <span className="type-meta text-slate-400 block mt-0.5">{opt.note}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: DRIVING USAGE & DISTANCE */}
              {step === 3 && (
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 flex items-center justify-center shrink-0">
                      <Navigation className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="type-card text-white">Driving Usage & Expected Distance</h2>
                      <p className="type-body text-sm text-slate-400 mt-0.5">
                        Helps balance city maneuverability, highway stability, and long-term fuel economics.
                      </p>
                    </div>
                  </div>

                  {/* Quick Usage Presets */}
                  <div className="space-y-3">
                    <span className="type-meta font-semibold uppercase tracking-wider text-slate-300 block">
                      Driving Environment ({usageLabel})
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {[
                        { label: 'City', city: 80, desc: 'Daily commuting & traffic' },
                        { label: 'Mixed', city: 50, desc: 'City & highway combination' },
                        { label: 'Highway', city: 20, desc: 'Long-distance journeys' }
                      ].map(preset => {
                        const isActive =
                          (preset.label === 'City' && profile.cityPercentage >= 70) ||
                          (preset.label === 'Mixed' && profile.cityPercentage > 40 && profile.cityPercentage < 70) ||
                          (preset.label === 'Highway' && profile.cityPercentage <= 40);
                        return (
                          <button
                            key={preset.label}
                            type="button"
                            aria-pressed={isActive}
                            onClick={() => handleUsageChange('cityPercentage', preset.city)}
                            className={selectableBtnClass(isActive)}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-bold text-white">{preset.label}</span>
                              {isActive && <Check className="w-4 h-4 text-[#22D3EE]" />}
                            </div>
                            <span className="type-meta text-slate-400 block mt-0.5">{preset.desc}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="card-level-1 p-4 space-y-4">
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300">City Traffic</span>
                          <span className="text-cyan-400 font-bold tabular-nums">{profile.cityPercentage}%</span>
                        </div>
                        <input
                          type="range"
                          aria-label="City driving percentage"
                          min={0}
                          max={100}
                          step={5}
                          value={profile.cityPercentage}
                          onChange={e => handleUsageChange('cityPercentage', Number(e.target.value))}
                          className="w-full accent-[#22D3EE] cursor-pointer"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300">Highway Trips</span>
                          <span className="text-emerald-400 font-bold tabular-nums">{profile.highwayPercentage}%</span>
                        </div>
                        <input
                          type="range"
                          aria-label="Highway driving percentage"
                          min={0}
                          max={100}
                          step={5}
                          value={profile.highwayPercentage}
                          onChange={e => handleUsageChange('highwayPercentage', Number(e.target.value))}
                          className="w-full accent-emerald-400 cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Monthly & Annual Distance */}
                  <div className="space-y-3 pt-4 border-t border-[var(--border-subtle)]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="type-meta font-semibold uppercase tracking-wider text-slate-300">
                        Expected Monthly / Annual Distance
                      </span>
                      <span className="type-meta text-emerald-400 font-semibold tabular-nums">
                        {distanceTierLabel}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {[
                        { km: 600, title: 'Below 10,000 km/yr', note: 'Occasional usage' },
                        { km: 1250, title: '10,000–20,000 km/yr', note: 'Regular daily usage' },
                        { km: 2200, title: 'Above 20,000 km/yr', note: 'Frequent long usage' }
                      ].map(tier => {
                        const isActive =
                          (tier.km === 600 && annualKm < 10000) ||
                          (tier.km === 1250 && annualKm >= 10000 && annualKm <= 20000) ||
                          (tier.km === 2200 && annualKm > 20000);
                        return (
                          <button
                            key={tier.km}
                            type="button"
                            aria-pressed={isActive}
                            onClick={() => setProfileState(prev => ({ ...prev, monthlyKm: tier.km }))}
                            className={selectableBtnClass(isActive)}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-sm font-bold text-white tabular-nums">{tier.title}</span>
                              {isActive && <Check className="w-4 h-4 text-[#22D3EE] shrink-0" />}
                            </div>
                            <span className="type-meta text-slate-400 block mt-0.5">{tier.note}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="card-level-1 p-4 space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-300">Exact monthly driving</span>
                        <span className="text-amber-400 font-bold tabular-nums">
                          {profile.monthlyKm.toLocaleString('en-IN')} km/mo ({annualKm.toLocaleString('en-IN')} km/yr)
                        </span>
                      </div>
                      <input
                        type="range"
                        aria-label="Monthly driving distance in kilometres"
                        min={300}
                        max={5000}
                        step={100}
                        value={profile.monthlyKm}
                        onChange={e => setProfileState(prev => ({ ...prev, monthlyKm: Number(e.target.value) }))}
                        className="w-full accent-amber-400 cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4: SPACE & KEY FEATURES */}
              {step === 4 && (
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/30 flex items-center justify-center shrink-0">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="type-card text-white">Space, Seating & Key Features</h2>
                      <p className="type-body text-sm text-slate-400 mt-0.5">
                        Define family capacity, luggage room, and features you value most.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <span className="type-meta font-semibold uppercase tracking-wider text-slate-300 block">
                      Family Seating Requirement
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {[
                        { num: 2, label: '1–2 People' },
                        { num: 4, label: '3–4 People' },
                        { num: 5, label: '5 People' },
                        { num: 7, label: '6–7 People' }
                      ].map(opt => {
                        const isActive = profile.familySize === opt.num;
                        return (
                          <button
                            key={opt.num}
                            type="button"
                            aria-pressed={isActive}
                            onClick={() => setProfileState(prev => ({ ...prev, familySize: opt.num }))}
                            className={`${selectableBtnClass(isActive)} flex items-center justify-between gap-2`}
                          >
                            <span className="text-sm font-bold text-white">{opt.label}</span>
                            {isActive && <Check className="w-4 h-4 text-[#22D3EE] shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-[var(--border-subtle)]">
                    <span className="type-meta font-semibold uppercase tracking-wider text-slate-300 block">
                      Boot / Luggage Space
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {BOOT_OPTIONS.map(opt => {
                        const isActive = profile.bootRequirement === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            aria-pressed={isActive}
                            onClick={() => setProfileState(prev => ({ ...prev, bootRequirement: opt.value }))}
                            className={selectableBtnClass(isActive)}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-bold text-white">{opt.value}</span>
                              {isActive && <Check className="w-4 h-4 text-[#22D3EE] shrink-0" />}
                            </div>
                            <span className="type-meta text-slate-400 block mt-0.5">{opt.note}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-[var(--border-subtle)]">
                    <div>
                      <span className="type-meta font-semibold uppercase tracking-wider text-slate-300 block">
                        Desired Features (Optional · Multi-Select)
                      </span>
                      <p className="type-meta text-slate-400 mt-0.5">Leave blank if you want all feature levels included.</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {IMPORTANT_FEATURES.map(opt => {
                        const isActive = (profile.desiredFeatures || []).includes(opt.value);
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            aria-pressed={isActive}
                            onClick={() => toggleDesiredFeature(opt.value)}
                            className={selectableBtnClass(isActive)}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-bold text-white">{opt.value}</span>
                              {isActive && <Check className="w-4 h-4 text-[#22D3EE] shrink-0" />}
                            </div>
                            <span className="type-meta text-slate-400 block mt-0.5">{opt.note}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 5: PRIORITY RANKING */}
              {step === 5 && (
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="type-card text-white">Rank Your Ownership Priorities</h2>
                      <p className="type-body text-sm text-slate-400 mt-0.5">
                        Move the most important factors to #1 and #2. Higher ranks carry stronger weight in the DriveIQ match score.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {profile.priorities.map((item, idx) => (
                      <div
                        key={item}
                        className={`card-level-1 p-3.5 flex items-center justify-between gap-3 ${
                          idx === 0 ? 'border-emerald-500/40' : idx === 1 ? 'border-cyan-500/40' : ''
                        }`}
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <span
                            className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 tabular-nums mt-0.5 ${
                              idx === 0
                                ? 'bg-emerald-500 text-slate-950'
                                : idx === 1
                                ? 'bg-[#22D3EE] text-slate-950'
                                : 'bg-[#080D18] text-slate-300 border border-[var(--border-subtle)]'
                            }`}
                          >
                            #{idx + 1}
                          </span>
                          <div className="min-w-0">
                            <span className="text-sm font-bold text-white block">{item}</span>
                            <span className="type-meta text-slate-400 block">
                              {PRIORITY_HELP[item] || 'Weighted factor in your match calculation.'}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => movePriorityUp(idx)}
                            disabled={idx === 0}
                            aria-label={`Move ${item} up`}
                            className="min-w-[40px] min-h-[40px] rounded-lg bg-[#080D18] border border-[var(--border-subtle)] hover:border-cyan-400/50 disabled:opacity-30 text-slate-200 flex items-center justify-center cursor-pointer"
                          >
                            <ChevronUp className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => movePriorityDown(idx)}
                            disabled={idx === profile.priorities.length - 1}
                            aria-label={`Move ${item} down`}
                            className="min-w-[40px] min-h-[40px] rounded-lg bg-[#080D18] border border-[var(--border-subtle)] hover:border-cyan-400/50 disabled:opacity-30 text-slate-200 flex items-center justify-center cursor-pointer"
                          >
                            <ChevronDown className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Validation Message */}
              {(validationError || currentStepError) && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/35 text-red-400 text-sm flex items-center gap-2"
                >
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{validationError || currentStepError}</span>
                </div>
              )}

              {/* Consistent Navigation Footer */}
              <div className="grid grid-cols-2 gap-3 pt-5 border-t border-[var(--border-subtle)]">
                <button
                  type="button"
                  onClick={handleBackStep}
                  className="btn-driveiq btn-driveiq-secondary w-full"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {step === 1 ? 'Exit' : 'Back'}
                </button>

                {step < WIZARD_STEPS.length ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    disabled={Boolean(currentStepError)}
                    className="btn-driveiq btn-driveiq-primary w-full"
                  >
                    Next <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleRunAnalysis}
                    disabled={Boolean(currentStepError)}
                    className="btn-driveiq btn-driveiq-primary w-full"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span className="truncate">Find My Best Matches</span>
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* 3. MEANINGFUL STAGED EVALUATION SCREEN */}
      {phase === 'evaluating' && (
        <div className="max-w-xl mx-auto w-full py-6">
          <div className="card-level-3 p-6 sm:p-8 space-y-6" role="status" aria-live="polite">
            <div className="text-center space-y-2">
              <div className="w-14 h-14 rounded-2xl bg-[#2563EB]/15 border border-[#2563EB]/35 text-[#22D3EE] flex items-center justify-center mx-auto">
                <Loader2 className="w-7 h-7 animate-spin" />
              </div>
              <h2 className="type-section text-white">Evaluating Your Matches</h2>
              <p className="type-body text-sm text-slate-400">
                {EVALUATION_STAGES[evalStageIndex]}…
              </p>
            </div>

            {/* Indeterminate subtle progress track (no fabricated percentages) */}
            <div className="h-1.5 w-full bg-[#080D18] rounded-full overflow-hidden border border-[var(--border-subtle)] relative">
              <motion.div
                className="h-full w-1/3 bg-[#22D3EE] rounded-full"
                animate={{ x: ['-100%', '300%'] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>

            <div className="space-y-2.5">
              {EVALUATION_STAGES.map((label, idx) => {
                const isDone = idx < evalStageIndex;
                const isCurrent = idx === evalStageIndex;
                return (
                  <div
                    key={label}
                    className={`p-3 rounded-xl border flex items-center gap-3 text-sm transition-colors ${
                      isDone
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                        : isCurrent
                        ? 'bg-cyan-500/10 border-cyan-500/35 text-white font-semibold'
                        : 'card-level-1 text-slate-500'
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                    ) : isCurrent ? (
                      <Loader2 className="w-4 h-4 shrink-0 text-cyan-400 animate-spin" />
                    ) : (
                      <span className="w-4 h-4 rounded-full border border-slate-600 shrink-0" />
                    )}
                    <span>{label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 4. ERROR & RETRY STATE */}
      {phase === 'error' && (
        <div className="max-w-xl mx-auto w-full py-6">
          <div className="card-level-3 p-6 sm:p-8 text-center space-y-5" role="alert">
            <div className="w-14 h-14 rounded-2xl bg-red-500/15 border border-red-500/35 text-red-400 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <div className="space-y-2">
              <h2 className="type-section text-white">Recommendations Couldn’t Be Generated</h2>
              <p className="type-body text-sm text-slate-400">
                {evalError || 'An unexpected error occurred while evaluating your matches. All of your previous answers are safely preserved.'}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setEvalError('');
                  setPhase('steps');
                }}
                className="btn-driveiq btn-driveiq-secondary w-full"
              >
                <ArrowLeft className="w-4 h-4" /> Review Answers
              </button>
              <button
                type="button"
                onClick={handleRunAnalysis}
                className="btn-driveiq btn-driveiq-primary w-full"
              >
                <RotateCcw className="w-4 h-4" /> Try Again
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. RESULTS SHORTLIST */}
      {phase === 'results' && (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
            <div className="space-y-1.5">
              <span className="type-meta font-semibold uppercase tracking-wider text-cyan-400">
                Matched Recommendations
              </span>
              <h1 className="type-section text-white">Your DriveIQ Shortlist</h1>
              <p className="type-body text-sm text-slate-400 tabular-nums">
                Top {results.length} matches for ₹{profile.budgetLakhs}L budget · {profile.cityPercentage}% city / {profile.highwayPercentage}% highway · {profile.monthlyKm.toLocaleString('en-IN')} km/mo · #1 {profile.priorities[0]}
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setHasActiveSession(true);
                  setStep(1);
                  setPhase('steps');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm"
              >
                <Sliders className="w-4 h-4" /> Edit Answers
              </button>
              <button
                type="button"
                onClick={handleResetSavedProgress}
                className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm"
              >
                <RotateCcw className="w-4 h-4" /> Start Over
              </button>
            </div>
          </div>

          <div className="space-y-5">
            {results.map((result, idx) => (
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
