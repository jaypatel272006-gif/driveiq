import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { vehicleDb } from '../data/db/vehicleDatabase';
import { registryService, CustomVehicleBundle } from '../services/registryService';
import { useRegistryVersion } from '../hooks/useRegistryVersion';
import { useApp } from '../context/AppContext';
import { VehicleImage } from '../components/ui/VehicleImage';
import { BrandLogo } from '../components/ui/BrandLogo';
import { ALL_GALLERY_ANGLES, IMAGE_ANGLE_META } from '../components/ui/VehicleGallery';
import { slugify } from '../utils/slugify';
import {
  BodyType,
  Brand,
  FuelType,
  LaunchCategory,
  MarketStatus,
  TransmissionType,
  Variant,
  VehicleImageAngle,
  VehicleImageRecord,
  VerificationStatus
} from '../types/database';
import {
  ShieldCheck,
  Plus,
  Edit,
  Trash2,
  Database,
  Image as ImageIcon,
  Search,
  RotateCcw,
  X,
  Download,
  Upload,
  Eye,
  EyeOff,
  CheckCircle2,
  Lock,
  Building2,
  Archive
} from 'lucide-react';

const BODY_TYPE_OPTIONS: BodyType[] = [
  'Hatchback',
  'Sedan',
  'Compact SUV',
  'SUV',
  'Coupe SUV',
  'Crossover',
  'MPV',
  'MUV'
];

const FUEL_OPTIONS: FuelType[] = ['Petrol', 'Diesel', 'CNG', 'Hybrid', 'Electric'];
const TX_OPTIONS: TransmissionType[] = ['Manual', 'AMT', 'CVT', 'DCT', 'Torque Converter', 'iMT', 'Single Speed'];

interface VehicleFormState {
  id?: string;
  // Sec 1: Basic
  brandId: string;
  name: string;
  generation: string;
  modelYear: string;
  bodyType: BodyType;
  seatingCapacity: string;
  description: string;
  // Sec 2: Launch
  launchDate: string;
  launchCategory: LaunchCategory;
  marketStatus: MarketStatus;
  launchStatusLabel: 'Officially Launched' | 'Officially Announced' | 'Expected' | 'Discontinued';
  isPublished: boolean;
  // Sec 3: Pricing & Variants
  startingPriceLakhs: string;
  endingPriceLakhs: string;
  variantName: string;
  fuelTypes: FuelType[];
  transmissions: TransmissionType[];
  // Sec 4: Engine & Perf
  engineCc: string;
  cylinders: string;
  powerBhp: string;
  torqueNm: string;
  zeroToHundred: string;
  topSpeed: string;
  // Sec 5: Mileage & Fuel / EV
  claimedMileageKmpl: string;
  fuelTankLiters: string;
  batteryKwh: string;
  claimedRangeKm: string;
  chargingHours: string;
  // Sec 6: Dimensions & Safety
  lengthMm: string;
  widthMm: string;
  heightMm: string;
  wheelbaseMm: string;
  groundClearanceMm: string;
  bootSpaceLiters: string;
  kerbWeightKg: string;
  airbagCount: string;
  ncapStars: string;
  ncapAgency: string;
  hasADAS: boolean;
  camera360: boolean;
  esc: boolean;
  // Sec 7: Features
  annualMaintRs: string;
  warrantyYears: string;
  warrantyKm: string;
  // Sec 8: Images
  heroImage: string;
  angleUrls: Partial<Record<VehicleImageAngle, string>>;
  // Sec 9: Sources
  officialWebsiteUrl: string;
  verificationStatus: VerificationStatus;
}

const DEFAULT_FORM: VehicleFormState = {
  brandId: 'brand-tata',
  name: '',
  generation: '',
  modelYear: '2026',
  bodyType: 'SUV',
  seatingCapacity: '5',
  description: '',
  launchDate: '',
  launchCategory: 'recently_launched',
  marketStatus: 'current',
  launchStatusLabel: 'Officially Launched',
  isPublished: true,
  startingPriceLakhs: '',
  endingPriceLakhs: '',
  variantName: 'Base Trim',
  fuelTypes: ['Petrol'],
  transmissions: ['Manual'],
  engineCc: '',
  cylinders: '',
  powerBhp: '',
  torqueNm: '',
  zeroToHundred: '',
  topSpeed: '',
  claimedMileageKmpl: '',
  fuelTankLiters: '',
  batteryKwh: '',
  claimedRangeKm: '',
  chargingHours: '',
  lengthMm: '',
  widthMm: '',
  heightMm: '',
  wheelbaseMm: '',
  groundClearanceMm: '',
  bootSpaceLiters: '',
  kerbWeightKg: '',
  airbagCount: '6',
  ncapStars: '',
  ncapAgency: '',
  hasADAS: false,
  camera360: false,
  esc: true,
  annualMaintRs: '10000',
  warrantyYears: '3',
  warrantyKm: '100000',
  heroImage: '',
  angleUrls: {},
  officialWebsiteUrl: '',
  verificationStatus: 'awaiting_verification'
};

