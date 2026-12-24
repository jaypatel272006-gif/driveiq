import { vehicleDb } from '../data/db/vehicleDatabase';
import { VARIANT_FEATURES_DB } from '../data/db/variantFeatures';
import { Vehicle as UIVehicle, Variant as UIVariant } from '../types/car';
import { getCanonicalBrandSlug, getCanonicalModelSlug, getVehicleCanonicalRoute } from '../utils/slugify';
import { getVehicleImageSet } from '../data/vehicles';

const NO_SUNROOF_MODELS = new Set([
  'model-alto-k10',
  'model-s-presso',
  'model-celerio',
  'model-wagon-r',
  'model-swift',
  'model-baleno',
  'model-glanza',
  'model-fronx',
  'model-ertiga',
  'model-xl6',
  'model-jimny',
  'model-ciaz',
  'model-tiago',
  'model-tiago-ev',
  'model-thar',
  'model-scorpio-classic',
  'model-amaze',
  'model-innova-crysta'
]);

const NO_VENTILATED_MODELS = new Set([
  'model-alto-k10',
  'model-s-presso',
  'model-celerio',
  'model-wagon-r',
  'model-swift',
  'model-dzire',
  'model-baleno',
  'model-glanza',
  'model-fronx',
  'model-brezza',
  'model-ertiga',
  'model-jimny',
  'model-ciaz',
  'model-tiago',
  'model-tiago-ev',
  'model-punch',
  'model-exter',
  'model-i20',
  'model-venue',
  'model-thar',
  'model-scorpio-classic',
  'model-amaze',
  'model-elevate',
  'model-innova-crysta',
  'model-kylaq'
]);

function getExplicitFeatureStatus(variantId: string, featureId: string): 'standard' | 'optional' | 'unavailable' | undefined {
  return VARIANT_FEATURES_DB.find(vf => vf.variantId === variantId && vf.featureId === featureId)?.status;
}

