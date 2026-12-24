import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getAllUIVehicles } from '../services/dataAdapter';
import { vehicleDb } from '../data/db/vehicleDatabase';
import { useRegistryVersion } from '../hooks/useRegistryVersion';
import { useApp } from '../context/AppContext';
import { ScoreRing } from '../components/ui/ScoreRing';
import { VehicleImage } from '../components/ui/VehicleImage';
import { VehicleCard } from '../components/ui/VehicleCard';
import { BrandLogo } from '../components/ui/BrandLogo';
import {
  Sliders,
  Sparkles,
  GitCompare,
  Calculator,
  ShieldCheck,
  Zap,
  ArrowRight,
  Car,
  Bot,
  CheckCircle,
  Cpu,
  DollarSign,
  Compass,
  TrendingUp,
  Building2
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { openAIAdvisorWithPrompt, setIsAIAdvisorOpen, openTestDriveModal } = useApp();
  const registryVersion = useRegistryVersion();

  const allCars = useMemo(() => {
    void registryVersion;
    return getAllUIVehicles();
  }, [registryVersion]);

  const brandsWithCounts = useMemo(() => {
    void registryVersion;
    const brands = vehicleDb.getAllBrands();
    return brands.map(brand => ({
      brand,
      modelCount: allCars.filter(c => c.brandId === brand.id || c.brandSlug === brand.slug).length
    }));
  }, [allCars, registryVersion]);

  const showcaseBrands = useMemo(() => {
    const withModels = brandsWithCounts
      .filter(entry => entry.modelCount > 0)
      .sort((a, b) => b.modelCount - a.modelCount);
    const others = brandsWithCounts.filter(entry => entry.modelCount === 0);
    return [...withModels, ...others].slice(0, 12);
  }, [brandsWithCounts]);

  const recentLaunches = useMemo(() => {
    return allCars
      .filter(
        c =>
          c.launchCategory === 'recently_launched' ||
          c.launchCategory === 'new_ev' ||
          c.launchCategory === 'facelift'
      )
      .sort((a, b) => (b.launchDate || '').localeCompare(a.launchDate || ''))
      .slice(0, 3);
  }, [allCars]);

  const heroCar = allCars.find(c => c.id === 'model-creta') || allCars[0];
  const featuredCars = [
    allCars.find(c => c.id === 'model-creta'),
    allCars.find(c => c.id === 'model-nexon-ev'),
    allCars.find(c => c.id === 'model-xuv700'),
    allCars.find(c => c.id === 'model-swift'),
    allCars.find(c => c.id === 'model-seltos'),
    allCars.find(c => c.id === 'model-grand-vitara')
  ].filter(Boolean) as typeof allCars;

  const displayFeatured = featuredCars.length >= 6 ? featuredCars : allCars.slice(0, 6);

  const comparePreviewCars = [
    allCars.find(c => c.id === 'model-creta'),
    allCars.find(c => c.id === 'model-seltos'),
    allCars.find(c => c.id === 'model-grand-vitara')
  ].filter(Boolean) as typeof allCars;

  const discoveryPills = [
    { label: 'SUVs Under ₹15L', to: '/cars?body=SUV&maxPrice=15' },
    { label: 'Electric Vehicles', to: '/cars?fuel=Electric' },
    { label: 'Family 7-Seaters', to: '/cars?body=MPV' },
    { label: 'City Hatchbacks', to: '/cars?body=Hatchback&maxPrice=10' },
    { label: 'Executive Sedans', to: '/cars?body=Sedan' },
    { label: 'Hybrid Mileage', to: '/cars?fuel=Hybrid' }
  ];

  const aiQuickPrompts = [
    'Best automatic SUV under ₹15 Lakhs?',
    'Creta vs Seltos comparison',
    'Is EV worth it for 1,500 km/month?',
    'Which variant has ADAS and sunroof?'
  ];

  return (
    <div className="space-y-12 lg:space-y-20 py-8 lg:py-14">
      {/* 1. HERO SECTION */}
      <section className="driveiq-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#0D1422] border border-[var(--border-subtle)] text-cyan-400 type-meta font-semibold uppercase tracking-wider">
              DriveIQ Automotive Intelligence
            </span>

            <h1 className="type-hero text-white">
              Don't Just Compare Cars.{' '}
              <span className="text-cyan-400 block sm:inline">Find Your Car.</span>
            </h1>

            <p className="type-body text-slate-400 max-w-2xl">
              DriveIQ goes beyond generic specification tables. Our multi-factor intelligence engine evaluates real vehicle specs, running costs, safety ratings, and your daily commute to pinpoint the right car and exact trim.
            </p>

            {/* Primary & Secondary CTAs (48px standardized height) */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link to="/find-my-car" className="btn-driveiq btn-driveiq-primary w-full sm:w-auto">
                <Sliders className="w-4 h-4" /> Find My Car <ArrowRight className="w-4 h-4" />
              </Link>

              <Link to="/cars" className="btn-driveiq btn-driveiq-secondary flex-1 sm:flex-none">
                <Compass className="w-4 h-4 text-cyan-400" /> Explore Vehicles
              </Link>

              <Link to="/compare" className="btn-driveiq btn-driveiq-secondary flex-1 sm:flex-none">
                <GitCompare className="w-4 h-4 text-emerald-400" /> Compare
              </Link>
            </div>

            {/* Aligned Telemetry Stats Bar */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-5 border-t border-[var(--border-subtle)] max-w-xl">
              <div className="card-level-1 p-3.5 sm:p-4">
                <span className="text-xl sm:text-2xl font-extrabold text-cyan-400 block leading-none tabular-nums">
                  {allCars.length}+
                </span>
                <span className="type-meta text-slate-400 mt-1.5 block">Verified Models</span>
              </div>
              <div className="card-level-1 p-3.5 sm:p-4">
                <span className="text-xl sm:text-2xl font-extrabold text-emerald-400 block leading-none tabular-nums">
                  {brandsWithCounts.length}
                </span>
                <span className="type-meta text-slate-400 mt-1.5 block">Car Brands</span>
              </div>
              <div className="card-level-1 p-3.5 sm:p-4">
                <span className="text-xl sm:text-2xl font-extrabold text-amber-400 block leading-none">
                  3/5/7 Yr
                </span>
                <span className="type-meta text-slate-400 mt-1.5 block">TCO & EMI Models</span>
              </div>
            </div>
          </div>

          {/* Right Column: Prominent Recommendation Preview Card */}
          <div className="lg:col-span-5">
            <div className="card-level-3 p-4 sm:p-6 space-y-4">
              {/* Theme-aware Match Header */}
              <div className="card-level-1 flex items-center justify-between gap-3 p-3.5">
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    <Sparkles className="w-3 h-3" /> Top Lifestyle Match
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-extrabold text-emerald-400 tabular-nums">94%</span>
                    <span className="type-meta text-slate-400">DriveIQ Score</span>
                  </div>
                </div>
                <ScoreRing score={94} size={58} strokeWidth={5} color="#10B981" />
              </div>

              {/* Standardized 16:10 Studio Image Stage */}
              <Link
                to={heroCar.canonicalRoute || `/cars/${heroCar.id}`}
                className="block w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[#080D18] group"
              >
                <VehicleImage
                  src={heroCar.images.hero || heroCar.image}
                  alt={heroCar.name}
                  objectFit="contain"
                  loading="eager"
                  className="group-hover:scale-[1.03]"
                />
              </Link>

              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <span className="type-meta font-semibold text-cyan-400 uppercase tracking-wider block">
                    {heroCar.brand}
                  </span>
                  <h2 className="type-card text-white truncate">{heroCar.name}</h2>
                  <p className="type-meta text-emerald-400 font-semibold mt-0.5 tabular-nums">
                    ₹{heroCar.startingPriceLakhs}L – ₹{heroCar.maxPriceLakhs}L • {heroCar.fuelTypes.join(' / ')}
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-400 type-meta font-semibold shrink-0 tabular-nums">
                  {heroCar.ncapRating}★ NCAP
                </span>
              </div>

              {/* Theme-aware Feature Summary */}
              <div className="card-level-1 p-3.5 text-[13px] text-slate-300 space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Fits ₹{Math.round(heroCar.startingPriceLakhs + 4)}L target & city/highway split</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>~₹{(heroCar.annualMaintenanceEstRs / 1000).toFixed(1)}k/yr service • {heroCar.resaleValue5YrPercent}% 5-yr resale</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>{heroCar.safetyScore}/100 safety score • {heroCar.groundClearanceMm}mm clearance</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openTestDriveModal(heroCar.id, heroCar.name)}
                  className="btn-driveiq btn-driveiq-primary w-full"
                >
                  Book Test Drive
                </button>
                <Link
                  to={heroCar.canonicalRoute || `/cars/${heroCar.id}`}
                  className="btn-driveiq btn-driveiq-secondary w-full"
                >
                  Full Specs <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SMART VEHICLE DISCOVERY */}
      <section className="driveiq-container">
        <div className="card-level-3 p-4 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="type-meta uppercase tracking-wider text-cyan-400 font-semibold">
                Smart Vehicle Discovery
              </span>
              <h2 className="type-section text-white mt-1">Browse by Segment, Fuel & Budget</h2>
            </div>
            <Link
              to="/cars"
              className="btn-driveiq btn-driveiq-ghost btn-driveiq-sm text-cyan-400 w-fit px-2"
            >
              Open Full Catalog ({allCars.length}) <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {discoveryPills.map(pill => (
              <Link
                key={pill.label}
                to={pill.to}
                className="card-level-1 min-h-[48px] px-3.5 py-2.5 flex items-center justify-between gap-2 text-[13px] font-semibold text-slate-200 hover:text-cyan-400 hover:border-cyan-500/40 group transition-colors"
              >
                <span className="truncate">{pill.label}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-cyan-400 shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2B. RECENTLY LAUNCHED CARS IN INDIA */}
      {recentLaunches.length > 0 && (
        <section className="driveiq-container space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 type-meta uppercase tracking-wider text-emerald-400 font-semibold">
                <Sparkles className="w-3.5 h-3.5" /> Latest Indian Market Updates
              </span>
              <h2 className="type-section text-white">Recently Launched Cars in India</h2>
              <p className="type-body text-slate-400">
                Confirmed new models, facelifts, and electric vehicles tracked with verified launch status.
              </p>
            </div>
            <Link
              to="/launches"
              className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm shrink-0"
            >
              View All Launches <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 items-stretch">
            {recentLaunches.map(car => (
              <VehicleCard key={`launch-${car.id}`} vehicle={car} />
            ))}
          </div>
        </section>
      )}

      {/* 2C. EXPLORE CARS BY MANUFACTURER */}
      <section className="driveiq-container">
        <div className="card-level-3 p-4 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 type-meta uppercase tracking-wider text-cyan-400 font-semibold">
                <Building2 className="w-3.5 h-3.5" /> Brand Directory
              </span>
              <h2 className="type-section text-white mt-1">Explore Cars by Manufacturer</h2>
              <p className="type-body text-slate-400 mt-1">
                Pick a manufacturer to view its complete India lineup, categories, and price range.
              </p>
            </div>
            <Link
              to="/manufacturers"
              className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm shrink-0 w-fit"
            >
              All {brandsWithCounts.length} Brands <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {showcaseBrands.map(({ brand, modelCount }) => (
              <Link
                key={brand.id}
                to={`/manufacturers/${brand.slug}`}
                className="card-level-1 p-3.5 flex flex-col items-center text-center gap-2.5 hover:border-cyan-500/40 group transition-colors min-h-[108px] justify-center"
              >
                <BrandLogo brand={brand} size="md" />
                <div className="min-w-0 w-full">
                  <span className="text-[13px] font-bold text-white group-hover:text-cyan-400 transition-colors block truncate">
                    {brand.name}
                  </span>
                  <span className="text-[11px] text-slate-400 tabular-nums block mt-0.5">
                    {modelCount > 0 ? `${modelCount} ${modelCount === 1 ? 'Model' : 'Models'}` : 'Directory'}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED VEHICLE CARDS */}
      <section className="driveiq-container space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="type-meta uppercase tracking-wider text-cyan-400 font-semibold">
              Curated Indian Market Lineup
            </span>
            <h2 className="type-section text-white">Featured Vehicles in DriveIQ</h2>
            <p className="type-body text-slate-400">
              Compare ex-showroom pricing, fuel efficiency, safety scores, and transmissions.
            </p>
          </div>
          <Link
            to="/cars"
            className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm shrink-0"
          >
            View All ({allCars.length}) <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 items-stretch">
          {displayFeatured.map(car => (
            <VehicleCard key={car.id} vehicle={car} />
          ))}
        </div>
      </section>

      {/* 4. INTELLIGENT RECOMMENDATION ENGINE */}
      <section className="driveiq-container space-y-6">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="type-meta uppercase tracking-wider text-emerald-400 font-semibold">
            Multi-Factor Decision Engine
          </span>
          <h2 className="type-section text-white">How DriveIQ Recommends Your Car</h2>
          <p className="type-body text-slate-400">
            Instead of unranked dealer listings, DriveIQ scores every vehicle against your real-world driving needs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {[
            {
              step: '01',
              title: 'Lifestyle & Category',
              desc: 'Set target budget, preferred body categories, monthly kilometres, and city/highway split.',
              icon: Sliders
            },
            {
              step: '02',
              title: 'Must-Have Features',
              desc: 'Prioritize ADAS, sunroof, 360° camera, ventilated seats, and 6+ airbags.',
              icon: Sparkles
            },
            {
              step: '03',
              title: 'Explainable Scoring',
              desc: 'Real dataset scoring outputs transparent 0–100% match scores with pros & trade-offs.',
              icon: Cpu
            },
            {
              step: '04',
              title: 'Ownership Verdict',
              desc: 'Inspect estimated 5-year ownership costs, EMI breakdown, and exact trim recommendation.',
              icon: Calculator
            }
          ].map(item => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="card-level-2 p-4 sm:p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="type-meta font-bold text-cyan-400 tabular-nums">{item.step}</span>
                  <div className="p-2 rounded-xl card-level-1 text-cyan-400">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="type-card text-white">{item.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="card-level-3 p-4 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 text-left">
            <span className="inline-block px-2.5 py-1 rounded-md text-[11px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 uppercase tracking-wider">
              Recommendation Wizard
            </span>
            <h3 className="type-section text-white">Ready to see your top 5 matches?</h3>
            <p className="type-body text-slate-400 max-w-xl">
              Launch the interactive Find My Car wizard to generate personalized rankings with explainable match percentages and 5-year cost estimates.
            </p>
          </div>
          <Link to="/find-my-car" className="btn-driveiq btn-driveiq-primary w-full md:w-auto shrink-0">
            Launch Find My Car <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 5. VEHICLE COMPARISON PREVIEW */}
      {comparePreviewCars.length >= 2 && (
        <section className="driveiq-container space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="type-meta uppercase tracking-wider text-cyan-400 font-semibold">
                Head-to-Head Matrix
              </span>
              <h2 className="type-section text-white">Side-by-Side Comparison Preview</h2>
              <p className="type-body text-slate-400">
                Evaluate real pricing, NCAP safety, boot capacity, and maintenance costs side-by-side.
              </p>
            </div>
            <Link to="/compare" className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm w-fit shrink-0">
              <GitCompare className="w-4 h-4 text-cyan-400" /> Open 3-Car Compare <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="card-level-3 overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#0D1422] border-b border-[var(--border-subtle)]">
                  <th className="p-4 sm:p-5 type-meta font-semibold text-slate-400 uppercase tracking-wider min-w-[160px]">
                    Metric
                  </th>
                  {comparePreviewCars.map(car => (
                    <th key={car.id} className="p-4 sm:p-5 font-bold text-white text-[15px] min-w-[170px]">
                      <span className="type-meta text-cyan-400 block uppercase font-semibold">{car.brand}</span>
                      {car.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)] tabular-nums">
                <tr>
                  <td className="p-4 sm:p-5 text-slate-400 font-medium">Ex-Showroom Price</td>
                  {comparePreviewCars.map(car => (
                    <td key={car.id} className="p-4 sm:p-5 text-emerald-400 font-semibold">
                      ₹{car.startingPriceLakhs}L – ₹{car.maxPriceLakhs}L
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 text-slate-400 font-medium">Safety Score</td>
                  {comparePreviewCars.map(car => (
                    <td key={car.id} className="p-4 sm:p-5 text-blue-400 font-semibold">
                      {car.safetyScore}/100 ({car.ncapRating}★)
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 text-slate-400 font-medium">Boot Space</td>
                  {comparePreviewCars.map(car => (
                    <td key={car.id} className="p-4 sm:p-5 text-white">{car.bootSpaceLiters} Liters</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 text-slate-400 font-medium">Est. Annual Service</td>
                  {comparePreviewCars.map(car => (
                    <td key={car.id} className="p-4 sm:p-5 text-cyan-400">
                      ~₹{car.annualMaintenanceEstRs.toLocaleString('en-IN')}/yr
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* 6. AUTOMOTIVE CALCULATOR SUITE */}
      <section className="driveiq-container space-y-6">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="type-meta uppercase tracking-wider text-amber-400 font-semibold">
            Financial & Safety Analytics
          </span>
          <h2 className="type-section text-white">Automotive Intelligence Calculators</h2>
          <p className="type-body text-slate-400">
            Interactive tools built around real Indian ownership economics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {[
            {
              to: '/ownership',
              title: 'Ownership Cost (TCO)',
              desc: 'Model 3, 5, and 7-year total ownership cost including fuel, maintenance, insurance, taxes, and resale value.',
              icon: Calculator,
              tone: 'bg-emerald-500/10 text-emerald-400'
            },
            {
              to: '/finance',
              title: 'Finance Studio & EMI',
              desc: 'Calculate monthly loan EMIs, down payment ratios, total interest cost, and income affordability status.',
              icon: DollarSign,
              tone: 'bg-amber-500/10 text-amber-400'
            },
            {
              to: '/safety',
              title: 'Safety Intelligence',
              desc: 'Explore Global NCAP & Bharat NCAP ratings, standard airbags, ESC, and Level-2 ADAS availability.',
              icon: ShieldCheck,
              tone: 'bg-blue-500/10 text-blue-400'
            },
            {
              to: '/ev',
              title: 'EV Range & Savings Hub',
              desc: 'Compare electric vs petrol running expenses over 1, 3, and 5 years based on your monthly kilometres.',
              icon: Zap,
              tone: 'bg-cyan-500/10 text-cyan-400'
            },
            {
              to: '/resale',
              title: '7-Year Resale Predictor',
              desc: 'Visualize projected 7-year value retention curves adjusted for annual mileage and vehicle condition.',
              icon: TrendingUp,
              tone: 'bg-cyan-500/10 text-cyan-400'
            },
            {
              to: '/used',
              title: 'New vs Used Verdict',
              desc: 'Compare upfront savings, 5-year depreciation, warranty peace of mind, and maintenance trade-offs.',
              icon: Car,
              tone: 'bg-blue-500/10 text-blue-400'
            }
          ].map(tool => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.to}
                to={tool.to}
                className="card-level-2 p-4 sm:p-6 space-y-3 group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${tool.tone}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="type-card text-white group-hover:text-cyan-400 transition-colors">
                    {tool.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{tool.desc}</p>
                </div>
                <span className="type-meta font-semibold text-cyan-400 inline-flex items-center gap-1 pt-2">
                  Open Tool <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 7. AI ADVISOR INTRODUCTION */}
      <section className="driveiq-container">
        <div className="card-level-3 p-4 sm:p-6 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#2563EB] text-white flex items-center justify-center shrink-0">
                <Bot className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="type-meta uppercase tracking-wider text-cyan-400 font-semibold">
                  DriveIQ AI Car Advisor
                </span>
                <h2 className="type-section text-white">Ask Any Car Buying Question Instantly</h2>
                <p className="type-body text-slate-400 max-w-2xl">
                  Get instant comparisons, EV viability breakdowns, and trim recommendations backed by the DriveIQ database.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsAIAdvisorOpen(true)}
              className="btn-driveiq btn-driveiq-primary w-full md:w-auto shrink-0"
            >
              Launch AI Assistant <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-4 border-t border-[var(--border-subtle)]">
            {aiQuickPrompts.map(prompt => (
              <button
                type="button"
                key={prompt}
                onClick={() => openAIAdvisorWithPrompt(prompt)}
                className="min-h-[44px] px-4 py-2 rounded-xl text-[13px] font-medium card-level-1 text-slate-200 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors text-left cursor-pointer"
              >
                “{prompt}”
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
