import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CARS_DATA, BODY_TYPES } from '../data/cars';
import { Vehicle } from '../types/car';
import { useApp } from '../context/AppContext';
import { VehicleImage } from '../components/ui/VehicleImage';
import {
  ShieldCheck,
  Plus,
  Edit,
  Trash2,
  Database,
  Image as ImageIcon,
  Search,
  RotateCcw,
  X
} from 'lucide-react';

const ADMIN_VEHICLES_KEY = 'driveiq_admin_vehicles_v1';

export const AdminPage: React.FC = () => {
  const { testDrives, updateTestDriveStatus, showToast } = useApp();

  const [vehicles, setVehicles] = useState<Vehicle[]>(() => {
    try {
      const saved = localStorage.getItem(ADMIN_VEHICLES_KEY);
      return saved ? JSON.parse(saved) : CARS_DATA;
    } catch {
      return CARS_DATA;
    }
  });

  const [activeTab, setActiveTab] = useState<'cars' | 'testDrives'>('cars');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);

  const [formState, setFormState] = useState({
    name: '',
    brand: '',
    bodyType: 'SUV',
    startingPriceLakhs: '10.99',
    maxPriceLakhs: '18.50',
    ncapRating: '5'
  });

  useEffect(() => {
    try {
      localStorage.setItem(ADMIN_VEHICLES_KEY, JSON.stringify(vehicles));
    } catch {
      // ignore quota errors
    }
  }, [vehicles]);

  const filteredVehicles = vehicles.filter(v => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return v.name.toLowerCase().includes(q) || v.brand.toLowerCase().includes(q) || v.bodyType.toLowerCase().includes(q);
  });

  const openEditModal = (v: Vehicle) => {
    setEditingVehicle(v);
    setIsAddOpen(false);
    setFormState({
      name: v.name,
      brand: v.brand,
      bodyType: v.bodyType,
      startingPriceLakhs: String(v.startingPriceLakhs),
      maxPriceLakhs: String(v.maxPriceLakhs),
      ncapRating: String(v.ncapRating)
    });
  };

  const openAddModal = () => {
    setEditingVehicle(null);
    setIsAddOpen(true);
    setFormState({
      name: '',
      brand: 'Tata',
      bodyType: 'SUV',
      startingPriceLakhs: '10.99',
      maxPriceLakhs: '18.50',
      ncapRating: '5'
    });
  };

  const handleSaveVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    const startPrice = Math.max(1, Number(formState.startingPriceLakhs) || 10);
    const maxPrice = Math.max(startPrice, Number(formState.maxPriceLakhs) || startPrice);
    const ncap = Math.min(5, Math.max(1, Number(formState.ncapRating) || 4));

    if (editingVehicle) {
      setVehicles(prev =>
        prev.map(v =>
          v.id === editingVehicle.id
            ? {
                ...v,
                name: formState.name.trim() || v.name,
                brand: formState.brand.trim() || v.brand,
                bodyType: formState.bodyType as Vehicle['bodyType'],
                startingPriceLakhs: startPrice,
                maxPriceLakhs: maxPrice,
                ncapRating: ncap
              }
            : v
        )
      );
      showToast(`Updated ${formState.name}`, 'success');
      setEditingVehicle(null);
    } else if (isAddOpen) {
      const slug = formState.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || `custom-${Date.now()}`;
      const baseTemplate = CARS_DATA[0];
      const newVehicle: Vehicle = {
        ...baseTemplate,
        id: `model-${slug}-${Date.now().toString().slice(-4)}`,
        name: `${formState.brand.trim()} ${formState.name.trim()}`,
        brand: formState.brand.trim(),
        bodyType: formState.bodyType as Vehicle['bodyType'],
        startingPriceLakhs: startPrice,
        maxPriceLakhs: maxPrice,
        ncapRating: ncap,
        slug,
        canonicalRoute: `/cars/${slug}`,
        dataStatus: 'demo'
      };
      setVehicles(prev => [newVehicle, ...prev]);
      showToast(`Added ${newVehicle.name} to Admin Registry`, 'success');
      setIsAddOpen(false);
    }
  };

  const handleDeleteVehicle = (id: string, name: string) => {
    setVehicles(prev => prev.filter(v => v.id !== id));
    showToast(`Removed ${name} from Admin Registry`, 'info');
  };

  const handleResetRegistry = () => {
    localStorage.removeItem(ADMIN_VEHICLES_KEY);
    setVehicles(CARS_DATA);
    showToast('Admin vehicle registry reset to default dataset', 'info');
  };

  return (
    <div className="driveiq-page">
      
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" /> Protected Admin Portal
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight mt-2">Automotive Data Management</h1>
        </div>

        {/* Tab Switcher + Quick Links */}
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/admin/vehicle-images"
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 border border-[var(--border-subtle)] text-cyan-400 hover:border-cyan-500/40 flex items-center gap-1.5"
          >
            <ImageIcon className="w-3.5 h-3.5" /> Image Studio
          </Link>
          <Link
            to="/admin/database-health"
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 border border-[var(--border-subtle)] text-emerald-400 hover:border-emerald-500/40 flex items-center gap-1.5"
          >
            <Database className="w-3.5 h-3.5" /> DB Health
          </Link>

          <div className="flex items-center gap-2 bg-slate-900 p-1 rounded-xl border border-[var(--border-subtle)] font-mono text-xs">
            <button
              onClick={() => setActiveTab('cars')}
              className={`px-4 py-2 rounded-lg font-bold transition-all ${
                activeTab === 'cars' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              Vehicles ({vehicles.length})
            </button>
            <button
              onClick={() => setActiveTab('testDrives')}
              className={`px-4 py-2 rounded-lg font-bold transition-all ${
                activeTab === 'testDrives' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              Test Drives ({testDrives.length})
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'cars' && (
        <div className="glass-panel rounded-2xl border border-[var(--border-subtle)] overflow-hidden">
          <div className="p-4 border-b border-[var(--border-subtle)] bg-slate-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3 flex-1">
              <div className="relative max-w-xs w-full">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search vehicles..."
                  aria-label="Search vehicles"
                  className="input-driveiq !pl-10 text-sm"
                />
              </div>
              <span className="hidden md:inline text-xs text-emerald-400 font-mono font-bold">● LocalStorage Synced</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={openAddModal}
                className="px-3.5 py-2 rounded-xl text-xs font-bold bg-cyan-500 text-slate-950 hover:bg-cyan-400 flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" /> Add Vehicle
              </button>
              <button
                onClick={handleResetRegistry}
                className="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 border border-[var(--border-subtle)] text-slate-300 hover:text-white flex items-center gap-1"
                title="Reset to default dataset"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-950/60 border-b border-[var(--border-subtle)] text-slate-400 font-mono">
                  <th className="p-3">Vehicle</th>
                  <th className="p-3">Body</th>
                  <th className="p-3">Price Range</th>
                  <th className="p-3">NCAP Safety</th>
                  <th className="p-3">Variants</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono">
                {filteredVehicles.map(v => (
                  <tr key={v.id} className="hover:bg-slate-800/40">
                    <td className="p-3 font-bold text-white flex items-center gap-2">
                      <div className="w-10 h-7 rounded overflow-hidden shrink-0 border border-[var(--border-subtle)]">
                        <VehicleImage src={v.images?.hero || v.image} alt={v.name} />
                      </div>
                      <span>{v.name}</span>
                    </td>
                    <td className="p-3 text-slate-300">{v.bodyType}</td>
                    <td className="p-3 text-emerald-400">₹{v.startingPriceLakhs}L – ₹{v.maxPriceLakhs}L</td>
                    <td className="p-3 text-amber-400">{v.ncapRating}-Star</td>
                    <td className="p-3 text-cyan-400">{v.variants.length} Trims</td>
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openEditModal(v)}
                          className="p-1.5 rounded-lg bg-slate-900 border border-[var(--border-subtle)] text-cyan-400 hover:bg-cyan-500/10"
                          title="Edit Vehicle"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteVehicle(v.id, v.name)}
                          className="p-1.5 rounded-lg bg-slate-900 border border-[var(--border-subtle)] text-red-400 hover:bg-red-500/10"
                          title="Delete Vehicle"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'testDrives' && (
        <div className="glass-panel rounded-2xl border border-[var(--border-subtle)] p-6 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
            Dealer Enquiry & Test Drive Bookings
          </h3>

          {testDrives.length > 0 ? (
            <div className="space-y-3 font-mono text-xs">
              {testDrives.map(td => (
                <div key={td.id} className="p-4 rounded-2xl bg-slate-950 border border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-white text-sm">{td.carName} ({td.variantName})</h4>
                    <p className="text-slate-400">{td.name} • {td.phone} • {td.email}</p>
                    <p className="text-cyan-400 font-bold mt-1">Slot: {td.preferredDate} @ {td.preferredTime} ({td.city})</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={td.status}
                      onChange={e => updateTestDriveStatus(td.id, e.target.value as 'Pending' | 'Confirmed' | 'Completed')}
                      className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-xs font-bold text-white focus:outline-none focus:border-cyan-500"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-8 text-center text-slate-500">
              <p className="text-xs">No test drives booked yet.</p>
            </div>
          )}
        </div>
      )}

      {/* Add / Edit Modal */}
      {(editingVehicle || isAddOpen) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-md glass-panel p-6 rounded-2xl border border-[var(--border-subtle)] space-y-5">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
              <h3 className="text-lg font-bold text-white">
                {editingVehicle ? `Edit ${editingVehicle.name}` : 'Add New Vehicle'}
              </h3>
              <button
                onClick={() => {
                  setEditingVehicle(null);
                  setIsAddOpen(false);
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveVehicle} className="space-y-4 text-xs">
              <div>
                <label className="text-slate-400 font-bold block mb-1">Brand</label>
                <input
                  type="text"
                  required
                  value={formState.brand}
                  onChange={e => setFormState({ ...formState, brand: e.target.value })}
                  className="input-driveiq"
                />
              </div>
              <div>
                <label className="text-slate-400 font-bold block mb-1">Vehicle Name</label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={e => setFormState({ ...formState, name: e.target.value })}
                  className="input-driveiq"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 font-bold block mb-1">Body Type</label>
                  <select
                    value={formState.bodyType}
                    onChange={e => setFormState({ ...formState, bodyType: e.target.value })}
                    className="input-driveiq"
                  >
                    {BODY_TYPES.filter(b => b !== 'All').map(b => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 font-bold block mb-1">NCAP Rating (1-5)</label>
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={formState.ncapRating}
                    onChange={e => setFormState({ ...formState, ncapRating: e.target.value })}
                    className="input-driveiq"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 font-bold block mb-1">Starting Price (₹L)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formState.startingPriceLakhs}
                    onChange={e => setFormState({ ...formState, startingPriceLakhs: e.target.value })}
                    className="input-driveiq"
                  />
                </div>
                <div>
                  <label className="text-slate-400 font-bold block mb-1">Max Price (₹L)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formState.maxPriceLakhs}
                    onChange={e => setFormState({ ...formState, maxPriceLakhs: e.target.value })}
                    className="input-driveiq"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditingVehicle(null);
                    setIsAddOpen(false);
                  }}
                  className="btn-driveiq btn-driveiq-secondary text-xs"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-driveiq btn-driveiq-primary text-xs">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