export function convertModelToUIVehicle(modelId: string): UIVehicle | undefined {
  const complete = vehicleDb.getCompleteVehicleDataByModelId(modelId);
  if (!complete) return undefined;

  const { model, brand, variants, safety, scores, ownership, resale } = complete;

  const brandSlug = getCanonicalBrandSlug(brand.name);
  const modelSlug = getCanonicalModelSlug(model.name, brand.name);
  const canonicalRoute = getVehicleCanonicalRoute(brand.name, model.name, modelSlug, brandSlug);

  const imgSet = getVehicleImageSet(model.id, model.heroImage);
  const isEV = model.availableFuelTypes.includes('Electric');

  const uiVariants: UIVariant[] = variants.map((v, idx) => {
    const isEntry = idx === 0 && variants.length > 1;
    const isTop = idx === variants.length - 1;

    const explicitSunroof = getExplicitFeatureStatus(v.id, 'feat-sunroof');
    const explicitADAS = getExplicitFeatureStatus(v.id, 'feat-adas-l2');
    const explicitVent = getExplicitFeatureStatus(v.id, 'feat-vent-seats');
    const explicit360 = getExplicitFeatureStatus(v.id, 'feat-camera-360');
    const explicitWireless = getExplicitFeatureStatus(v.id, 'feat-wireless-charger');
    const explicitAutoAC = getExplicitFeatureStatus(v.id, 'feat-auto-ac');

    const hasSunroof = explicitSunroof
      ? explicitSunroof === 'standard'
      : !NO_SUNROOF_MODELS.has(model.id) && !isEntry && model.endingPriceLakhs >= 9.0 && (isTop || model.startingPriceLakhs >= 10.5);

    const hasADAS = explicitADAS
      ? explicitADAS === 'standard'
      : safety.hasADAS && (isTop || model.startingPriceLakhs >= 24);

    const hasVentilatedSeats = explicitVent
      ? explicitVent === 'standard'
      : !NO_VENTILATED_MODELS.has(model.id) && isTop && model.endingPriceLakhs >= 12.5;

    const has360Camera = explicit360
      ? explicit360 === 'standard'
      : safety.camera360 && !isEntry;

    const hasWirelessCharger = explicitWireless
      ? explicitWireless === 'standard'
      : !isEntry && model.endingPriceLakhs >= 9.2 && model.id !== 'model-scorpio-classic' && model.id !== 'model-jimny';

    const hasAutoAC = explicitAutoAC
      ? explicitAutoAC === 'standard'
      : model.endingPriceLakhs >= 8.0 && (!isEntry || model.startingPriceLakhs >= 10.5) && model.id !== 'model-scorpio-classic';

    const keyFeatures = [
      hasAutoAC ? 'Automatic Climate Control' : 'Manual AC with Heater',
      v.price.exShowroomPriceLakhs >= 6.5 ? 'Touchscreen Infotainment' : 'Audio / Basic Display',
      hasSunroof ? 'Panoramic / Electric Sunroof' : 'Projector / Halogen Headlamps',
      ...(hasADAS ? ['Level-2 ADAS Suite'] : []),
      ...(has360Camera ? ['360° Surround View Camera'] : []),
      ...(hasVentilatedSeats ? ['Ventilated Front Seats'] : []),
      ...(hasWirelessCharger ? ['Wireless Phone Charger'] : []),
      `${safety.airbagCount} Airbags`
    ];

    return {
      id: v.id,
      name: v.name,
      priceLakhs: v.price.exShowroomPriceLakhs,
      fuel: v.fuelType,
      transmission: v.transmission,
      mileageKmpl: v.specifications.claimedMileageKmpl ?? v.specifications.claimedRangeKm ?? 0,
      powerBhp: v.specifications.powerBhp,
      torqueNm: v.specifications.torqueNm,
      engineDisplacementCc: v.specifications.engineDisplacementCc,
      batteryCapacityKwh: v.specifications.batteryCapacityKwh,
      keyFeatures,
      hasSunroof,
      hasADAS,
      hasVentilatedSeats,
      has360Camera,
      hasWirelessCharger,
      hasAutoAC,
      airbagCount: safety.airbagCount
    };
  });

  const leadSpec = variants[0]?.specifications;
  const topSpec = variants[variants.length - 1]?.specifications || leadSpec;
  const bootSpace = leadSpec?.bootSpaceLiters ?? 0;
  const groundClearance = leadSpec?.groundClearanceMm ?? 0;
  const peakPower = Math.max(...variants.map(v => v.specifications.powerBhp));
  const peakRange = Math.max(...variants.map(v => v.specifications.claimedRangeKm || 0));
  const peakMileage = Math.max(...variants.map(v => v.specifications.claimedMileageKmpl || 0));

  // Build real, car-specific pros and cons from verified attributes
  const pros: string[] = [];
  if (safety.officialNcapRating === 5) {
    pros.push(`5-Star crash safety rating (${safety.ncapTestingAgency})`);
  } else if (safety.airbagCount >= 6) {
    pros.push(`${safety.airbagCount} airbags with ESC & hill-hold safety kit`);
  }
  if (isEV && peakRange > 0) {
    pros.push(`Zero tailpipe emissions with up to ${peakRange} km claimed range`);
  } else if (peakMileage >= 23) {
    pros.push(`Strong efficiency up to ${peakMileage} km/l (ARAI claimed)`);
  } else if (peakPower >= 150) {
    pros.push(`Punchy powertrain producing up to ${peakPower} bhp`);
  }
  if (ownership.annualMaintenanceEstRs <= 7000) {
    pros.push(`Low annual upkeep (~₹${ownership.annualMaintenanceEstRs.toLocaleString('en-IN')}/yr)`);
  } else if (bootSpace >= 440) {
    pros.push(`Spacious ${bootSpace}L boot suited for highway touring`);
  } else if (resale.resaleAfter5YearsPercent >= 66) {
    pros.push(`Strong 5-year resale retention (~${resale.resaleAfter5YearsPercent}%)`);
  }
  if (groundClearance >= 200) {
    pros.push(`High ${groundClearance} mm ground clearance for rough roads`);
  }
  if (pros.length < 2) {
    pros.push(`Practical ${model.bodyType.toLowerCase()} layout backed by ${ownership.warrantyYears}-yr warranty`);
  }

  const cons: string[] = [];
  if (safety.officialNcapRating !== null && safety.officialNcapRating <= 2) {
    cons.push(`Low ${safety.officialNcapRating}-Star Global NCAP crash test score`);
  }
  if (!isEV && peakMileage > 0 && peakMileage < 15.5) {
    cons.push(`Modest fuel efficiency (~${peakMileage} km/l claimed)`);
  }
  if (bootSpace > 0 && bootSpace < 260) {
    cons.push(`Compact ${bootSpace}L boot space with all seats up`);
  }
  if (ownership.annualMaintenanceEstRs >= 18000) {
    cons.push(`Higher scheduled service cost (~₹${ownership.annualMaintenanceEstRs.toLocaleString('en-IN')}/yr)`);
  }
  if (model.endingPriceLakhs - model.startingPriceLakhs >= 6) {
    cons.push(`Top trims climb up to ₹${model.endingPriceLakhs}L ex-showroom`);
  }
  if (isEV && peakRange > 0 && peakRange < 340) {
    cons.push(`Best suited to city commutes (${peakRange} km claimed range)`);
  }
  if (cons.length === 0) {
    cons.push(`Top variant reaches ₹${model.endingPriceLakhs}L ex-showroom`);
  }

  const technologyScore = Math.min(
    99,
    Math.round(scores.featureScore + (safety.hasADAS ? 3 : 0) + (isEV ? 2 : 0) - (topSpec?.powerBhp < 80 && !isEV ? 2 : 0))
  );

  const ratingLabel = safety.officialNcapRating
    ? `${safety.officialNcapRating}-Star ${safety.ncapTestingAgency?.split('(')[0].trim() || 'NCAP'}`
    : `${safety.airbagCount} Airbags`;

  return {
    id: model.id,
    name: `${brand.name} ${model.name}`,
    brand: brand.name,
    brandId: brand.id,
    brandSlug,
    slug: modelSlug,
    canonicalRoute,
    startingPriceLakhs: model.startingPriceLakhs,
    maxPriceLakhs: model.endingPriceLakhs,
    bodyType: model.bodyType as any,
    marketStatus: model.marketStatus,
    generation: model.generation,
    modelYear: model.modelYear,
    launchDate: model.launchDate,
    launchCategory: model.launchCategory,
    launchStatusLabel: model.launchStatusLabel,
    officialWebsiteUrl: model.officialWebsiteUrl || brand.website,
    verificationStatus: model.verificationStatus,
    lastUpdated: model.lastUpdated,
    isPublished: model.isPublished,
    popularityScore: model.popularityScore,
    image: imgSet.hero,
    images: imgSet,
    fuelTypes: model.availableFuelTypes as any[],
    transmissions: model.availableTransmissions as any[],
    seatingCapacity: model.seatingCapacity,
    bootSpaceLiters: bootSpace,
    groundClearanceMm: groundClearance,
    ncapRating: safety.officialNcapRating ?? 0,
    ncapTestAgency: safety.ncapTestingAgency || 'Pending Assessment',
    citySuitability: scores.citySuitability,
    highwaySuitability: scores.highwaySuitability,
    familySuitability: scores.familySuitability,
    safetyScore: scores.safetyScore,
    comfortScore: scores.comfortScore,
    performanceScore: scores.performanceScore,
    featureScore: scores.featureScore,
    reliabilityScore: scores.reliabilityScore,
    maintenanceScore: scores.maintenanceScore,
    resaleScore: scores.resaleScore,
    technologyScore,
    annualMaintenanceEstRs: ownership.annualMaintenanceEstRs,
    annualInsuranceEstRs: ownership.annualInsuranceEstRs,
    resaleValue5YrPercent: resale.resaleAfter5YearsPercent,
    warrantyYears: ownership.warrantyYears,
    warrantyKm: ownership.warrantyKm,
    variants: uiVariants,
    overview: model.description,
    pros: pros.slice(0, 3),
    cons: cons.slice(0, 2),
    aiVerdict: `${ratingLabel} • Up to ${peakPower} bhp • ${
      isEV ? `${peakRange} km claimed range` : `${peakMileage} km/l claimed`
    }. Strongest in ${
      scores.citySuitability >= scores.highwaySuitability ? 'urban commuting' : 'highway touring'
    }.`
  };
}

export function getAllUIVehicles(): UIVehicle[] {
  const models = vehicleDb.getAllModels();
  return models.map(m => convertModelToUIVehicle(m.id)).filter(Boolean) as UIVehicle[];
}