export const AdminPage: React.FC = () => {
  const registryVersion = useRegistryVersion();
  const { testDrives, updateTestDriveStatus, showToast } = useApp();

  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => registryService.isAdminUnlocked());
  const [activeTab, setActiveTab] = useState<'vehicles' | 'manufacturers' | 'testDrives' | 'backup'>('vehicles');
  const [searchQuery, setSearchQuery] = useState('');
  const [brandFilter, setBrandFilter] = useState('all');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formState, setFormState] = useState<VehicleFormState>(DEFAULT_FORM);
  const [formError, setFormError] = useState('');

  // Manufacturer editor
  const [brandFormOpen, setBrandFormOpen] = useState(false);
  const [editingBrandId, setEditingBrandId] = useState<string | null>(null);
  const [brandForm, setBrandForm] = useState({
    name: '',
    country: 'India',
    website: '',
    description: '',
    shortCode: '',
    brandColor: '#2563EB',
    logo: ''
  });

  const [importText, setImportText] = useState('');

  const { brands, models, logs } = useMemo(() => {
    void registryVersion;
    return {
      brands: vehicleDb.getAllBrands(),
      models: vehicleDb.getAllModels(true, true),
      logs: registryService.getState().logs
    };
  }, [registryVersion]);

  const filteredModels = models.filter(m => {
    if (brandFilter !== 'all' && m.brandId !== brandFilter) return false;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    const bName = vehicleDb.getBrandById(m.brandId)?.name || '';
    return (
      m.name.toLowerCase().includes(q) ||
      bName.toLowerCase().includes(q) ||
      m.bodyType.toLowerCase().includes(q)
    );
  });

  const handleUnlock = () => {
    registryService.unlockAdmin();
    setIsUnlocked(true);
    showToast('Admin workspace unlocked for this session', 'success');
  };

  const openAddVehicle = () => {
    setFormError('');
    setFormState({ ...DEFAULT_FORM, brandId: brands[0]?.id || 'brand-tata' });
    setIsFormOpen(true);
  };

  const openEditVehicle = (modelId: string) => {
    const complete = vehicleDb.getCompleteVehicleDataByModelId(modelId);
    if (!complete) return;
    const { model, variants, safety, ownership } = complete;
    const v0 = variants[0];
    const imgs = vehicleDb.getVehicleImageRecords(model.id);
    const angleUrls: Partial<Record<VehicleImageAngle, string>> = {};
    imgs.forEach(r => {
      angleUrls[r.imageType] = r.imageUrl;
    });

    setFormError('');
    setFormState({
      id: model.id,
      brandId: model.brandId,
      name: model.name,
      generation: model.generation || '',
      modelYear: String(model.modelYear || 2025),
      bodyType: model.bodyType,
      seatingCapacity: String(model.seatingCapacity),
      description: model.description,
      launchDate: model.launchDate || '',
      launchCategory: model.launchCategory || 'established',
      marketStatus: model.marketStatus,
      launchStatusLabel: model.launchStatusLabel || 'Officially Launched',
      isPublished: model.isPublished !== false,
      startingPriceLakhs: String(model.startingPriceLakhs),
      endingPriceLakhs: String(model.endingPriceLakhs),
      variantName: v0?.name || 'Base Trim',
      fuelTypes: model.availableFuelTypes.length > 0 ? model.availableFuelTypes : ['Petrol'],
      transmissions: model.availableTransmissions.length > 0 ? model.availableTransmissions : ['Manual'],
      engineCc: v0?.specifications.engineDisplacementCc ? String(v0.specifications.engineDisplacementCc) : '',
      cylinders: v0?.specifications.cylinderCount ? String(v0.specifications.cylinderCount) : '',
      powerBhp: v0?.specifications.powerBhp ? String(v0.specifications.powerBhp) : '',
      torqueNm: v0?.specifications.torqueNm ? String(v0.specifications.torqueNm) : '',
      zeroToHundred: v0?.specifications.acceleration0To100Sec ? String(v0.specifications.acceleration0To100Sec) : '',
      topSpeed: v0?.specifications.topSpeedKmph ? String(v0.specifications.topSpeedKmph) : '',
      claimedMileageKmpl: v0?.specifications.claimedMileageKmpl ? String(v0.specifications.claimedMileageKmpl) : '',
      fuelTankLiters: v0?.specifications.fuelTankCapacityLiters ? String(v0.specifications.fuelTankCapacityLiters) : '',
      batteryKwh: v0?.specifications.batteryCapacityKwh ? String(v0.specifications.batteryCapacityKwh) : '',
      claimedRangeKm: v0?.specifications.claimedRangeKm ? String(v0.specifications.claimedRangeKm) : '',
      chargingHours: v0?.specifications.chargingTimeHours ? String(v0.specifications.chargingTimeHours) : '',
      lengthMm: v0?.specifications.lengthMm ? String(v0.specifications.lengthMm) : '',
      widthMm: v0?.specifications.widthMm ? String(v0.specifications.widthMm) : '',
      heightMm: v0?.specifications.heightMm ? String(v0.specifications.heightMm) : '',
      wheelbaseMm: v0?.specifications.wheelbaseMm ? String(v0.specifications.wheelbaseMm) : '',
      groundClearanceMm: v0?.specifications.groundClearanceMm ? String(v0.specifications.groundClearanceMm) : '',
      bootSpaceLiters: v0?.specifications.bootSpaceLiters ? String(v0.specifications.bootSpaceLiters) : '',
      kerbWeightKg: v0?.specifications.kerbWeightKg ? String(v0.specifications.kerbWeightKg) : '',
      airbagCount: String(safety.airbagCount),
      ncapStars: safety.officialNcapRating ? String(safety.officialNcapRating) : '',
      ncapAgency: safety.ncapTestingAgency || '',
      hasADAS: safety.hasADAS,
      camera360: safety.camera360,
      esc: safety.esc,
      annualMaintRs: String(ownership.annualMaintenanceEstRs),
      warrantyYears: String(ownership.warrantyYears),
      warrantyKm: String(ownership.warrantyKm),
      heroImage: model.heroImage,
      angleUrls,
      officialWebsiteUrl: model.officialWebsiteUrl || '',
      verificationStatus: model.verificationStatus || 'third_party_reported'
    });
    setIsFormOpen(true);
  };

  const handleSaveVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formState.name.trim();
    const startP = Number(formState.startingPriceLakhs);
    const endP = Number(formState.endingPriceLakhs) || startP;
    const power = Number(formState.powerBhp);
    const torque = Number(formState.torqueNm);

    if (!trimmedName) {
      setFormError('Model name is required.');
      return;
    }
    if (!Number.isFinite(startP) || startP <= 0) {
      setFormError('Starting ex-showroom price (Lakhs) must be a positive number.');
      return;
    }
    if (formState.fuelTypes.length === 0) {
      setFormError('Select at least one fuel type.');
      return;
    }

    const brand = vehicleDb.getBrandById(formState.brandId);
    const modelSlug = slugify(trimmedName);
    const isNew = !formState.id;
    const modelId = formState.id || `model-${slugify(brand?.name || 'custom')}-${modelSlug}`;

    // Prevent duplicate vehicle record creation
    if (isNew && models.some(m => m.id === modelId || (m.brandId === formState.brandId && slugify(m.name) === modelSlug))) {
      setFormError(`A vehicle named "${trimmedName}" already exists under ${brand?.name}. Edit the existing entry instead.`);
      return;
    }

    const isEV = formState.fuelTypes[0] === 'Electric';
    const existingComplete = formState.id ? vehicleDb.getCompleteVehicleDataByModelId(formState.id) : undefined;

    const primaryVariant: Variant = {
      id: existingComplete?.variants[0]?.id || `var-${modelSlug}-base`,
      modelId,
      name: formState.variantName.trim() || `${trimmedName} Base`,
      slug: slugify(`${modelSlug}-${formState.variantName || 'base'}`),
      price: {
        exShowroomPriceLakhs: startP,
        estimatedOnRoadPriceLakhs: Number((startP * (isEV ? 1.06 : 1.13)).toFixed(2)),
        insuranceEstRs: Math.round(startP * 2900),
        registrationEstRs: Math.round(startP * (isEV ? 2500 : 10000)),
        taxesEstRs: Math.round(startP * 1000),
        optionalAccessoriesEstRs: 10000,
        priceStatus: formState.verificationStatus === 'officially_verified' ? 'VERIFIED' : 'ESTIMATED'
      },
      fuelType: formState.fuelTypes[0],
      transmission: formState.transmissions[0] || (isEV ? 'Single Speed' : 'Manual'),
      specifications: {
        lengthMm: Number(formState.lengthMm) || null,
        widthMm: Number(formState.widthMm) || null,
        heightMm: Number(formState.heightMm) || null,
        wheelbaseMm: Number(formState.wheelbaseMm) || null,
        groundClearanceMm: Number(formState.groundClearanceMm) || null,
        kerbWeightKg: Number(formState.kerbWeightKg) || null,
        seatingCapacity: Number(formState.seatingCapacity) || 5,
        bootSpaceLiters: Number(formState.bootSpaceLiters) || null,
        fuelTankCapacityLiters: isEV ? null : Number(formState.fuelTankLiters) || null,
        powerBhp: Number.isFinite(power) && power > 0 ? power : (existingComplete?.variants[0]?.specifications.powerBhp || 0),
        torqueNm: Number.isFinite(torque) && torque > 0 ? torque : (existingComplete?.variants[0]?.specifications.torqueNm || 0),
        acceleration0To100Sec: Number(formState.zeroToHundred) || null,
        topSpeedKmph: Number(formState.topSpeed) || null,
        claimedMileageKmpl: isEV ? null : Number(formState.claimedMileageKmpl) || null,
        claimedRangeKm: isEV ? Number(formState.claimedRangeKm) || null : null,
        realWorldRangeKm: isEV && Number(formState.claimedRangeKm) > 0 ? Math.round(Number(formState.claimedRangeKm) * 0.78) : null,
        batteryCapacityKwh: isEV ? Number(formState.batteryKwh) || null : null,
        chargingTimeHours: isEV ? Number(formState.chargingHours) || null : null,
        fastChargingSupport: isEV,
        homeChargingCostPerKm: isEV ? 1.15 : null,
        engineDisplacementCc: isEV ? null : Number(formState.engineCc) || null,
        cylinderCount: isEV ? null : Number(formState.cylinders) || null
      },
      warrantyYears: Number(formState.warrantyYears) || 3,
      warrantyKm: Number(formState.warrantyKm) || 100000,
      active: true
    };

    const updatedVariants =
      existingComplete && existingComplete.variants.length > 1
        ? [primaryVariant, ...existingComplete.variants.slice(1)]
        : [primaryVariant];

    const bundle: CustomVehicleBundle = {
      model: {
        id: modelId,
        brandId: formState.brandId,
        name: trimmedName,
        slug: modelSlug,
        marketStatus: formState.marketStatus,
        bodyType: formState.bodyType,
        description: formState.description.trim() || `${brand?.name || ''} ${trimmedName} listing.`,
        startingPriceLakhs: startP,
        endingPriceLakhs: Math.max(startP, endP),
        seatingCapacity: Number(formState.seatingCapacity) || 5,
        availableFuelTypes: formState.fuelTypes,
        availableTransmissions: formState.transmissions,
        heroImage: formState.heroImage.trim(),
        gallery: Object.values(formState.angleUrls).filter(Boolean) as string[],
        active: true,
        generation: formState.generation.trim() || undefined,
        modelYear: Number(formState.modelYear) || 2025,
        launchDate: formState.launchDate.trim() || undefined,
        launchCategory: formState.launchCategory,
        launchStatusLabel: formState.launchStatusLabel,
        officialWebsiteUrl: formState.officialWebsiteUrl.trim() || undefined,
        verificationStatus: formState.verificationStatus,
        isPublished: formState.isPublished,
        popularityScore: existingComplete?.model.popularityScore ?? 78,
        dataStatus: formState.verificationStatus === 'officially_verified' ? 'verified' : 'estimated'
      },
      variants: updatedVariants,
      safety: {
        id: `safe-${modelSlug}`,
        modelId,
        officialNcapRating: Number(formState.ncapStars) || null,
        ncapTestingAgency: formState.ncapAgency.trim() || 'Pending Assessment',
        adultProtectionPercentage: existingComplete?.safety.adultProtectionPercentage ?? null,
        childProtectionPercentage: existingComplete?.safety.childProtectionPercentage ?? null,
        airbagCount: Number(formState.airbagCount) || 2,
        abs: true,
        esc: formState.esc,
        hillHold: formState.esc,
        tractionControl: formState.esc,
        rearCamera: true,
        parkingSensors: true,
        camera360: formState.camera360,
        hasADAS: formState.hasADAS,
        blindSpotMonitoring: formState.hasADAS,
        laneKeepAssist: formState.hasADAS,
        adaptiveCruiseControl: formState.hasADAS,
        autonomousEmergencyBraking: formState.hasADAS,
        isofixChildSeatMounts: true,
        tpms: false,
        dataQuality: formState.verificationStatus === 'officially_verified' ? 'VERIFIED' : 'ESTIMATED'
      },
      ownership: {
        modelId,
        annualMaintenanceEstRs: Number(formState.annualMaintRs) || 10000,
        annualInsuranceEstRs: Math.round(startP * 2900),
        warrantyYears: Number(formState.warrantyYears) || 3,
        warrantyKm: Number(formState.warrantyKm) || 100000,
        serviceIntervalMonths: 12,
        serviceIntervalKm: 10000,
        partsAvailabilityScore: existingComplete?.ownership.partsAvailabilityScore ?? 85,
        serviceNetworkScore: existingComplete?.ownership.serviceNetworkScore ?? 85
      },
      resale: existingComplete?.resale,
      scores: existingComplete?.scores
    };

    registryService.saveVehicleBundle(bundle, isNew);

    // Save angle images if provided
    const imageRecords: VehicleImageRecord[] = [];
    if (formState.heroImage.trim()) {
      imageRecords.push({
        id: `img-${modelId}-hero`,
        vehicleId: modelId,
        imageType: 'front_three_quarter',
        imageUrl: formState.heroImage.trim(),
        caption: `${trimmedName} — Primary Hero`,
        sourceUrl: formState.officialWebsiteUrl.trim() || undefined,
        verificationStatus: formState.verificationStatus,
        isPrimary: true,
        sortOrder: 0
      });
    }
    ALL_GALLERY_ANGLES.forEach(angle => {
      const url = formState.angleUrls[angle]?.trim();
      if (url && url !== formState.heroImage.trim()) {
        imageRecords.push({
          id: `img-${modelId}-${angle}`,
          vehicleId: modelId,
          imageType: angle,
          imageUrl: url,
          caption: `${trimmedName} — ${IMAGE_ANGLE_META[angle].label}`,
          sourceUrl: formState.officialWebsiteUrl.trim() || undefined,
          verificationStatus: formState.verificationStatus,
          isPrimary: imageRecords.length === 0,
          sortOrder: imageRecords.length
        });
      }
    });
    if (imageRecords.length > 0) {
      registryService.saveImagesForVehicle(modelId, trimmedName, imageRecords);
    }

    showToast(`${isNew ? 'Added' : 'Updated'} ${brand?.name || ''} ${trimmedName}`, 'success');
    setIsFormOpen(false);
  };

  const handleQuickTogglePublish = (modelId: string) => {
    const complete = vehicleDb.getCompleteVehicleDataByModelId(modelId);
    if (!complete) return;
    const nextPub = complete.model.isPublished === false;
    registryService.saveVehicleBundle(
      {
        model: { ...complete.model, isPublished: nextPub },
        variants: complete.variants,
        safety: complete.safety,
        ownership: complete.ownership,
        resale: complete.resale,
        scores: complete.scores
      },
      false
    );
    showToast(`${complete.model.name} ${nextPub ? 'published' : 'unpublished'}`, 'info');
  };

  const handleQuickMarkDiscontinued = (modelId: string) => {
    const complete = vehicleDb.getCompleteVehicleDataByModelId(modelId);
    if (!complete) return;
    const toDisc = complete.model.marketStatus !== 'discontinued';
    registryService.saveVehicleBundle(
      {
        model: {
          ...complete.model,
          marketStatus: toDisc ? 'discontinued' : 'current',
          launchCategory: toDisc ? 'discontinued' : 'established',
          launchStatusLabel: toDisc ? 'Discontinued' : 'Officially Launched'
        },
        variants: complete.variants,
        safety: complete.safety,
        ownership: complete.ownership,
        resale: complete.resale,
        scores: complete.scores
      },
      false
    );
    showToast(`${complete.model.name} marked ${toDisc ? 'Discontinued' : 'Current'}`, 'info');
  };

  const handleSaveBrand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brandForm.name.trim()) return;
    const slug = slugify(brandForm.name);
    const id = editingBrandId || `brand-${slug}`;
    const brandObj: Brand = {
      id,
      name: brandForm.name.trim(),
      slug,
      country: brandForm.country.trim() || 'India',
      website: brandForm.website.trim() || undefined,
      description: brandForm.description.trim() || `${brandForm.name.trim()} passenger vehicle lineup in India.`,
      shortCode: brandForm.shortCode.trim() || undefined,
      brandColor: brandForm.brandColor || '#2563EB',
      logo: brandForm.logo.trim() || undefined,
      active: true
    };
    registryService.saveBrand(brandObj, !editingBrandId);
    showToast(`${editingBrandId ? 'Updated' : 'Added'} manufacturer ${brandObj.name}`, 'success');
    setBrandFormOpen(false);
    setEditingBrandId(null);
  };

  const handleExport = () => {
    const blob = new Blob([registryService.exportJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `driveiq-registry-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported registry JSON backup', 'success');
  };

  const handleImport = () => {
    const res = registryService.importJson(importText);
    showToast(res.message, res.ok ? 'success' : 'warning');
    if (res.ok) setImportText('');
  };

  if (!isUnlocked) {
    return (
      <div className="driveiq-page min-h-[60vh] items-center justify-center">
        <div className="card-level-3 p-8 max-w-md w-full text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-cyan-500/15 border border-cyan-500/35 text-cyan-400 flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>
          <h1 className="type-section text-white">Admin Portal Access</h1>
          <p className="type-body text-slate-400 text-sm">
            Modifications update your persistent browser registry (manufacturers, vehicles, variants, and verified galleries). Production multi-user auth requires a server backend.
          </p>
          <button
            type="button"
            onClick={handleUnlock}
            className="btn-driveiq btn-driveiq-primary w-full"
          >
            <ShieldCheck className="w-4 h-4" /> Unlock Admin Workspace
          </button>
          <Link to="/cars" className="type-meta text-slate-400 hover:text-cyan-400 block">
            ← Return to public catalog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="driveiq-page">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 type-meta font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" /> Admin Management System
          </div>
          <h1 className="type-hero text-white">Automotive Database Portal</h1>
          <p className="type-body text-slate-400 text-sm">
            Add manufacturers, newly launched vehicles, variants, specs, and verified photos with live persistence.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link to="/admin/vehicle-images" className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm">
            <ImageIcon className="w-4 h-4 text-cyan-400" /> Image Studio
          </Link>
          <Link to="/admin/database-health" className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm">
            <Database className="w-4 h-4 text-emerald-400" /> DB Health
          </Link>
          <button
            type="button"
            onClick={() => {
              registryService.lockAdmin();
              setIsUnlocked(false);
            }}
            className="btn-driveiq btn-driveiq-ghost btn-driveiq-sm"
          >
            <Lock className="w-4 h-4" /> Lock
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {([
          ['vehicles', `Vehicles (${models.length})`],
          ['manufacturers', `Manufacturers (${brands.length})`],
          ['testDrives', `Test Drives (${testDrives.length})`],
          ['backup', `Import / Export (${logs.length})`]
        ] as const).map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={activeTab === key}
            onClick={() => setActiveTab(key)}
            className={`min-h-[44px] px-4 rounded-xl border text-sm font-semibold whitespace-nowrap cursor-pointer ${
              activeTab === key
                ? 'bg-[#2563EB] border-blue-400 text-white'
                : 'card-level-1 text-slate-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* VEHICLES TAB */}
      {activeTab === 'vehicles' && (
        <div className="card-level-2 overflow-hidden">
          <div className="p-4 border-b border-[var(--border-subtle)] flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5 flex-1">
              <div className="relative max-w-xs w-full">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search vehicles..."
                  className="input-driveiq !min-h-[42px] !pl-10 text-xs"
                />
              </div>
              <select
                aria-label="Filter admin vehicles by manufacturer"
                value={brandFilter}
                onChange={e => setBrandFilter(e.target.value)}
                className="input-driveiq !min-h-[42px] !w-auto text-xs"
              >
                <option value="all">All Brands</option>
                {brands.map(b => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button type="button" onClick={openAddVehicle} className="btn-driveiq btn-driveiq-primary btn-driveiq-sm">
                <Plus className="w-4 h-4" /> Add Vehicle
              </button>
              <button
                type="button"
                onClick={() => {
                  registryService.resetAll();
                  showToast('Local registry reset to seed database', 'info');
                }}
                className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm"
              >
                <RotateCcw className="w-4 h-4" /> Reset
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#0D1422] border-b border-[var(--border-subtle)] text-slate-400">
                  <th className="p-3">Vehicle</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Verification</th>
                  <th className="p-3">Price Range</th>
                  <th className="p-3">Updated</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {filteredModels.map(m => {
                  const brand = vehicleDb.getBrandById(m.brandId);
                  return (
                    <tr key={m.id} className="hover:bg-slate-500/[0.05]">
                      <td className="p-3 font-semibold text-white">
                        <div className="flex items-center gap-2.5">
                          <div className="w-12 h-8 rounded overflow-hidden shrink-0 border border-[var(--border-subtle)] bg-[#080D18]">
                            <VehicleImage src={m.heroImage} alt={m.name} />
                          </div>
                          <div>
                            <span className="text-[11px] text-cyan-400 block">{brand?.name}</span>
                            <span>{m.name}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-0.5 rounded-md border text-[11px] font-semibold ${
                            m.isPublished === false
                              ? 'bg-slate-500/15 border-slate-500/30 text-slate-400'
                              : m.marketStatus === 'discontinued'
                              ? 'bg-red-500/15 border-red-500/30 text-red-400'
                              : m.marketStatus === 'upcoming'
                              ? 'bg-amber-500/15 border-amber-500/30 text-amber-400'
                              : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
                          }`}
                        >
                          {m.isPublished === false ? 'Unpublished' : m.marketStatus}
                        </span>
                      </td>
                      <td className="p-3 text-slate-300">
                        <span className="inline-flex items-center gap-1">
                          <CheckCircle2
                            className={`w-3.5 h-3.5 ${
                              m.verificationStatus === 'officially_verified' ? 'text-emerald-400' : 'text-amber-400'
                            }`}
                          />
                          {m.verificationStatus === 'officially_verified' ? 'Verified' : 'Reported'}
                        </span>
                      </td>
                      <td className="p-3 text-emerald-400 font-semibold tabular-nums">
                        ₹{m.startingPriceLakhs}L – ₹{m.endingPriceLakhs}L
                      </td>
                      <td className="p-3 text-slate-400 tabular-nums">{m.lastUpdated || '2026-12-24'}</td>
                      <td className="p-3">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditVehicle(m.id)}
                            aria-label={`Edit ${m.name}`}
                            className="p-2 rounded-lg card-level-1 text-cyan-400 hover:border-cyan-400/50 cursor-pointer"
                            title="Edit vehicle"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleQuickTogglePublish(m.id)}
                            aria-label={m.isPublished === false ? `Publish ${m.name}` : `Unpublish ${m.name}`}
                            className="p-2 rounded-lg card-level-1 text-amber-400 hover:border-amber-400/50 cursor-pointer"
                            title={m.isPublished === false ? 'Publish' : 'Unpublish'}
                          >
                            {m.isPublished === false ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleQuickMarkDiscontinued(m.id)}
                            aria-label={`Toggle discontinued for ${m.name}`}
                            className="p-2 rounded-lg card-level-1 text-slate-300 hover:border-red-400/50 cursor-pointer"
                            title="Toggle discontinued"
                          >
                            <Archive className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              registryService.deleteVehicle(m.id, m.name);
                              showToast(`Removed ${m.name}`, 'info');
                            }}
                            aria-label={`Delete ${m.name}`}
                            className="p-2 rounded-lg card-level-1 text-red-400 hover:border-red-400/50 cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MANUFACTURERS TAB */}
      {activeTab === 'manufacturers' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="type-card text-white flex items-center gap-2">
              <Building2 className="w-5 h-5 text-cyan-400" /> Manage Manufacturers
            </h2>
            <button
              type="button"
              onClick={() => {
                setEditingBrandId(null);
                setBrandForm({ name: '', country: 'India', website: '', description: '', shortCode: '', brandColor: '#2563EB', logo: '' });
                setBrandFormOpen(true);
              }}
              className="btn-driveiq btn-driveiq-primary btn-driveiq-sm"
            >
              <Plus className="w-4 h-4" /> Add Manufacturer
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {brands.map(b => {
              const count = vehicleDb.getModelsByBrandId(b.id, true).length;
              return (
                <div key={b.id} className="card-level-2 p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <BrandLogo brand={b} size="md" />
                    <div className="min-w-0">
                      <span className="text-sm font-bold text-white block truncate">{b.name}</span>
                      <span className="text-xs text-slate-400">{b.country} · {count} models</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingBrandId(b.id);
                      setBrandForm({
                        name: b.name,
                        country: b.country,
                        website: b.website || '',
                        description: b.description,
                        shortCode: b.shortCode || '',
                        brandColor: b.brandColor || '#2563EB',
                        logo: b.logo || ''
                      });
                      setBrandFormOpen(true);
                    }}
                    className="p-2 rounded-lg card-level-1 text-cyan-400 cursor-pointer shrink-0"
                    aria-label={`Edit ${b.name}`}
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TEST DRIVES TAB */}
      {activeTab === 'testDrives' && (
        <div className="card-level-2 p-5 space-y-3">
          {testDrives.length === 0 ? (
            <p className="text-sm text-slate-400 text-center py-6">No test drive bookings yet.</p>
          ) : (
            testDrives.map(td => (
              <div key={td.id} className="card-level-1 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-sm font-bold text-white block">{td.carName} — {td.variantName}</span>
                  <span className="text-xs text-slate-400">{td.name} · {td.city} · {td.preferredDate} ({td.preferredTime})</span>
                </div>
                <select
                  aria-label={`Status for ${td.name}`}
                  value={td.status}
                  onChange={e => updateTestDriveStatus(td.id, e.target.value as typeof td.status)}
                  className="input-driveiq !min-h-[40px] !w-auto text-xs font-semibold"
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            ))
          )}
        </div>
      )}

      {/* BACKUP / IMPORT-EXPORT TAB */}
      {activeTab === 'backup' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="card-level-2 p-5 space-y-4">
            <h2 className="type-card text-white">Export / Import Registry JSON</h2>
            <p className="type-body text-sm text-slate-400">
              Back up all custom manufacturers, vehicles, specs, and verified 10-angle gallery assignments.
            </p>
            <button type="button" onClick={handleExport} className="btn-driveiq btn-driveiq-primary btn-driveiq-sm">
              <Download className="w-4 h-4" /> Download Backup JSON
            </button>
            <textarea
              value={importText}
              onChange={e => setImportText(e.target.value)}
              rows={6}
              placeholder='Paste DriveIQ registry JSON ({"version": 2, ...})'
              className="input-driveiq text-xs font-mono"
            />
            <button type="button" onClick={handleImport} className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm">
              <Upload className="w-4 h-4" /> Import JSON Backup
            </button>
          </div>

          <div className="card-level-2 p-5 space-y-3">
            <h2 className="type-card text-white">Recent Registry Updates</h2>
            {logs.length === 0 ? (
              <p className="text-xs text-slate-400">No edits logged yet in this browser.</p>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                {logs.map(log => (
                  <div key={log.id} className="card-level-1 p-3 text-xs">
                    <div className="flex justify-between gap-2">
                      <span className="font-bold text-cyan-400 uppercase">{log.action} · {log.entityType}</span>
                      <span className="text-slate-400 tabular-nums">{log.timestamp.slice(0, 16).replace('T', ' ')}</span>
                    </div>
                    <p className="text-slate-300 mt-1">{log.summary}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 9-SECTION ADD / EDIT VEHICLE MODAL */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md">
          <form
            onSubmit={handleSaveVehicle}
            className="w-full max-w-4xl card-level-3 max-h-[90vh] flex flex-col overflow-hidden"
          >
            <div className="p-4 sm:p-5 border-b border-[var(--border-subtle)] flex items-center justify-between">
              <h2 className="type-card text-white">
                {formState.id ? 'Edit Vehicle Record' : 'Add New Vehicle (9-Section Form)'}
              </h2>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="min-w-[40px] min-h-[40px] rounded-xl card-level-1 flex items-center justify-center text-slate-300 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto space-y-6 text-xs">
              {formError && (
                <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/35 text-red-400 font-semibold">
                  {formError}
                </div>
              )}

              {/* Section 1 */}
              <section className="space-y-3">
                <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider">1. Manufacturer & Basic Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-slate-400 block mb-1">Manufacturer *</label>
                    <select value={formState.brandId} onChange={e => setFormState(s => ({ ...s, brandId: e.target.value }))} className="input-driveiq text-xs">
                      {brands.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">Model Name *</label>
                    <input value={formState.name} onChange={e => setFormState(s => ({ ...s, name: e.target.value }))} placeholder="e.g. Sierra EV" className="input-driveiq text-xs" required />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">Body Type</label>
                    <select value={formState.bodyType} onChange={e => setFormState(s => ({ ...s, bodyType: e.target.value as BodyType }))} className="input-driveiq text-xs">
                      {BODY_TYPE_OPTIONS.map(bt => <option key={bt} value={bt}>{bt}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">Generation</label>
                    <input value={formState.generation} onChange={e => setFormState(s => ({ ...s, generation: e.target.value }))} placeholder="e.g. 1st Gen" className="input-driveiq text-xs" />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">Model Year</label>
                    <input type="number" value={formState.modelYear} onChange={e => setFormState(s => ({ ...s, modelYear: e.target.value }))} className="input-driveiq text-xs" />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">Seating Capacity</label>
                    <input type="number" value={formState.seatingCapacity} onChange={e => setFormState(s => ({ ...s, seatingCapacity: e.target.value }))} className="input-driveiq text-xs" />
                  </div>
                </div>
                <textarea rows={2} value={formState.description} onChange={e => setFormState(s => ({ ...s, description: e.target.value }))} placeholder="Factual vehicle overview..." className="input-driveiq text-xs" />
              </section>

              {/* Section 2 */}
              <section className="space-y-3 pt-4 border-t border-[var(--border-subtle)]">
                <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider">2. Launch Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="text-slate-400 block mb-1">Launch Date (YYYY-MM)</label>
                    <input value={formState.launchDate} onChange={e => setFormState(s => ({ ...s, launchDate: e.target.value }))} placeholder="2026-03" className="input-driveiq text-xs" />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">Category</label>
                    <select value={formState.launchCategory} onChange={e => setFormState(s => ({ ...s, launchCategory: e.target.value as LaunchCategory }))} className="input-driveiq text-xs">
                      <option value="recently_launched">Recently Launched</option>
                      <option value="upcoming">Upcoming Cars</option>
                      <option value="newly_updated">Newly Updated</option>
                      <option value="facelift">Facelift</option>
                      <option value="new_ev">New EV</option>
                      <option value="discontinued">Discontinued</option>
                      <option value="established">Established</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">Market Status</label>
                    <select value={formState.marketStatus} onChange={e => setFormState(s => ({ ...s, marketStatus: e.target.value as MarketStatus }))} className="input-driveiq text-xs">
                      <option value="current">Current</option>
                      <option value="upcoming">Upcoming</option>
                      <option value="discontinued">Discontinued</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">Label</label>
                    <select value={formState.launchStatusLabel} onChange={e => setFormState(s => ({ ...s, launchStatusLabel: e.target.value as VehicleFormState['launchStatusLabel'] }))} className="input-driveiq text-xs">
                      <option value="Officially Launched">Officially Launched</option>
                      <option value="Officially Announced">Officially Announced</option>
                      <option value="Expected">Expected</option>
                      <option value="Discontinued">Discontinued</option>
                    </select>
                  </div>
                </div>
                <label className="inline-flex items-center gap-2 text-slate-300 cursor-pointer">
                  <input type="checkbox" checked={formState.isPublished} onChange={e => setFormState(s => ({ ...s, isPublished: e.target.checked }))} className="accent-cyan-400" />
                  Published on public site
                </label>
              </section>

              {/* Section 3 */}
              <section className="space-y-3 pt-4 border-t border-[var(--border-subtle)]">
                <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider">3. Pricing & Variants</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-slate-400 block mb-1">Starting Price (₹ Lakhs) *</label>
                    <input type="number" step="0.01" value={formState.startingPriceLakhs} onChange={e => setFormState(s => ({ ...s, startingPriceLakhs: e.target.value }))} className="input-driveiq text-xs" required />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">Top Variant Price (₹ Lakhs)</label>
                    <input type="number" step="0.01" value={formState.endingPriceLakhs} onChange={e => setFormState(s => ({ ...s, endingPriceLakhs: e.target.value }))} className="input-driveiq text-xs" />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">Lead Variant Name</label>
                    <input value={formState.variantName} onChange={e => setFormState(s => ({ ...s, variantName: e.target.value }))} className="input-driveiq text-xs" />
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 items-center">
                  <span className="text-slate-400 mr-1">Fuels:</span>
                  {FUEL_OPTIONS.map(f => {
                    const active = formState.fuelTypes.includes(f);
                    return (
                      <button key={f} type="button" onClick={() => setFormState(s => ({ ...s, fuelTypes: active ? s.fuelTypes.filter(x => x !== f) : [...s.fuelTypes, f] }))} className={`px-2.5 py-1 rounded-lg border font-semibold ${active ? 'bg-[#2563EB] border-blue-400 text-white' : 'card-level-1 text-slate-300'}`}>
                        {f}
                      </button>
                    );
                  })}
                </div>
                <div className="flex flex-wrap gap-2 items-center">
                  <span className="text-slate-400 mr-1">Gearboxes:</span>
                  {TX_OPTIONS.map(tx => {
                    const active = formState.transmissions.includes(tx);
                    return (
                      <button key={tx} type="button" onClick={() => setFormState(s => ({ ...s, transmissions: active ? s.transmissions.filter(x => x !== tx) : [...s.transmissions, tx] }))} className={`px-2.5 py-1 rounded-lg border font-semibold ${active ? 'bg-[#2563EB] border-blue-400 text-white' : 'card-level-1 text-slate-300'}`}>
                        {tx}
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Section 4 */}
              <section className="space-y-3 pt-4 border-t border-[var(--border-subtle)]">
                <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider">4. Engine & Performance</h3>
                <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
                  <input type="number" placeholder="cc" value={formState.engineCc} onChange={e => setFormState(s => ({ ...s, engineCc: e.target.value }))} className="input-driveiq text-xs" />
                  <input type="number" placeholder="Cylinders" value={formState.cylinders} onChange={e => setFormState(s => ({ ...s, cylinders: e.target.value }))} className="input-driveiq text-xs" />
                  <input type="number" placeholder="Power (PS)" value={formState.powerBhp} onChange={e => setFormState(s => ({ ...s, powerBhp: e.target.value }))} className="input-driveiq text-xs" />
                  <input type="number" placeholder="Torque (Nm)" value={formState.torqueNm} onChange={e => setFormState(s => ({ ...s, torqueNm: e.target.value }))} className="input-driveiq text-xs" />
                  <input type="number" step="0.1" placeholder="0–100 (s)" value={formState.zeroToHundred} onChange={e => setFormState(s => ({ ...s, zeroToHundred: e.target.value }))} className="input-driveiq text-xs" />
                  <input type="number" placeholder="Top km/h" value={formState.topSpeed} onChange={e => setFormState(s => ({ ...s, topSpeed: e.target.value }))} className="input-driveiq text-xs" />
                </div>
              </section>

              {/* Section 5 */}
              <section className="space-y-3 pt-4 border-t border-[var(--border-subtle)]">
                <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider">5. Mileage, Fuel & EV Specs</h3>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  <input type="number" step="0.1" placeholder="ARAI km/l" value={formState.claimedMileageKmpl} onChange={e => setFormState(s => ({ ...s, claimedMileageKmpl: e.target.value }))} className="input-driveiq text-xs" />
                  <input type="number" placeholder="Tank (L)" value={formState.fuelTankLiters} onChange={e => setFormState(s => ({ ...s, fuelTankLiters: e.target.value }))} className="input-driveiq text-xs" />
                  <input type="number" step="0.1" placeholder="Battery kWh" value={formState.batteryKwh} onChange={e => setFormState(s => ({ ...s, batteryKwh: e.target.value }))} className="input-driveiq text-xs" />
                  <input type="number" placeholder="Range km" value={formState.claimedRangeKm} onChange={e => setFormState(s => ({ ...s, claimedRangeKm: e.target.value }))} className="input-driveiq text-xs" />
                  <input type="number" step="0.1" placeholder="AC Charge h" value={formState.chargingHours} onChange={e => setFormState(s => ({ ...s, chargingHours: e.target.value }))} className="input-driveiq text-xs" />
                </div>
              </section>

              {/* Section 6 */}
              <section className="space-y-3 pt-4 border-t border-[var(--border-subtle)]">
                <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider">6. Dimensions & Safety</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <input type="number" placeholder="Length mm" value={formState.lengthMm} onChange={e => setFormState(s => ({ ...s, lengthMm: e.target.value }))} className="input-driveiq text-xs" />
                  <input type="number" placeholder="Width mm" value={formState.widthMm} onChange={e => setFormState(s => ({ ...s, widthMm: e.target.value }))} className="input-driveiq text-xs" />
                  <input type="number" placeholder="Height mm" value={formState.heightMm} onChange={e => setFormState(s => ({ ...s, heightMm: e.target.value }))} className="input-driveiq text-xs" />
                  <input type="number" placeholder="Wheelbase mm" value={formState.wheelbaseMm} onChange={e => setFormState(s => ({ ...s, wheelbaseMm: e.target.value }))} className="input-driveiq text-xs" />
                  <input type="number" placeholder="Ground Clr mm" value={formState.groundClearanceMm} onChange={e => setFormState(s => ({ ...s, groundClearanceMm: e.target.value }))} className="input-driveiq text-xs" />
                  <input type="number" placeholder="Boot (L)" value={formState.bootSpaceLiters} onChange={e => setFormState(s => ({ ...s, bootSpaceLiters: e.target.value }))} className="input-driveiq text-xs" />
                  <input type="number" placeholder="Weight kg" value={formState.kerbWeightKg} onChange={e => setFormState(s => ({ ...s, kerbWeightKg: e.target.value }))} className="input-driveiq text-xs" />
                  <input type="number" placeholder="Airbags" value={formState.airbagCount} onChange={e => setFormState(s => ({ ...s, airbagCount: e.target.value }))} className="input-driveiq text-xs" />
                  <input type="number" placeholder="NCAP Stars (1-5)" value={formState.ncapStars} onChange={e => setFormState(s => ({ ...s, ncapStars: e.target.value }))} className="input-driveiq text-xs" />
                  <input placeholder="Agency (e.g. Bharat NCAP)" value={formState.ncapAgency} onChange={e => setFormState(s => ({ ...s, ncapAgency: e.target.value }))} className="input-driveiq text-xs sm:col-span-3" />
                </div>
              </section>

              {/* Section 7 */}
              <section className="space-y-3 pt-4 border-t border-[var(--border-subtle)]">
                <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider">7. Safety Features & Warranty</h3>
                <div className="flex flex-wrap gap-4">
                  <label className="flex items-center gap-2 text-slate-300"><input type="checkbox" checked={formState.esc} onChange={e => setFormState(s => ({ ...s, esc: e.target.checked }))} className="accent-cyan-400" /> ESC</label>
                  <label className="flex items-center gap-2 text-slate-300"><input type="checkbox" checked={formState.camera360} onChange={e => setFormState(s => ({ ...s, camera360: e.target.checked }))} className="accent-cyan-400" /> 360° Camera</label>
                  <label className="flex items-center gap-2 text-slate-300"><input type="checkbox" checked={formState.hasADAS} onChange={e => setFormState(s => ({ ...s, hasADAS: e.target.checked }))} className="accent-cyan-400" /> ADAS L2</label>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <input type="number" placeholder="Maint Rs/yr" value={formState.annualMaintRs} onChange={e => setFormState(s => ({ ...s, annualMaintRs: e.target.value }))} className="input-driveiq text-xs" />
                  <input type="number" placeholder="Warranty Yrs" value={formState.warrantyYears} onChange={e => setFormState(s => ({ ...s, warrantyYears: e.target.value }))} className="input-driveiq text-xs" />
                  <input type="number" placeholder="Warranty km" value={formState.warrantyKm} onChange={e => setFormState(s => ({ ...s, warrantyKm: e.target.value }))} className="input-driveiq text-xs" />
                </div>
              </section>

              {/* Section 8 */}
              <section className="space-y-3 pt-4 border-t border-[var(--border-subtle)]">
                <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider">8. Real Exterior & Interior Images</h3>
                <input
                  value={formState.heroImage}
                  onChange={e => setFormState(s => ({ ...s, heroImage: e.target.value }))}
                  placeholder="Primary Hero / Front 3/4 Image URL"
                  className="input-driveiq text-xs"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ALL_GALLERY_ANGLES.map(angle => (
                    <input
                      key={angle}
                      value={formState.angleUrls[angle] || ''}
                      onChange={e =>
                        setFormState(s => ({
                          ...s,
                          angleUrls: { ...s.angleUrls, [angle]: e.target.value }
                        }))
                      }
                      placeholder={`${IMAGE_ANGLE_META[angle].label} URL (optional)`}
                      className="input-driveiq text-xs"
                    />
                  ))}
                </div>
              </section>

              {/* Section 9 */}
              <section className="space-y-3 pt-4 border-t border-[var(--border-subtle)]">
                <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider">9. Sources & Verification</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    value={formState.officialWebsiteUrl}
                    onChange={e => setFormState(s => ({ ...s, officialWebsiteUrl: e.target.value }))}
                    placeholder="Official manufacturer URL (https://...)"
                    className="input-driveiq text-xs"
                  />
                  <select
                    value={formState.verificationStatus}
                    onChange={e => setFormState(s => ({ ...s, verificationStatus: e.target.value as VerificationStatus }))}
                    className="input-driveiq text-xs"
                  >
                    <option value="officially_verified">Officially Verified</option>
                    <option value="third_party_reported">Third-Party Reported</option>
                    <option value="awaiting_verification">Awaiting Verification</option>
                    <option value="not_available">Not Available</option>
                  </select>
                </div>
              </section>
            </div>

            <div className="p-4 border-t border-[var(--border-subtle)] flex justify-end gap-2">
              <button type="button" onClick={() => setIsFormOpen(false)} className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm">
                Cancel
              </button>
              <button type="submit" className="btn-driveiq btn-driveiq-primary btn-driveiq-sm">
                {formState.id ? 'Save Changes' : 'Create Vehicle'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MANUFACTURER MODAL */}
      {brandFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
          <form onSubmit={handleSaveBrand} className="w-full max-w-lg card-level-3 p-6 space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <h2 className="type-card text-white">{editingBrandId ? 'Edit Manufacturer' : 'Add Manufacturer'}</h2>
              <button type="button" onClick={() => setBrandFormOpen(false)} className="p-2 rounded-lg card-level-1 text-slate-300 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <input required value={brandForm.name} onChange={e => setBrandForm(s => ({ ...s, name: e.target.value }))} placeholder="Manufacturer Name *" className="input-driveiq" />
            <div className="grid grid-cols-2 gap-3">
              <input value={brandForm.country} onChange={e => setBrandForm(s => ({ ...s, country: e.target.value }))} placeholder="Country" className="input-driveiq" />
              <input value={brandForm.shortCode} onChange={e => setBrandForm(s => ({ ...s, shortCode: e.target.value }))} placeholder="Emblem Code (e.g. VW)" className="input-driveiq" />
            </div>
            <input value={brandForm.website} onChange={e => setBrandForm(s => ({ ...s, website: e.target.value }))} placeholder="Official Website (https://...)" className="input-driveiq" />
            <input value={brandForm.logo} onChange={e => setBrandForm(s => ({ ...s, logo: e.target.value }))} placeholder="Logo Image URL (optional)" className="input-driveiq" />
            <div className="flex items-center gap-3">
              <label className="text-slate-400">Brand Color:</label>
              <input type="color" value={brandForm.brandColor} onChange={e => setBrandForm(s => ({ ...s, brandColor: e.target.value }))} className="w-10 h-10 rounded cursor-pointer bg-transparent border-0" />
            </div>
            <textarea rows={2} value={brandForm.description} onChange={e => setBrandForm(s => ({ ...s, description: e.target.value }))} placeholder="Short company description..." className="input-driveiq" />
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setBrandFormOpen(false)} className="btn-driveiq btn-driveiq-secondary btn-driveiq-sm">Cancel</button>
              <button type="submit" className="btn-driveiq btn-driveiq-primary btn-driveiq-sm">Save Manufacturer</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
