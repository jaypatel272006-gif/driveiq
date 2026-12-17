import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { CARS_DATA } from '../data/cars';
import { ScoreRing } from '../components/ui/ScoreRing';
import { VehicleImage } from '../components/ui/VehicleImage';
import { VehicleCard } from '../components/ui/VehicleCard';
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
  Radar,
  TrendingUp
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { openAIAdvisorWithPrompt, setIsAIAdvisorOpen, openTestDriveModal } = useApp();

  const heroCar = CARS_DATA.find(c => c.id === 'model-creta') || CARS_DATA[0];
  const featuredCars = [
    CARS_DATA.find(c => c.id === 'model-creta'),
    CARS_DATA.find(c => c.id === 'model-nexon-ev'),
    CARS_DATA.find(c => c.id === 'model-xuv700'),
    CARS_DATA.find(c => c.id === 'model-swift'),
    CARS_DATA.find(c => c.id === 'model-seltos'),
    CARS_DATA.find(c => c.id === 'model-grand-vitara')
  ].filter(Boolean) as typeof CARS_DATA;

  const displayFeatured = featuredCars.length >= 6 ? featuredCars : CARS_DATA.slice(0, 6);

  const comparePreviewCars = [
    CARS_DATA.find(c => c.id === 'model-creta'),
    CARS_DATA.find(c => c.id === 'model-seltos'),
    CARS_DATA.find(c => c.id === 'model-grand-vitara')
  ].filter(Boolean) as typeof CARS_DATA;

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
    <div className="space-y-14 pb-16">
      
      {/* 1. COMPACT CINEMATIC HERO SECTION */}
      <section className="relative pt-6 sm:pt-8 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(6,182,212,0.13)_0%,rgba(59,130,246,0.05)_38%,rgba(5,7,13,0)_72%)] pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(to right, #06b6d4 1px, transparent 1px), linear-gradient(to bottom, #06b6d4 1px, transparent 1px)`,
            backgroundSize: '44px 44px'
          }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
          
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-5 text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[11px] font-tech-mono uppercase tracking-widest">
              <Radar className="w-3.5 h-3.5 animate-pulse" />
              DRIVEIQ • AUTOMOTIVE INTELLIGENCE OS
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-black text-white tracking-tight leading-[1.06]">
              Don't Just Compare Cars.{' '}
              <span className="text-gradient-cyan block sm:inline">Find Your Car.</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              DriveIQ goes beyond generic specification tables. Our multi-factor intelligence engine evaluates real vehicle specs, running costs, safety ratings, and your daily commute to pinpoint the right car and exact trim.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/find-my-car"
                className="btn-driveiq btn-driveiq-primary px-7 py-3.5 rounded-xl text-sm font-extrabold flex items-center gap-2 shadow-xl shadow-cyan-500/25"
              >
                <Sliders className="w-4 h-4" /> Find My Car <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/cars"
                className="btn-driveiq btn-driveiq-secondary px-6 py-3.5 rounded-xl text-sm font-bold flex items-center gap-2"
              >
                <Compass className="w-4 h-4 text-cyan-400" /> Explore Vehicles
              </Link>

              <Link
                to="/compare"
                className="btn-driveiq btn-driveiq-secondary px-6 py-3.5 rounded-xl text-sm font-bold flex items-center gap-2"
              >
                <GitCompare className="w-4 h-4 text-emerald-400" /> Compare Vehicles
              </Link>
            </div>

            {/* Aligned Telemetry Stats Bar */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10 max-w-xl font-tech-mono">
              <div className="p-3 rounded-xl bg-white/[0.025] border border-white/5">
                <span className="text-xl sm:text-2xl font-black text-cyan-400 block leading-none">{CARS_DATA.length}+</span>
                <span className="text-[11px] text-slate-400 mt-1 block">Verified Models</span>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.025] border border-white/5">
                <span className="text-xl sm:text-2xl font-black text-emerald-400 block leading-none">7-Step</span>
                <span className="text-[11px] text-slate-400 mt-1 block">Match Algorithm</span>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.025] border border-white/5">
                <span className="text-xl sm:text-2xl font-black text-amber-400 block leading-none">3/5/7 Yr</span>
                <span className="text-[11px] text-slate-400 mt-1 block">TCO & EMI Models</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Prominent Recommendation Preview Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="absolute -inset-1.5 bg-gradient-to-tr from-cyan-500/20 via-blue-600/15 to-emerald-500/15 rounded-3xl blur-2xl opacity-55 pointer-events-none" />

            <div className="card-level-3 p-5 sm:p-6 space-y-4 relative z-10">
              {/* Prominent Match Header */}
              <div className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#05070D]/80 border border-emerald-500/25">
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/35">
                    <Sparkles className="w-3 h-3" /> TOP LIFESTYLE MATCH
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-emerald-400 font-tech-mono">94%</span>
                    <span className="text-[11px] text-slate-400 font-tech-mono">DriveIQ Score</span>
                  </div>
                </div>
                <ScoreRing score={94} size={62} strokeWidth={6} color="#10b981" />
              </div>

              {/* Standardized 16:10 Dark Studio Image Stage */}
              <Link
                to={heroCar.canonicalRoute || `/cars/${heroCar.id}`}
                className="block w-full aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 shadow-xl bg-[#05070D] group"
              >
                <VehicleImage
                  src={heroCar.images.hero || heroCar.image}
                  alt={heroCar.name}
                  objectFit="contain"
                  loading="eager"
                  className="group-hover:scale-[1.04]"
                />
              </Link>

              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-widest font-mono">
                    {heroCar.brand}
                  </span>
                  <h2 className="text-xl font-extrabold text-white">{heroCar.name}</h2>
                  <p className="text-xs text-emerald-400 font-bold font-tech-mono mt-0.5">
                    ₹{heroCar.startingPriceLakhs}L – ₹{heroCar.maxPriceLakhs}L • {heroCar.fuelTypes.join(' / ')}
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[11px] font-mono font-bold shrink-0">
                  {heroCar.ncapRating}★ NCAP
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[#05070D]/90 border border-white/10 text-xs text-slate-300 space-y-1.5 font-tech-mono">
                <div className="flex items-center gap-1.5 text-emerald-400">
                  <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>Fits ₹{Math.round(heroCar.startingPriceLakhs + 4)}L target & city/highway split</span>
                </div>
                <div className="flex items-center gap-1.5 text-cyan-400">
                  <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>~₹{(heroCar.annualMaintenanceEstRs / 1000).toFixed(1)}k/yr service • {heroCar.resaleValue5YrPercent}% 5-yr resale</span>
                </div>
                <div className="flex items-center gap-1.5 text-blue-400">
                  <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{heroCar.safetyScore}/100 safety score • {heroCar.groundClearanceMm}mm clearance</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-0.5">
                <button
                  onClick={() => openTestDriveModal(heroCar.id, heroCar.name)}
                  className="btn-driveiq btn-driveiq-primary py-2.5 text-xs"
                >
                  Book Test Drive
                </button>
                <Link
                  to={heroCar.canonicalRoute || `/cars/${heroCar.id}`}
                  className="btn-driveiq btn-driveiq-secondary py-2.5 text-xs text-center"
                >
                  Full Specs →
                </Link>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 2. SMART VEHICLE DISCOVERY SECTION (IMMEDIATELY VISIBLE BELOW HERO) */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.35 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="glass-panel p-5 sm:p-7 rounded-3xl border border-white/10 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold">
                Smart Vehicle Discovery
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white mt-0.5">Browse by Segment, Fuel & Budget</h2>
            </div>
            <Link to="/cars" className="text-xs font-mono font-bold text-cyan-400 hover:underline flex items-center gap-1">
              Open Full Catalog ({CARS_DATA.length}) <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {discoveryPills.map(pill => (
              <Link
                key={pill.label}
                to={pill.to}
                className="card-level-1 p-3 rounded-xl flex items-center justify-between gap-2 text-xs font-bold text-slate-200 hover:text-cyan-300 hover:border-cyan-500/40 group transition-all"
              >
                <span className="truncate">{pill.label}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 3. FEATURED VEHICLE CARDS */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.4 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold">
              Curated Indian Market Lineup
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-0.5">Featured Vehicles in DriveIQ</h2>
            <p className="text-xs text-slate-400">Compare real ex-showroom pricing, fuel efficiency, safety scores, and transmissions.</p>
          </div>
          <Link to="/cars" className="text-xs font-bold text-cyan-400 hover:underline flex items-center gap-1 font-tech-mono">
            View All Vehicles ({CARS_DATA.length}) <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {displayFeatured.map(car => (
            <VehicleCard key={car.id} vehicle={car} />
          ))}
        </div>
      </motion.section>

      {/* 4. INTELLIGENT VEHICLE RECOMMENDATION ENGINE */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.4 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6"
      >
        <div className="text-center space-y-1.5">
          <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold">
            Multi-Factor Decision Engine
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">How DriveIQ Recommends Your Car</h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
            Instead of unranked dealer listings, DriveIQ scores every vehicle against your real-world driving needs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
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
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="card-level-2 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-tech-mono font-bold text-cyan-400">{item.step}</span>
                  <div className="p-2 rounded-xl bg-white/5 text-cyan-400">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="card-level-3 p-6 sm:p-8 border border-cyan-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-left">
            <span className="px-3 py-1 rounded-full text-[10px] font-tech-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 uppercase tracking-widest">
              RECOMMENDATION WIZARD
            </span>
            <h3 className="text-2xl font-bold text-white">Ready to see your top 5 matches?</h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Launch the interactive Find My Car wizard to generate personalized vehicle rankings with explainable match percentages and 5-year cost estimates.
            </p>
          </div>
          <Link
            to="/find-my-car"
            className="btn-driveiq btn-driveiq-primary px-7 py-3.5 rounded-xl text-sm font-bold shrink-0 flex items-center gap-2"
          >
            Launch Find My Car <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </motion.section>

      {/* 5. VEHICLE COMPARISON PREVIEW */}
      {comparePreviewCars.length >= 2 && (
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.4 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold">
                Head-to-Head Matrix
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-0.5">Side-by-Side Comparison Preview</h2>
              <p className="text-xs text-slate-400">Evaluate real pricing, NCAP safety, boot capacity, and maintenance costs side-by-side.</p>
            </div>
            <Link to="/compare" className="btn-driveiq btn-driveiq-secondary text-xs flex items-center gap-1.5 w-fit">
              <GitCompare className="w-4 h-4 text-cyan-400" /> Open Full 3-Car Compare →
            </Link>
          </div>

          <div className="glass-panel rounded-3xl border border-slate-800 overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-950/70 border-b border-slate-800">
                  <th className="p-4 font-mono text-slate-400 uppercase tracking-wider w-44">Metric</th>
                  {comparePreviewCars.map(car => (
                    <th key={car.id} className="p-4 font-bold text-white text-sm min-w-[170px]">
                      <span className="text-[10px] text-cyan-400 font-mono block uppercase">{car.brand}</span>
                      {car.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono">
                <tr>
                  <td className="p-4 text-slate-400 font-sans font-bold">Ex-Showroom Price</td>
                  {comparePreviewCars.map(car => (
                    <td key={car.id} className="p-4 text-emerald-400 font-bold">
                      ₹{car.startingPriceLakhs}L – ₹{car.maxPriceLakhs}L
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 text-slate-400 font-sans font-bold">Safety Score</td>
                  {comparePreviewCars.map(car => (
                    <td key={car.id} className="p-4 text-blue-400 font-bold">
                      {car.safetyScore}/100 ({car.ncapRating}★)
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 text-slate-400 font-sans font-bold">Boot Space</td>
                  {comparePreviewCars.map(car => (
                    <td key={car.id} className="p-4 text-white">{car.bootSpaceLiters} Liters</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 text-slate-400 font-sans font-bold">Est. Annual Service</td>
                  {comparePreviewCars.map(car => (
                    <td key={car.id} className="p-4 text-cyan-400">~₹{car.annualMaintenanceEstRs.toLocaleString()}/yr</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </motion.section>
      )}

      {/* 6. AUTOMOTIVE CALCULATOR SUITE */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.4 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6"
      >
        <div className="text-center space-y-1.5">
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold">
            Financial & Safety Analytics
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Automotive Intelligence Calculators</h2>
          <p className="text-xs sm:text-sm text-slate-400">Interactive tools built around real Indian ownership economics.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <Link to="/ownership" className="card-level-2 p-5 space-y-3 hover:border-emerald-500/40 group">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 w-fit">
              <Calculator className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors">Ownership Cost (TCO)</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Model 3, 5, and 7-year total ownership cost including fuel, maintenance, insurance, taxes, and resale value.
            </p>
          </Link>

          <Link to="/finance" className="card-level-2 p-5 space-y-3 hover:border-amber-500/40 group">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 w-fit">
              <DollarSign className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">Finance Studio & EMI</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Calculate monthly loan EMIs, down payment ratios, total interest cost, and income affordability status.
            </p>
          </Link>

          <Link to="/safety" className="card-level-2 p-5 space-y-3 hover:border-blue-500/40 group">
            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 w-fit">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors">Safety Intelligence</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Explore Global NCAP & Bharat NCAP ratings, standard airbags, ESC, and Level-2 ADAS availability.
            </p>
          </Link>

          <Link to="/ev" className="card-level-2 p-5 space-y-3 hover:border-cyan-500/40 group">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 w-fit">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors">EV Range & Savings Hub</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Compare electric vs petrol running expenses over 1, 3, and 5 years based on your monthly kilometres.
            </p>
          </Link>

          <Link to="/resale" className="card-level-2 p-5 space-y-3 hover:border-cyan-500/40 group">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 w-fit">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors">7-Year Resale Predictor</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Visualize projected 7-year value retention curves adjusted for annual mileage and vehicle condition.
            </p>
          </Link>

          <Link to="/used" className="card-level-2 p-5 space-y-3 hover:border-purple-500/40 group">
            <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 w-fit">
              <Car className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white group-hover:text-purple-400 transition-colors">New vs Used Verdict</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Compare upfront savings, 5-year depreciation, warranty peace of mind, and maintenance trade-offs.
            </p>
          </Link>
        </div>
      </motion.section>

      {/* 7. AI ADVISOR INTRODUCTION */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="card-level-3 p-6 sm:p-8 border border-cyan-500/30 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/40 shrink-0">
                <Bot className="w-6 h-6 animate-pulse" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold">
                  DriveIQ AI Car Advisor
                </span>
                <h2 className="text-2xl font-bold text-white">Ask Any Car Buying Question Instantly</h2>
                <p className="text-xs text-slate-400 max-w-2xl">
                  Get instant comparisons, EV viability breakdowns, and trim recommendations backed by the DriveIQ database. Click any prompt below or open the advisor chat:
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsAIAdvisorOpen(true)}
              className="btn-driveiq btn-driveiq-primary px-6 py-3 text-xs shrink-0"
            >
              Launch AI Chat Assistant →
            </button>
          </div>

          <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10">
            {aiQuickPrompts.map(prompt => (
              <button
                key={prompt}
                onClick={() => openAIAdvisorWithPrompt(prompt)}
                className="px-3.5 py-2 rounded-xl text-xs font-medium bg-[#080C14] border border-white/10 text-cyan-300 hover:border-cyan-500/40 hover:bg-cyan-950/40 transition-all text-left"
              >
                “{prompt}”
              </button>
            ))}
          </div>
        </div>
      </motion.section>

    </div>
  );
};
