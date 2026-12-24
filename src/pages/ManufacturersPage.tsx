import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { vehicleDb } from '../data/db/vehicleDatabase';
import { useRegistryVersion } from '../hooks/useRegistryVersion';
import { BrandLogo } from '../components/ui/BrandLogo';
import { Search, Building2, ArrowRight, ExternalLink, Plus } from 'lucide-react';

export const ManufacturersPage: React.FC = () => {
  const registryVersion = useRegistryVersion();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'withModels'>('all');

  const brandRows = useMemo(() => {
    void registryVersion;
    const brands = vehicleDb.getAllBrands();
    const models = vehicleDb.getAllModels(true, false);

    return brands
      .map(brand => {
        const brandModels = models.filter(m => m.brandId === brand.id);
        const minPrice = brandModels.length > 0 ? Math.min(...brandModels.map(m => m.startingPriceLakhs)) : null;
        const maxPrice = brandModels.length > 0 ? Math.max(...brandModels.map(m => m.endingPriceLakhs)) : null;
        const evCount = brandModels.filter(m => m.availableFuelTypes.includes('Electric')).length;
        return { brand, count: brandModels.length, minPrice, maxPrice, evCount };
      })
      .sort((a, b) => b.count - a.count || a.brand.name.localeCompare(b.brand.name));
  }, [registryVersion]);

  const filtered = brandRows.filter(row => {
    if (filterMode === 'withModels' && row.count === 0) return false;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      row.brand.name.toLowerCase().includes(q) ||
      row.brand.country.toLowerCase().includes(q) ||
      row.brand.description.toLowerCase().includes(q)
    );
  });

  const activeCount = brandRows.filter(r => r.count > 0).length;

  return (
    <div className="driveiq-page">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-400 type-meta font-semibold uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5" /> Manufacturer Directory
          </div>
          <h1 className="type-hero text-white">Explore Cars by Manufacturer</h1>
          <p className="type-body text-slate-400">
            Browse <span className="text-white font-semibold tabular-nums">{brandRows.length}</span> Indian-market automobile manufacturers ({activeCount} with active catalogued lineups). Select any company to view only its vehicles, categories, and price range.
          </p>
        </div>

        <Link to="/admin" className="btn-driveiq btn-driveiq-primary btn-driveiq-sm self-start lg:self-auto">
          <Plus className="w-4 h-4" /> Add Manufacturer
        </Link>
      </div>

      {/* Search & Mode Toggle */}
      <div className="card-level-2 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search manufacturer (e.g. Tata, Maruti, BMW)..."
            aria-label="Search manufacturers"
            className="input-driveiq !pl-10"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-pressed={filterMode === 'all'}
            onClick={() => setFilterMode('all')}
            className={`min-h-[44px] px-4 rounded-xl border text-xs font-semibold cursor-pointer ${
              filterMode === 'all'
                ? 'bg-[#2563EB] border-blue-400 text-white'
                : 'card-level-1 text-slate-300 hover:border-cyan-400/50'
            }`}
          >
            All Brands ({brandRows.length})
          </button>
          <button
            type="button"
            aria-pressed={filterMode === 'withModels'}
            onClick={() => setFilterMode('withModels')}
            className={`min-h-[44px] px-4 rounded-xl border text-xs font-semibold cursor-pointer ${
              filterMode === 'withModels'
                ? 'bg-[#2563EB] border-blue-400 text-white'
                : 'card-level-1 text-slate-300 hover:border-cyan-400/50'
            }`}
          >
            With Models ({activeCount})
          </button>
        </div>
      </div>

      {/* Manufacturer Grid */}
      {filtered.length === 0 ? (
        <div className="card-level-3 p-8 text-center space-y-3">
          <p className="type-body text-slate-400">No manufacturers matched "{searchQuery}".</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setFilterMode('all');
            }}
            className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm"
          >
            Clear Search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filtered.map(({ brand, count, minPrice, maxPrice, evCount }) => (
            <article key={brand.id} className="card-level-2 p-5 flex flex-col gap-4">
              <div className="flex items-start gap-3.5">
                <BrandLogo brand={brand} size="lg" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="type-card text-white truncate">{brand.name}</h2>
                  </div>
                  <span className="type-meta text-slate-400 block">{brand.country}</span>
                  <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                    <span
                      className={`px-2 py-0.5 rounded-md text-[11px] font-semibold tabular-nums border ${
                        count > 0
                          ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'
                          : 'bg-slate-500/10 border-[var(--border-subtle)] text-slate-400'
                      }`}
                    >
                      {count} {count === 1 ? 'Model' : 'Models'}
                    </span>
                    {evCount > 0 && (
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold tabular-nums bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                        {evCount} EV{evCount === 1 ? '' : 's'}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <p className="text-[13px] text-slate-400 leading-relaxed line-clamp-2">
                {brand.description}
              </p>

              {minPrice !== null && maxPrice !== null ? (
                <div className="card-level-1 px-3 py-2 flex items-center justify-between text-[12px] tabular-nums">
                  <span className="text-slate-400">Price Range</span>
                  <span className="text-emerald-400 font-semibold">₹{minPrice}L – ₹{maxPrice}L</span>
                </div>
              ) : (
                <div className="card-level-1 px-3 py-2 text-[12px] text-slate-400">
                  No verified models catalogued yet — add via Admin Portal.
                </div>
              )}

              <div className="flex gap-2 mt-auto pt-1">
                <Link
                  to={`/manufacturers/${brand.slug}`}
                  className="btn-driveiq btn-driveiq-primary btn-driveiq-sm flex-1"
                >
                  View Vehicles <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                {brand.website && (
                  <a
                    href={brand.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Official ${brand.name} website`}
                    className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm !px-3"
                    title="Official Website"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
