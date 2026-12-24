import { BRANDS_DB } from './brands';
import { MODELS_DB } from './models';
import { VARIANTS_DB } from './variants';
import { VARIANT_FEATURES_DB } from './variantFeatures';
import { SAFETY_PROFILES_DB } from './safetyProfiles';
import { OWNERSHIP_PROFILES_DB } from './ownershipProfiles';
import { RESALE_PROFILES_DB } from './resaleProfiles';
import { DRIVEIQ_SCORES_DB } from './driveiqScores';
import { LAUNCH_METADATA_DB } from './launchMetadata';
import { VERIFIED_IMAGES_DB } from './verifiedImages';
import { registryService } from '../../services/registryService';
import { Brand, VehicleModel, Variant, CompleteVehicleData, FeatureStatus, MarketStatus, VehicleImageRecord } from '../../types/database';
import { slugify, getCanonicalBrandSlug, getCanonicalModelSlug, getVehicleCanonicalRoute } from '../../utils/slugify';

export interface DatabaseHealthReport {
  totalBrands: number;
  totalModels: number;
  totalVariants: number;
  totalEVs: number;
  currentModelsCount: number;
  discontinuedModelsCount: number;
  upcomingModelsCount: number;
  missingImagesCount: number;
  missingPricingCount: number;
  missingSpecificationsCount: number;
  dataHealthScore: number;
  routeValidation: {
    totalRoutesTested: number;
    validRoutesCount: number;
    duplicateSlugsCount: number;
    errors: string[];
  };
}

