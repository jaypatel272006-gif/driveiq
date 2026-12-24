import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllUIVehicles } from '../services/dataAdapter';
import { useRegistryVersion } from '../hooks/useRegistryVersion';
import { useApp } from '../context/AppContext';
import { VehicleImage } from '../components/ui/VehicleImage';
import { LaunchCategory } from '../types/database';
import {
  Sparkles,
  Calendar,
  Zap,
  RefreshCw,
  Clock,
  Archive,
  Shield,
  ArrowRight,
  ExternalLink,
  GitCompare,
  Bookmark,
  CheckCircle2,
  Info
} from 'lucide-react';

type TabKey =
  | 'recently_launched'
  | 'upcoming'
  | 'newly_updated'
  | 'facelift'
  | 'new_ev'
  | 'discontinued';

const TABS: { key: TabKey; label: string; shortLabel: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: 'recently_launched', label: 'Recently Launched', shortLabel: 'Recent', icon: Sparkles },
  { key: 'upcoming', label: 'Upcoming Cars', shortLabel: 'Upcoming', icon: Clock },
  { key: 'newly_updated', label: 'Newly Updated Models', shortLabel: 'Updated', icon: RefreshCw },
  { key: 'facelift', label: 'Facelift Models', shortLabel: 'Facelifts', icon: RefreshCw },
  { key: 'new_ev', label: 'New Electric Vehicles', shortLabel: 'New EVs', icon: Zap },
  { key: 'discontinued', label: 'Discontinued Models', shortLabel: 'Discontinued', icon: Archive }
];

function formatLaunchDate(dateStr?: string, modelYear?: number): string {
  if (dateStr && /^\d{4}-\d{2}/.test(dateStr)) {
    const [yr, mo] = dateStr.split('-');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const mName = months[Number(mo) - 1];
    if (mName) return `${mName} ${yr}`;
  }
  return modelYear ? `MY ${modelYear}` : 'Date Pending';
}

