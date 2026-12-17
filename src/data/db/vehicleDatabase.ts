import { BRANDS_DB } from './brands';
import { MODELS_DB } from './models';
import { VARIANTS_DB } from './variants';
import { VARIANT_FEATURES_DB } from './variantFeatures';
import { SAFETY_PROFILES_DB } from './safetyProfiles';
import { OWNERSHIP_PROFILES_DB } from './ownershipProfiles';
import { RESALE_PROFILES_DB } from './resaleProfiles';
import { DRIVEIQ_SCORES_DB } from './driveiqScores';
import { Brand, VehicleModel, Variant, CompleteVehicleData, FeatureStatus, MarketStatus } from '../../types/database';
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

export const vehicleDb = {
  // Brand Queries
  getAllBrands(): Brand[] {
    return BRANDS_DB.filter(b => b.active);
  },
  getBrandById(id: string): Brand | undefined {
    return BRANDS_DB.find(b => b.id === id);
  },
  getBrandBySlug(slug: string): Brand | undefined {
    const norm = slugify(slug);
    return BRANDS_DB.find(b => slugify(b.slug) === norm || slugify(b.name) === norm);
  },

  // Model Queries
  getAllModels(includeDiscontinuedAndUpcoming = true): VehicleModel[] {
    if (includeDiscontinuedAndUpcoming) {
      return MODELS_DB.filter(m => m.active);
    }
    return MODELS_DB.filter(m => m.active && m.marketStatus === 'current');
  },

  getModelsByMarketStatus(status: MarketStatus): VehicleModel[] {
    return MODELS_DB.filter(m => m.active && m.marketStatus === status);
  },

  getModelById(id: string): VehicleModel | undefined {
    return MODELS_DB.find(m => m.id === id || slugify(m.id) === slugify(id));
  },

  /**
   * CANONICAL & RESILIENT MODEL SLUG LOOKUP ENGINE
   * Resolves URLs like:
   *  - /cars/maruti-suzuki/alto-k10 (Canonical)
   *  - /cars/maruti-suzuki/suzuki-alto-k10 (Legacy fallback)
   */
  getModelBySlug(rawBrandSlug: string, rawModelSlug: string): VehicleModel | undefined {
    if (!rawBrandSlug || !rawModelSlug) return undefined;

    const normBrand = slugify(rawBrandSlug);
    const normModel = slugify(rawModelSlug);

    // 1. Resolve Brand
    const brand = this.getBrandBySlug(normBrand);

    // 2. Search Models
    return MODELS_DB.find(m => {
      const mBrand = this.getBrandById(m.brandId);
      const mBrandSlug = mBrand ? slugify(mBrand.name) : '';
      const mModelSlug = slugify(m.slug);
      const mNameSlug = slugify(m.name);

      // Check Brand Alignment
      const brandMatches = !brand || m.brandId === brand.id || mBrandSlug === normBrand;
      if (!brandMatches) return false;

      // Check Direct Slug / Name Match
      if (mModelSlug === normModel || mNameSlug === normModel || slugify(m.id) === normModel) {
        return true;
      }

      // Legacy fallback: Handle redundant brand prefix in modelSlug (e.g. "suzuki-alto-k10")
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

  // Variant Queries
  getVariantsByModelId(modelId: string): Variant[] {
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
    const model = this.getModelById(modelId);
    if (!model) return undefined;
    const brand = this.getBrandById(model.brandId);
    if (!brand) return undefined;

    const variants = this.getVariantsByModelId(modelId);
    const safety = SAFETY_PROFILES_DB[modelId] || {
      id: `safe-${modelId}`,
      modelId,
      officialNcapRating: null,
      ncapTestingAgency: 'Untested / Pending',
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
      tpms: true,
      dataQuality: 'DEMO'
    };

    const scores = DRIVEIQ_SCORES_DB[modelId] || {
      safetyScore: 80,
      comfortScore: 85,
      performanceScore: 82,
      featureScore: 88,
      reliabilityScore: 88,
      maintenanceScore: 85,
      ownershipScore: 86,
      resaleScore: 85,
      citySuitability: 9,
      highwaySuitability: 8,
      familySuitability: 9,
      valueForMoneyScore: 88
    };

    const ownership = OWNERSHIP_PROFILES_DB[modelId] || {
      modelId,
      annualMaintenanceEstRs: 10000,
      annualInsuranceEstRs: 35000,
      warrantyYears: 3,
      warrantyKm: 100000,
      serviceIntervalMonths: 12,
      serviceIntervalKm: 10000,
      partsAvailabilityScore: 90,
      serviceNetworkScore: 90
    };

    const resale = RESALE_PROFILES_DB[modelId] || {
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
    const models = MODELS_DB.filter(m => m.active);
    const variants = VARIANTS_DB.filter(v => v.active);

    const currentModelsCount = models.filter(m => m.marketStatus === 'current').length;
    const discontinuedModelsCount = models.filter(m => m.marketStatus === 'discontinued').length;
    const upcomingModelsCount = models.filter(m => m.marketStatus === 'upcoming').length;
    const totalEVs = models.filter(m => m.availableFuelTypes.includes('Electric')).length;

    const missingImagesCount = models.filter(m => !m.heroImage).length;
    const missingPricingCount = models.filter(m => m.startingPriceLakhs <= 0).length;
    const missingSpecificationsCount = models.filter(m => !m.description).length;

    // Route & Slug Audit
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
      totalVariants: variants.length,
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
