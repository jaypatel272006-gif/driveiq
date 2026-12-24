import React, { useMemo, useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { vehicleDb } from '../data/db/vehicleDatabase';
import { registryService } from '../services/registryService';
import { useRegistryVersion } from '../hooks/useRegistryVersion';
import { useApp } from '../context/AppContext';
import { VehicleImage } from '../components/ui/VehicleImage';
import { ALL_GALLERY_ANGLES, IMAGE_ANGLE_META } from '../components/ui/VehicleGallery';
import { VehicleImageAngle, VehicleImageRecord, VerificationStatus } from '../types/database';
import {
  Image as ImageIcon,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Star,
  CheckCircle2,
  Code,
  Copy,
  Check,
  Search
} from 'lucide-react';

export const AdminImagePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const registryVersion = useRegistryVersion();
  const { showToast } = useApp();

  const models = useMemo(() => {
    void registryVersion;
    return vehicleDb.getAllModels(true, true);
  }, [registryVersion]);

  const [vehicleSearch, setVehicleSearch] = useState('');
  const [selectedModelId, setSelectedModelId] = useState<string>(
    searchParams.get('carId') || models[0]?.id || ''
  );

  const selectedModel = models.find(m => m.id === selectedModelId) || models[0];
  const [draftRecords, setDraftRecords] = useState<VehicleImageRecord[]>([]);
  const [newAngle, setNewAngle] = useState<VehicleImageAngle>('front');
  const [newUrl, setNewUrl] = useState('');
  const [newSourceUrl, setNewSourceUrl] = useState('');
  const [newAttribution, setNewAttribution] = useState('');
  const [newLicense, setNewLicense] = useState('');
  const [newVerification, setNewVerification] = useState<VerificationStatus>('awaiting_verification');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!selectedModel) return;
    setDraftRecords(vehicleDb.getVehicleImageRecords(selectedModel.id));
  }, [selectedModel, registryVersion]);

  const filteredModels = models.filter(m => {
    const q = vehicleSearch.trim().toLowerCase();
    if (!q) return true;
    const bName = vehicleDb.getBrandById(m.brandId)?.name || '';
    return m.name.toLowerCase().includes(q) || bName.toLowerCase().includes(q);
  });

  const handleAddOrReplace = () => {
    if (!selectedModel || !newUrl.trim()) return;
    const existsIdx = draftRecords.findIndex(r => r.imageType === newAngle);
    const updatedRec: VehicleImageRecord = {
      id: `img-${selectedModel.id}-${newAngle}-${Date.now()}`,
      vehicleId: selectedModel.id,
      imageType: newAngle,
      imageUrl: newUrl.trim(),
      caption: `${selectedModel.name} — ${IMAGE_ANGLE_META[newAngle].label}`,
      sourceUrl: newSourceUrl.trim() || undefined,
      attribution: newAttribution.trim() || undefined,
      license: newLicense.trim() || undefined,
      verificationStatus: newVerification,
      isPrimary: draftRecords.length === 0,
      sortOrder: draftRecords.length
    };
    const next =
      existsIdx >= 0
        ? draftRecords.map((r, i) => (i === existsIdx ? { ...updatedRec, isPrimary: r.isPrimary } : r))
        : [...draftRecords, updatedRec];

    setDraftRecords(next);
    registryService.saveImagesForVehicle(selectedModel.id, selectedModel.name, next);
    setNewUrl('');
    showToast(`${existsIdx >= 0 ? 'Replaced' : 'Added'} ${IMAGE_ANGLE_META[newAngle].label} photo (saved)`, 'success');
  };

  const handleSetPrimary = (id: string) => {
    if (!selectedModel) return;
    const next = draftRecords.map(r => ({ ...r, isPrimary: r.id === id }));
    setDraftRecords(next);
    registryService.saveImagesForVehicle(selectedModel.id, selectedModel.name, next);
    showToast('Updated primary vehicle image', 'success');
  };

  const handleRemove = (id: string) => {
    if (!selectedModel) return;
    const next = draftRecords.filter(r => r.id !== id);
    if (next.length > 0 && !next.some(r => r.isPrimary)) next[0].isPrimary = true;
    setDraftRecords(next);
    registryService.saveImagesForVehicle(selectedModel.id, selectedModel.name, next);
    showToast('Removed image from gallery', 'info');
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    if (!selectedModel) return;
    const target = index + direction;
    if (target < 0 || target >= draftRecords.length) return;
    const next = [...draftRecords];
    [next[index], next[target]] = [next[target], next[index]];
    setDraftRecords(next);
    registryService.saveImagesForVehicle(selectedModel.id, selectedModel.name, next);
  };

  const handleToggleVerify = (id: string) => {
    if (!selectedModel) return;
    const next: VehicleImageRecord[] = draftRecords.map(r =>
      r.id === id
        ? {
            ...r,
            verificationStatus:
              r.verificationStatus === 'officially_verified' ? 'awaiting_verification' : 'officially_verified'
          }
        : r
    );
    setDraftRecords(next);
    registryService.saveImagesForVehicle(selectedModel.id, selectedModel.name, next);
  };

  const generatedSnippet = selectedModel
    ? `'${selectedModel.id}': {\n${draftRecords
        .map(r => `  ${r.imageType}: '${r.imageUrl}'`)
        .join(',\n')}\n},`
    : '';

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="driveiq-page">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <span className="type-meta font-semibold uppercase tracking-wider text-cyan-400">
            Persistent Image Registry
          </span>
          <h1 className="type-hero text-white flex items-center gap-2.5">
            <ImageIcon className="w-7 h-7 text-cyan-400 shrink-0" />
            Vehicle Image Management Studio
          </h1>
          <p className="type-body text-slate-400 text-sm">
            Add, replace, reorder, verify, and attribute real exterior & interior photographs across all 10 angles. Changes persist immediately across DriveIQ.
          </p>
        </div>

        <div className="flex gap-2">
          <Link to="/admin" className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm">
            ← Admin Portal
          </Link>
          <Link to="/cars" className="btn-driveiq btn-driveiq-primary btn-driveiq-sm">
            View Public Catalog
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar Model Picker */}
        <div className="lg:col-span-4 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={vehicleSearch}
              onChange={e => setVehicleSearch(e.target.value)}
              placeholder="Search vehicle..."
              className="input-driveiq !pl-10 text-xs"
            />
          </div>
          <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
            {filteredModels.map(m => {
              const brand = vehicleDb.getBrandById(m.brandId);
              const count = vehicleDb.getVehicleImageRecords(m.id).length;
              const active = selectedModel?.id === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedModelId(m.id)}
                  className={`w-full p-2.5 rounded-xl border text-left flex items-center gap-3 cursor-pointer ${
                    active
                      ? 'bg-[#2563EB] border-blue-400 text-white'
                      : 'card-level-1 text-slate-300 hover:border-cyan-400/50'
                  }`}
                >
                  <div className="w-12 h-9 rounded-lg overflow-hidden shrink-0 border border-[var(--border-subtle)] bg-[#080D18]">
                    <VehicleImage src={m.heroImage} alt={m.name} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className={`text-[10px] font-bold uppercase block ${active ? 'text-white/80' : 'text-cyan-400'}`}>
                      {brand?.name}
                    </span>
                    <span className="text-xs font-bold block truncate">{m.name}</span>
                  </div>
                  <span className={`text-[11px] font-semibold tabular-nums ${active ? 'text-white' : 'text-slate-400'}`}>
                    {count}/10
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Gallery Editor */}
        {selectedModel && (
          <div className="lg:col-span-8 space-y-5">
            {/* Add / Replace Photo Form */}
            <div className="card-level-2 p-5 space-y-4">
              <h2 className="type-card text-white">
                Add or Replace Angle Photo — {selectedModel.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <select
                  aria-label="Select image angle"
                  value={newAngle}
                  onChange={e => setNewAngle(e.target.value as VehicleImageAngle)}
                  className="input-driveiq text-xs"
                >
                  {ALL_GALLERY_ANGLES.map(a => (
                    <option key={a} value={a}>
                      {IMAGE_ANGLE_META[a].label} ({IMAGE_ANGLE_META[a].group})
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Image verification status"
                  value={newVerification}
                  onChange={e => setNewVerification(e.target.value as VerificationStatus)}
                  className="input-driveiq text-xs"
                >
                  <option value="officially_verified">Officially Verified</option>
                  <option value="third_party_reported">Third-Party Reported</option>
                  <option value="awaiting_verification">Awaiting Verification</option>
                </select>

                <input
                  value={newUrl}
                  onChange={e => setNewUrl(e.target.value)}
                  placeholder="Real Image URL (https://... or /images/...)"
                  className="input-driveiq text-xs sm:col-span-2"
                />
                <input
                  value={newSourceUrl}
                  onChange={e => setNewSourceUrl(e.target.value)}
                  placeholder="Official Press / Media Source URL"
                  className="input-driveiq text-xs"
                />
                <input
                  value={newAttribution}
                  onChange={e => setNewAttribution(e.target.value)}
                  placeholder="Attribution (e.g. Tata Motors Media)"
                  className="input-driveiq text-xs"
                />
                <input
                  value={newLicense}
                  onChange={e => setNewLicense(e.target.value)}
                  placeholder="License / Rights note (optional)"
                  className="input-driveiq text-xs sm:col-span-2"
                />
              </div>

              <button
                type="button"
                onClick={handleAddOrReplace}
                disabled={!newUrl.trim()}
                className="btn-driveiq btn-driveiq-primary btn-driveiq-sm"
              >
                <Plus className="w-4 h-4" /> Save {IMAGE_ANGLE_META[newAngle].label} Image
              </button>
            </div>

            {/* Active Gallery Records */}
            <div className="card-level-2 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                  Saved Gallery Photos ({draftRecords.length})
                </h3>
                <span className="text-xs text-emerald-400 font-semibold">● Persisted in LocalStorage</span>
              </div>

              {draftRecords.length === 0 ? (
                <p className="text-xs text-slate-400 py-4 text-center">No photos saved yet for this vehicle.</p>
              ) : (
                <div className="space-y-3">
                  {draftRecords.map((rec, idx) => (
                    <div key={rec.id} className="card-level-1 p-3 flex flex-col sm:flex-row sm:items-center gap-3">
                      <div className="w-full sm:w-28 aspect-[16/10] rounded-lg overflow-hidden shrink-0 bg-[#080D18] border border-[var(--border-subtle)]">
                        <VehicleImage src={rec.imageUrl} alt={rec.caption || rec.imageType} />
                      </div>
                      <div className="min-w-0 flex-1 space-y-1 text-xs">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-white">{IMAGE_ANGLE_META[rec.imageType]?.label || rec.imageType}</span>
                          {rec.isPrimary && (
                            <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 text-[10px] font-bold">
                              PRIMARY
                            </span>
                          )}
                          <span className={`text-[10px] font-semibold ${rec.verificationStatus === 'officially_verified' ? 'text-emerald-400' : 'text-amber-400'}`}>
                            {rec.verificationStatus === 'officially_verified' ? 'Verified' : 'Pending / Reported'}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 truncate">{rec.imageUrl}</p>
                        {rec.attribution && (
                          <p className="text-[11px] text-slate-400">Source: {rec.attribution}</p>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button type="button" onClick={() => handleMove(idx, -1)} disabled={idx === 0} aria-label="Move up" className="p-2 rounded-lg card-level-2 text-slate-300 disabled:opacity-30 cursor-pointer">
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button type="button" onClick={() => handleMove(idx, 1)} disabled={idx === draftRecords.length - 1} aria-label="Move down" className="p-2 rounded-lg card-level-2 text-slate-300 disabled:opacity-30 cursor-pointer">
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button type="button" onClick={() => handleSetPrimary(rec.id)} aria-label="Set as primary" className={`p-2 rounded-lg card-level-2 cursor-pointer ${rec.isPrimary ? 'text-amber-400' : 'text-slate-400'}`} title="Mark Primary">
                          <Star className={`w-3.5 h-3.5 ${rec.isPrimary ? 'fill-current' : ''}`} />
                        </button>
                        <button type="button" onClick={() => handleToggleVerify(rec.id)} aria-label="Toggle verification" className="p-2 rounded-lg card-level-2 text-emerald-400 cursor-pointer" title="Toggle Verified">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </button>
                        <button type="button" onClick={() => handleRemove(rec.id)} aria-label="Remove image" className="p-2 rounded-lg card-level-2 text-red-400 cursor-pointer" title="Remove">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Export Snippet */}
            <div className="card-level-2 p-5 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
                  <Code className="w-4 h-4" /> Export Snippet for src/data/vehicles.ts
                </span>
                <button type="button" onClick={handleCopy} className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm !min-h-[38px] !text-xs">
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <pre className="p-3.5 rounded-xl card-level-1 text-xs text-emerald-400 overflow-x-auto">
                {generatedSnippet}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