export const RecentlyLaunchedPage: React.FC = () => {
  const registryVersion = useRegistryVersion();
  const { toggleCompare, isInCompare, toggleShortlist, isShortlisted } = useApp();
  const [activeTab, setActiveTab] = useState<TabKey>('recently_launched');

  const allVehicles = useMemo(() => {
    void registryVersion;
    return getAllUIVehicles();
  }, [registryVersion]);

  const countsByTab = useMemo(() => {
    const counts: Record<TabKey, number> = {
      recently_launched: 0,
      upcoming: 0,
      newly_updated: 0,
      facelift: 0,
      new_ev: 0,
      discontinued: 0
    };
    allVehicles.forEach(v => {
      const cat = v.launchCategory as LaunchCategory | undefined;
      if (cat && cat in counts) counts[cat as TabKey]++;
      if (v.marketStatus === 'upcoming' && cat !== 'upcoming') counts.upcoming++;
      if (v.marketStatus === 'discontinued' && cat !== 'discontinued') counts.discontinued++;
      if (v.fuelTypes.includes('Electric') && cat !== 'new_ev' && v.marketStatus === 'current') {
        counts.new_ev++;
      }
    });
    return counts;
  }, [allVehicles]);

  const visibleVehicles = useMemo(() => {
    const filtered = allVehicles.filter(v => {
      if (activeTab === 'upcoming') return v.launchCategory === 'upcoming' || v.marketStatus === 'upcoming';
      if (activeTab === 'discontinued') return v.launchCategory === 'discontinued' || v.marketStatus === 'discontinued';
      if (activeTab === 'new_ev') return v.launchCategory === 'new_ev' || (v.fuelTypes.includes('Electric') && v.marketStatus === 'current');
      return v.launchCategory === activeTab;
    });

    return filtered.sort((a, b) => {
      const da = a.launchDate || `${a.modelYear || 0}-00`;
      const db = b.launchDate || `${b.modelYear || 0}-00`;
      return db.localeCompare(da);
    });
  }, [allVehicles, activeTab]);

  return (
    <div className="driveiq-page">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 type-meta font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> India Market Launch Tracker
          </div>
          <h1 className="type-hero text-white">Recently Launched Cars in India</h1>
          <p className="type-body text-slate-400">
            Confirmed launches, facelifts, electric vehicles, and discontinued models. Speculative rumours are excluded — unconfirmed day-of-month dates are left blank until officially announced.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link to="/manufacturers" className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm">
            Browse by Manufacturer
          </Link>
          <Link to="/admin" className="btn-driveiq btn-driveiq-primary btn-driveiq-sm">
            Update Registry (Admin)
          </Link>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex lg:flex-wrap gap-2 overflow-x-auto lg:overflow-visible no-scrollbar pb-1" role="tablist" aria-label="Launch Categories">
        {TABS.map(tab => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.key)}
              className={`min-h-[44px] px-3.5 rounded-xl border text-[13px] font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                active
                  ? 'bg-[#2563EB] border-blue-400 text-white shadow-sm'
                  : 'card-level-1 text-slate-300 hover:border-cyan-400/50 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.shortLabel}</span>
              <span
                className={`px-1.5 py-0.5 rounded-md text-[11px] font-bold tabular-nums ${
                  active ? 'bg-white/20 text-white' : 'bg-slate-500/15 text-slate-400'
                }`}
              >
                {countsByTab[tab.key]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Vehicles Grid */}
      {visibleVehicles.length === 0 ? (
        <div className="card-level-3 p-10 text-center space-y-3">
          <Info className="w-9 h-9 text-cyan-400 mx-auto" />
          <h2 className="type-card text-white">No Officially Confirmed Entries Yet</h2>
          <p className="type-body text-slate-400 max-w-md mx-auto">
            {activeTab === 'upcoming'
              ? 'We do not display unverified rumours or speculative launch dates. Add an officially announced upcoming car anytime from the Admin Portal.'
              : 'No vehicles are currently listed under this category.'}
          </p>
          <div className="pt-2">
            <Link to="/admin" className="btn-driveiq btn-driveiq-primary btn-driveiq-sm">
              Add Officially Announced Car →
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleVehicles.map(v => {
            const isEV = v.fuelTypes.includes('Electric');
            const leadVar = v.variants[0];
            const topVar = v.variants[v.variants.length - 1] || leadVar;
            const peakPower = Math.max(...v.variants.map(vr => vr.powerBhp));
            const peakTorque = Math.max(...v.variants.map(vr => vr.torqueNm));
            const peakEff = Math.max(...v.variants.map(vr => vr.mileageKmpl));
            const saved = isShortlisted(v.id);
            const compared = isInCompare(v.id);
            const targetRoute = v.canonicalRoute || `/cars/${v.id}`;

            const statusBadgeClass =
              v.launchStatusLabel === 'Discontinued'
                ? 'bg-red-500/15 text-red-400 border-red-500/30'
                : v.launchStatusLabel === 'Officially Announced' || v.launchStatusLabel === 'Expected'
                ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
                : 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';

            return (
              <article key={v.id} className="card-level-2 overflow-hidden flex flex-col">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#080D18]">
                  <Link to={targetRoute} className="block w-full h-full">
                    <VehicleImage src={v.images.hero || v.image} alt={v.name} loading="lazy" />
                  </Link>
                  <span className="stage-chip absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 tabular-nums">
                    <Calendar className="w-3 h-3" />
                    {formatLaunchDate(v.launchDate, v.modelYear)}
                  </span>
                  <div className="absolute top-3 right-3 flex gap-1.5">
                    <button
                      type="button"
                      aria-pressed={saved}
                      aria-label={saved ? `Remove ${v.name} from Garage` : `Save ${v.name} to Garage`}
                      onClick={() => toggleShortlist(v.id)}
                      className={`stage-icon-btn ${saved ? 'stage-icon-btn-saved' : 'stage-icon-btn-idle'}`}
                    >
                      <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      type="button"
                      aria-pressed={compared}
                      aria-label={compared ? `Remove ${v.name} from Compare` : `Add ${v.name} to Compare`}
                      onClick={() => toggleCompare(v.id)}
                      className={`stage-icon-btn ${compared ? 'stage-icon-btn-compared' : 'stage-icon-btn-idle'}`}
                    >
                      <GitCompare className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="p-4 sm:p-5 flex-1 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`px-2 py-0.5 rounded-md border text-[11px] font-semibold ${statusBadgeClass}`}>
                      {v.launchStatusLabel || 'Officially Launched'}
                    </span>
                    <span className="text-[11px] font-medium text-emerald-400 inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {v.verificationStatus === 'officially_verified' ? 'Officially Verified' : 'Third-Party Reported'}
                    </span>
                  </div>

                  <div>
                    <Link
                      to={`/manufacturers/${v.brandSlug || ''}`}
                      className="type-meta font-semibold uppercase tracking-wider text-cyan-400 hover:underline"
                    >
                      {v.brand}
                    </Link>
                    <h2 className="type-card text-white">
                      <Link to={targetRoute} className="hover:text-cyan-400 transition-colors">
                        {v.name.replace(new RegExp(`^${v.brand}\\s+`, 'i'), '')}
                      </Link>
                    </h2>
                    {v.generation && (
                      <span className="text-[12px] text-slate-400">{v.generation}</span>
                    )}
                    <p className="text-[15px] font-bold text-emerald-400 tabular-nums mt-1">
                      ₹{v.startingPriceLakhs}L – ₹{v.maxPriceLakhs}L
                      <span className="text-[12px] font-normal text-slate-400 ml-1.5">Ex-showroom</span>
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[12px] tabular-nums">
                    <div className="card-level-1 p-2.5">
                      <span className="text-slate-400 block text-[11px]">Power / Torque</span>
                      <span className="text-white font-semibold">{peakPower} PS / {peakTorque} Nm</span>
                    </div>
                    <div className="card-level-1 p-2.5">
                      <span className="text-slate-400 block text-[11px]">{isEV ? 'Claimed Range' : 'Mileage (ARAI)'}</span>
                      <span className="text-emerald-400 font-semibold">
                        {peakEff > 0 ? (isEV ? `${peakEff} km` : `${peakEff} km/l`) : 'N/A'}
                      </span>
                    </div>
                    <div className="card-level-1 p-2.5">
                      <span className="text-slate-400 block text-[11px]">Powertrain</span>
                      <span className="text-white font-semibold truncate block">{v.fuelTypes.join(' / ')}</span>
                    </div>
                    <div className="card-level-1 p-2.5">
                      <span className="text-slate-400 block text-[11px]">Safety</span>
                      <span className="text-amber-400 font-semibold inline-flex items-center gap-1">
                        <Shield className="w-3 h-3" />
                        {v.ncapRating > 0 ? `${v.ncapRating}-Star` : `${leadVar?.airbagCount || 0} Airbags`}
                      </span>
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-400 flex items-center justify-between pt-2 border-t border-[var(--border-subtle)]">
                    <span>{v.variants.length} variant{v.variants.length === 1 ? '' : 's'} · {topVar?.transmission}</span>
                    <span>Updated {v.lastUpdated || '2026-12-24'}</span>
                  </div>

                  <div className="flex gap-2 mt-auto pt-1">
                    <Link to={targetRoute} className="btn-driveiq btn-driveiq-primary btn-driveiq-sm flex-1">
                      View Details <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    {v.officialWebsiteUrl && (
                      <a
                        href={v.officialWebsiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm !px-3"
                        aria-label={`Official ${v.name} website`}
                        title="Official Manufacturer Page"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