function buildDefaultVariantsForModel(model: VehicleModel): Variant[] {
  const isEV = model.availableFuelTypes.includes('Electric');
  const primaryFuel = model.availableFuelTypes[0] || 'Petrol';
  const secondaryFuel = model.availableFuelTypes[1] || primaryFuel;
  const manualOrBaseTx = model.availableTransmissions[0] || (isEV ? 'Single Speed' : 'Manual');
  const autoOrTopTx = model.availableTransmissions.find(t => t !== 'Manual') || manualOrBaseTx;

  const basePrice = Number(model.startingPriceLakhs.toFixed(2));
  const topPrice = Number(Math.max(basePrice, model.endingPriceLakhs).toFixed(2));
  const midPrice = Number(((basePrice + topPrice) / 2).toFixed(2));

  const isCompact = model.bodyType === 'Hatchback' || model.bodyType === 'Compact SUV';
  const basePower = isEV ? 129 : isCompact ? 89 : 115;
  const topPower = isEV ? 165 : isCompact ? 118 : 160;
  const baseTorque = isEV ? 215 : isCompact ? 113 : 145;
  const topTorque = isEV ? 260 : isCompact ? 172 : 250;
  const mileage = isEV ? null : primaryFuel === 'CNG' ? 25.5 : primaryFuel === 'Hybrid' ? 24.5 : primaryFuel === 'Diesel' ? 20.5 : isCompact ? 19.8 : 16.8;
  const rangeKm = isEV ? (basePrice > 30 ? 550 : 380) : null;

  const tiers = [
    {
      suffix: 'Base',
      price: basePrice,
      fuel: primaryFuel,
      tx: manualOrBaseTx,
      power: basePower,
      torque: baseTorque,
      range: rangeKm
    },
    {
      suffix: 'Mid',
      price: midPrice,
      fuel: primaryFuel,
      tx: autoOrTopTx,
      power: Math.round((basePower + topPower) / 2),
      torque: Math.round((baseTorque + topTorque) / 2),
      range: rangeKm ? rangeKm + 40 : null
    },
    {
      suffix: 'Top',
      price: topPrice,
      fuel: secondaryFuel,
      tx: autoOrTopTx,
      power: topPower,
      torque: topTorque,
      range: rangeKm ? rangeKm + 90 : null
    }
  ];

  return tiers.map((tier, idx) => {
    const onRoad = Number((tier.price * 1.14).toFixed(2));
    const slug = slugify(`${model.slug}-${tier.suffix}-${tier.tx}`);
    return {
      id: `var-${model.slug}-${tier.suffix.toLowerCase()}`,
      modelId: model.id,
      name: `${model.name} ${tier.suffix} ${tier.fuel} ${tier.tx}`,
      slug,
      price: {
        exShowroomPriceLakhs: tier.price,
        estimatedOnRoadPriceLakhs: onRoad,
        insuranceEstRs: Math.round(tier.price * 2800),
        registrationEstRs: Math.round(tier.price * 9500),
        taxesEstRs: Math.round(tier.price * 1200),
        optionalAccessoriesEstRs: 12000,
        priceStatus: 'ESTIMATED'
      },
      fuelType: tier.fuel,
      transmission: tier.tx,
      specifications: {
        lengthMm: isCompact ? 3995 : 4350,
        widthMm: isCompact ? 1760 : 1810,
        heightMm: model.bodyType === 'Sedan' ? 1480 : 1640,
        wheelbaseMm: isCompact ? 2500 : 2650,
        groundClearanceMm: model.bodyType === 'Sedan' ? 165 : 195,
        kerbWeightKg: isCompact ? 1050 : 1380,
        seatingCapacity: model.seatingCapacity,
        bootSpaceLiters: model.bodyType === 'Hatchback' ? 318 : model.bodyType === 'Sedan' ? 495 : 433,
        fuelTankCapacityLiters: isEV ? null : 45,
        powerBhp: tier.power,
        torqueNm: tier.torque,
        acceleration0To100Sec: Number((12.5 - idx * 1.1).toFixed(1)),
        topSpeedKmph: isEV ? 150 : 175,
        claimedMileageKmpl: mileage,
        claimedRangeKm: tier.range,
        realWorldRangeKm: tier.range ? Math.round(tier.range * 0.78) : null,
        batteryCapacityKwh: isEV ? (basePrice > 30 ? 68 : 42 + idx * 6) : null,
        chargingTimeHours: isEV ? 6.5 : null,
        fastChargingSupport: isEV,
        homeChargingCostPerKm: isEV ? 1.1 : null,
        engineDisplacementCc: isEV ? null : (tier.price > 15 ? 1498 : 1197),
        cylinderCount: isEV ? null : 4
      },
      warrantyYears: 3,
      warrantyKm: 100000,
      active: true
    };
  });
}

function mergeModelWithMeta(model: VehicleModel): VehicleModel {
  const meta = LAUNCH_METADATA_DB[model.id];
  const customImages = registryService.getImagesForVehicle(model.id);
  const primaryImages = customImages.length > 0 ? customImages : (VERIFIED_IMAGES_DB[model.id] || []);
  const primary = primaryImages.find(i => i.isPrimary) || primaryImages.find(i => i.imageType === 'hero');

  return {
    ...model,
    generation: model.generation ?? meta?.generation,
    modelYear: model.modelYear ?? meta?.modelYear,
    launchDate: model.launchDate ?? meta?.launchDate,
    launchCategory:
      model.launchCategory ??
      (model.marketStatus === 'discontinued'
        ? 'discontinued'
        : model.marketStatus === 'upcoming'
        ? 'upcoming'
        : meta?.launchCategory ?? 'established'),
    launchStatusLabel:
      model.launchStatusLabel ??
      (model.marketStatus === 'discontinued'
        ? 'Discontinued'
        : model.marketStatus === 'upcoming'
        ? 'Officially Announced'
        : meta?.launchStatusLabel ?? 'Officially Launched'),
    officialWebsiteUrl: model.officialWebsiteUrl ?? meta?.officialWebsiteUrl,
    verificationStatus: model.verificationStatus ?? meta?.verificationStatus ?? 'third_party_reported',
    lastUpdated: model.lastUpdated ?? meta?.lastUpdated ?? '2026-12-24',
    isPublished: model.isPublished !== false,
    popularityScore: model.popularityScore ?? meta?.popularityScore ?? 75,
    heroImage: primary?.imageUrl || model.heroImage
  };
}

function getMergedBrands(): Brand[] {
  const state = registryService.getState();
  const map = new Map<string, Brand>();
  BRANDS_DB.forEach(b => map.set(b.id, b));
  Object.values(state.brands).forEach(b => map.set(b.id, b));
  return Array.from(map.values());
}

function getMergedModels(includeUnpublished = false): VehicleModel[] {
  const state = registryService.getState();
  const deleted = new Set(state.deletedVehicleIds);
  const map = new Map<string, VehicleModel>();

  MODELS_DB.forEach(m => {
    if (!deleted.has(m.id)) {
      map.set(m.id, mergeModelWithMeta(m));
    }
  });

  Object.values(state.vehicles).forEach(bundle => {
    if (!deleted.has(bundle.model.id)) {
      map.set(bundle.model.id, mergeModelWithMeta(bundle.model));
    }
  });

  return Array.from(map.values()).filter(m => m.active && (includeUnpublished || m.isPublished !== false));
}

export const vehicleDb = {
  // Brand Queries
  getAllBrands(): Brand[] {
    return getMergedBrands().filter(b => b.active);
  },
  getBrandById(id: string): Brand | undefined {
    return getMergedBrands().find(b => b.id === id);
  },
  getBrandBySlug(slug: string): Brand | undefined {
    const norm = slugify(slug);
    return getMergedBrands().find(b => slugify(b.slug) === norm || slugify(b.name) === norm);
  },

  // Model Queries
  getAllModels(includeDiscontinuedAndUpcoming = true, includeUnpublished = false): VehicleModel[] {
    const all = getMergedModels(includeUnpublished);
    if (includeDiscontinuedAndUpcoming) {
      return all;
    }
    return all.filter(m => m.marketStatus === 'current');
  },

  getModelsByBrandId(brandId: string, includeUnpublished = false): VehicleModel[] {
    return getMergedModels(includeUnpublished).filter(m => m.brandId === brandId);
  },

  getModelsByMarketStatus(status: MarketStatus): VehicleModel[] {
    return getMergedModels(false).filter(m => m.marketStatus === status);
  },

  getModelById(id: string, includeUnpublished = true): VehicleModel | undefined {
    return getMergedModels(includeUnpublished).find(m => m.id === id || slugify(m.id) === slugify(id));
  },

  /**
   * CANONICAL & RESILIENT MODEL SLUG LOOKUP ENGINE
   */
  getModelBySlug(rawBrandSlug: string, rawModelSlug: string): VehicleModel | undefined {
    if (!rawBrandSlug || !rawModelSlug) return undefined;

    const normBrand = slugify(rawBrandSlug);
    const normModel = slugify(rawModelSlug);

    const brand = this.getBrandBySlug(normBrand);

    return getMergedModels(true).find(m => {
      const mBrand = this.getBrandById(m.brandId);
      const mBrandSlug = mBrand ? slugify(mBrand.name) : '';
      const mModelSlug = slugify(m.slug);
      const mNameSlug = slugify(m.name);

      const brandMatches = !brand || m.brandId === brand.id || mBrandSlug === normBrand;
      if (!brandMatches) return false;

      if (mModelSlug === normModel || mNameSlug === normModel || slugify(m.id) === normModel) {
        return true;
      }

      if (mBrand) {
        const brandNameSlug = slugify(mBrand.name);
        const parts = brandNameSlug.split('-');
        for (const part of parts) {
          if (part.length > 2 && normModel.startsWith(part + '-')) {
            const stripped = normModel.replace(new RegExp(`^(${parts.join('|')})+[-]?`, 'g'), '');
            if (mModelSlug === stripped || mNameSlug === stripped) return true;
          }
        }
      }

      return false;
    });
  },

  // 10-Angle Image Gallery Records (no fake angle duplication!)
  getVehicleImageRecords(modelId: string): VehicleImageRecord[] {
    const custom = registryService.getImagesForVehicle(modelId);
    if (custom.length > 0) {
      return [...custom].sort((a, b) => (a.isPrimary ? -1 : b.isPrimary ? 1 : a.sortOrder - b.sortOrder));
    }
    const verified = VERIFIED_IMAGES_DB[modelId];
    if (verified && verified.length > 0) {
      return [...verified].sort((a, b) => (a.isPrimary ? -1 : b.isPrimary ? 1 : a.sortOrder - b.sortOrder));
    }
    const model = this.getModelById(modelId);
    if (!model) return [];

    const records: VehicleImageRecord[] = [];
    if (model.heroImage) {
      records.push({
        id: `img-${model.id}-hero`,
        vehicleId: model.id,
        imageType: 'front_three_quarter',
        imageUrl: model.heroImage,
        caption: `${model.name} — Front Three-Quarter View`,
        sourceUrl: model.officialWebsiteUrl,
        attribution: model.dataStatus === 'verified' ? 'Manufacturer / Auto Media Reference' : 'Third-Party Auto Press Reference',
        verificationStatus: model.verificationStatus || 'third_party_reported',
        isPrimary: true,
        sortOrder: 0
      });
    }
    return records;
  },

  // Variant Queries
  getVariantsByModelId(modelId: string): Variant[] {
    const customBundle = registryService.getState().vehicles[modelId];
    if (customBundle?.variants && customBundle.variants.length > 0) {
      return customBundle.variants.filter(v => v.active);
    }
    const explicit = VARIANTS_DB.filter(v => v.modelId === modelId && v.active);
    if (explicit.length > 0) return explicit;
    const model = this.getModelById(modelId);
    return model ? buildDefaultVariantsForModel(model) : [];
  },

  getVariantBySlug(brandSlug: string, modelSlug: string, variantSlug: string): { model: VehicleModel; variant: Variant } | undefined {
    const model = this.getModelBySlug(brandSlug, modelSlug);
    if (!model) return undefined;
    const normVar = slugify(variantSlug);
    const modelVariants = this.getVariantsByModelId(model.id);
    const variant = modelVariants.find(v => slugify(v.slug) === normVar || slugify(v.name) === normVar || slugify(v.id) === normVar);
    if (!variant) return undefined;
    return { model, variant };
  },

  // Complete Aggregated Composite Data Engine
  getCompleteVehicleDataByModelId(modelId: string): CompleteVehicleData | undefined {
    const model = this.getModelById(modelId, true);
    if (!model) return undefined;
    const brand = this.getBrandById(model.brandId);
    if (!brand) return undefined;

    const customBundle = registryService.getState().vehicles[modelId];
    const variants = this.getVariantsByModelId(modelId);

    const safety = customBundle?.safety || SAFETY_PROFILES_DB[modelId] || {
      id: `safe-${modelId}`,
      modelId,
      officialNcapRating: null,
      ncapTestingAgency: 'Pending Assessment',
      adultProtectionPercentage: null,
      childProtectionPercentage: null,
      airbagCount: 6,
      abs: true,
      esc: true,
      hillHold: true,
      tractionControl: true,
      rearCamera: true,
      parkingSensors: true,
      camera360: false,
      hasADAS: false,
      blindSpotMonitoring: false,
      laneKeepAssist: false,
      adaptiveCruiseControl: false,
      autonomousEmergencyBraking: false,
      isofixChildSeatMounts: true,
      tpms: false,
      dataQuality: 'ESTIMATED'
    };

    const scores = customBundle?.scores || DRIVEIQ_SCORES_DB[modelId] || {
      safetyScore: 80,
      comfortScore: 82,
      performanceScore: 80,
      featureScore: 82,
      reliabilityScore: 85,
      maintenanceScore: 82,
      ownershipScore: 84,
      resaleScore: 80,
      citySuitability: 8,
      highwaySuitability: 8,
      familySuitability: 8,
      valueForMoneyScore: 84
    };

    const ownership = customBundle?.ownership || OWNERSHIP_PROFILES_DB[modelId] || {
      modelId,
      annualMaintenanceEstRs: 10000,
      annualInsuranceEstRs: 35000,
      warrantyYears: 3,
      warrantyKm: 100000,
      serviceIntervalMonths: 12,
      serviceIntervalKm: 10000,
      partsAvailabilityScore: 85,
      serviceNetworkScore: 85
    };

    const resale = customBundle?.resale || RESALE_PROFILES_DB[modelId] || {
      modelId,
      resaleAfter1YearPercent: 82,
      resaleAfter3YearsPercent: 72,
      resaleAfter5YearsPercent: 60,
      annualDepreciationRatePct: 8.0,
      resaleConfidence: 'Medium'
    };

    const defaultVariant = variants[0];
    const featuresMap: Record<string, FeatureStatus> = {};
    if (defaultVariant) {
      VARIANT_FEATURES_DB.filter(vf => vf.variantId === defaultVariant.id).forEach(vf => {
        featuresMap[vf.featureId] = vf.status;
      });
    }

    return {
      model,
      brand,
      variants,
      safety,
      scores,
      ownership,
      resale,
      featuresMap
    };
  },

  // DATABASE HEALTH & ROUTE VALIDATION AUDIT REPORT
  getDatabaseHealthReport(): DatabaseHealthReport {
    const brands = this.getAllBrands();
    const models = getMergedModels(true);
    const allVariantsCount = models.reduce((sum, m) => sum + this.getVariantsByModelId(m.id).length, 0);

    const currentModelsCount = models.filter(m => m.marketStatus === 'current').length;
    const discontinuedModelsCount = models.filter(m => m.marketStatus === 'discontinued').length;
    const upcomingModelsCount = models.filter(m => m.marketStatus === 'upcoming').length;
    const totalEVs = models.filter(m => m.availableFuelTypes.includes('Electric')).length;

    const missingImagesCount = models.filter(m => !m.heroImage).length;
    const missingPricingCount = models.filter(m => m.startingPriceLakhs <= 0).length;
    const missingSpecificationsCount = models.filter(m => !m.description).length;

    const seenCanonicalRoutes = new Set<string>();
    const routeErrors: string[] = [];
    let validRoutesCount = 0;
    let duplicateSlugsCount = 0;

    models.forEach(m => {
      const brand = this.getBrandById(m.brandId);
      if (!brand) {
        routeErrors.push(`Model ${m.name} (${m.id}) has invalid brandId ${m.brandId}`);
        return;
      }
      const bSlug = getCanonicalBrandSlug(brand.name);
      const mSlug = getCanonicalModelSlug(m.name, brand.name);
      const route = getVehicleCanonicalRoute(brand.name, m.name, mSlug, bSlug);

      if (seenCanonicalRoutes.has(route)) {
        duplicateSlugsCount++;
        routeErrors.push(`Duplicate canonical route detected: ${route}`);
      } else {
        seenCanonicalRoutes.add(route);
        validRoutesCount++;
      }
    });

    const dataHealthScore = Math.max(0, 100 - (missingImagesCount * 5 + missingPricingCount * 5 + duplicateSlugsCount * 10));

    return {
      totalBrands: brands.length,
      totalModels: models.length,
      totalVariants: allVariantsCount,
      totalEVs,
      currentModelsCount,
      discontinuedModelsCount,
      upcomingModelsCount,
      missingImagesCount,
      missingPricingCount,
      missingSpecificationsCount,
      dataHealthScore,
      routeValidation: {
        totalRoutesTested: models.length,
        validRoutesCount,
        duplicateSlugsCount,
        errors: routeErrors
      }
    };
  }
};
