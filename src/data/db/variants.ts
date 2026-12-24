import { FuelType, TransmissionType, Variant } from '../../types/database';

/*
================================================================================
DRIVEIQ — REAL-WORLD VARIANT & SPECIFICATION DATABASE (ALL 65 MODELS)
================================================================================
Each model below lists real Indian-market dimensions (mm), weight (kg), boot (L),
ground clearance (mm), tank (L), warranty, and real trim variants with exact
powertrain outputs (cc, cylinders, BHP, Nm, ARAI mileage / MIDC range, kWh).

To update any car manually, find its `model-...` key below and edit the numbers.
Changes automatically flow to /cars, /compare, /find-my-car, calculators, and
every model/variant detail page.
================================================================================
*/

interface TrimInput {
  id?: string;
  name: string;
  slug: string;
  priceLakhs: number;
  fuel: FuelType;
  tx: TransmissionType;
  powerBhp: number;
  torqueNm: number;
  zeroToHundredSec: number;
  topSpeedKmph: number;
  kerbWeightKg?: number;
  bootSpaceLiters?: number;
  // ICE / Hybrid
  cc?: number | null;
  cylinders?: number | null;
  mileageKmpl?: number | null;
  fuelTankLiters?: number | null;
  // EV
  batteryKwh?: number | null;
  claimedRangeKm?: number | null;
  realWorldRangeKm?: number | null;
  chargingHours?: number | null;
  fastCharging?: boolean;
  homeCostPerKm?: number | null;
  priceStatus?: 'VERIFIED' | 'ESTIMATED';
}

interface ModelSpecEntry {
  lengthMm: number;
  widthMm: number;
  heightMm: number;
  wheelbaseMm: number;
  groundClearanceMm: number;
  kerbWeightKg: number;
  seatingCapacity: number;
  bootSpaceLiters: number;
  fuelTankLiters: number | null;
  warrantyYears: number;
  warrantyKm: number;
  trims: TrimInput[];
}

function toVariant(modelId: string, base: ModelSpecEntry, trim: TrimInput): Variant {
  const isEV = trim.fuel === 'Electric';
  const rtoRate = isEV ? 0.025 : trim.priceLakhs >= 20 ? 0.12 : trim.priceLakhs >= 10 ? 0.10 : 0.08;
  const registrationEstRs = Math.round(trim.priceLakhs * 100000 * rtoRate);
  const insuranceEstRs = Math.round(Math.max(18000, trim.priceLakhs * 100000 * (isEV ? 0.027 : 0.029)));
  const taxesEstRs = Math.round(trim.priceLakhs >= 10 ? trim.priceLakhs * 1000 : trim.priceLakhs * 500);
  const optionalAccessoriesEstRs = trim.priceLakhs >= 20 ? 18000 : trim.priceLakhs >= 10 ? 12000 : 8000;
  const estimatedOnRoadPriceLakhs = Number(
    (trim.priceLakhs + (registrationEstRs + insuranceEstRs + taxesEstRs) / 100000).toFixed(2)
  );

  return {
    id: trim.id || `var-${trim.slug}`,
    modelId,
    name: trim.name,
    slug: trim.slug,
    price: {
      exShowroomPriceLakhs: trim.priceLakhs,
      estimatedOnRoadPriceLakhs,
      insuranceEstRs,
      registrationEstRs,
      taxesEstRs,
      optionalAccessoriesEstRs,
      priceStatus: trim.priceStatus || 'VERIFIED'
    },
    fuelType: trim.fuel,
    transmission: trim.tx,
    specifications: {
      lengthMm: base.lengthMm,
      widthMm: base.widthMm,
      heightMm: base.heightMm,
      wheelbaseMm: base.wheelbaseMm,
      groundClearanceMm: base.groundClearanceMm,
      kerbWeightKg: trim.kerbWeightKg ?? base.kerbWeightKg,
      seatingCapacity: base.seatingCapacity,
      bootSpaceLiters: trim.bootSpaceLiters ?? base.bootSpaceLiters,
      fuelTankCapacityLiters: isEV ? null : (trim.fuelTankLiters ?? base.fuelTankLiters),
      powerBhp: trim.powerBhp,
      torqueNm: trim.torqueNm,
      acceleration0To100Sec: trim.zeroToHundredSec,
      topSpeedKmph: trim.topSpeedKmph,
      claimedMileageKmpl: isEV ? null : (trim.mileageKmpl ?? null),
      claimedRangeKm: isEV ? (trim.claimedRangeKm ?? null) : null,
      realWorldRangeKm: isEV ? (trim.realWorldRangeKm ?? null) : null,
      batteryCapacityKwh: isEV ? (trim.batteryKwh ?? null) : null,
      chargingTimeHours: isEV ? (trim.chargingHours ?? null) : null,
      fastChargingSupport: isEV ? Boolean(trim.fastCharging) : false,
      homeChargingCostPerKm: isEV ? (trim.homeCostPerKm ?? 1.15) : null,
      engineDisplacementCc: isEV ? null : (trim.cc ?? null),
      cylinderCount: isEV ? null : (trim.cylinders ?? null)
    },
    warrantyYears: base.warrantyYears,
    warrantyKm: base.warrantyKm,
    active: true
  };
}

export const MODEL_SPECS_CATALOG: Record<string, ModelSpecEntry> = {
  // ==========================================================================
  // 1. MARUTI SUZUKI
  // ==========================================================================
  'model-alto-k10': {
    lengthMm: 3530, widthMm: 1490, heightMm: 1520, wheelbaseMm: 2380, groundClearanceMm: 160,
    kerbWeightKg: 745, seatingCapacity: 5, bootSpaceLiters: 214, fuelTankLiters: 27,
    warrantyYears: 2, warrantyKm: 40000,
    trims: [
      { name: 'Alto K10 LXi 1.0 Petrol MT', slug: 'alto-k10-lxi-mt', priceLakhs: 4.83, fuel: 'Petrol', tx: 'Manual', powerBhp: 66, torqueNm: 89, cc: 998, cylinders: 3, mileageKmpl: 24.39, zeroToHundredSec: 14.5, topSpeedKmph: 145 },
      { name: 'Alto K10 VXi Plus 1.0 AGS AMT', slug: 'alto-k10-vxi-plus-amt', priceLakhs: 5.8, fuel: 'Petrol', tx: 'AMT', powerBhp: 66, torqueNm: 89, cc: 998, cylinders: 3, mileageKmpl: 24.9, kerbWeightKg: 758, zeroToHundredSec: 15.1, topSpeedKmph: 145 },
      { name: 'Alto K10 VXi S-CNG MT', slug: 'alto-k10-vxi-cng-mt', priceLakhs: 5.96, fuel: 'CNG', tx: 'Manual', powerBhp: 56, torqueNm: 82, cc: 998, cylinders: 3, mileageKmpl: 33.85, kerbWeightKg: 810, bootSpaceLiters: 110, zeroToHundredSec: 17.2, topSpeedKmph: 135 }
    ]
  },
  'model-s-presso': {
    lengthMm: 3565, widthMm: 1520, heightMm: 1567, wheelbaseMm: 2380, groundClearanceMm: 180,
    kerbWeightKg: 750, seatingCapacity: 5, bootSpaceLiters: 270, fuelTankLiters: 27,
    warrantyYears: 2, warrantyKm: 40000,
    trims: [
      { name: 'S-Presso Std 1.0 Petrol MT', slug: 's-presso-std-mt', priceLakhs: 4.26, fuel: 'Petrol', tx: 'Manual', powerBhp: 66, torqueNm: 89, cc: 998, cylinders: 3, mileageKmpl: 24.12, zeroToHundredSec: 14.8, topSpeedKmph: 148 },
      { name: 'S-Presso VXi Plus 1.0 AGS AMT', slug: 's-presso-vxi-plus-amt', priceLakhs: 5.99, fuel: 'Petrol', tx: 'AMT', powerBhp: 66, torqueNm: 89, cc: 998, cylinders: 3, mileageKmpl: 25.3, kerbWeightKg: 765, zeroToHundredSec: 15.4, topSpeedKmph: 148 },
      { name: 'S-Presso VXi S-CNG MT', slug: 's-presso-vxi-cng-mt', priceLakhs: 6.12, fuel: 'CNG', tx: 'Manual', powerBhp: 56, torqueNm: 82, cc: 998, cylinders: 3, mileageKmpl: 32.73, kerbWeightKg: 820, bootSpaceLiters: 120, zeroToHundredSec: 17.5, topSpeedKmph: 138 }
    ]
  },
  'model-celerio': {
    lengthMm: 3695, widthMm: 1655, heightMm: 1555, wheelbaseMm: 2435, groundClearanceMm: 170,
    kerbWeightKg: 810, seatingCapacity: 5, bootSpaceLiters: 313, fuelTankLiters: 32,
    warrantyYears: 2, warrantyKm: 40000,
    trims: [
      { name: 'Celerio LXi 1.0 Petrol MT', slug: 'celerio-lxi-mt', priceLakhs: 5.37, fuel: 'Petrol', tx: 'Manual', powerBhp: 66, torqueNm: 89, cc: 998, cylinders: 3, mileageKmpl: 25.24, zeroToHundredSec: 14.3, topSpeedKmph: 150 },
      { name: 'Celerio ZXi Plus 1.0 AGS AMT', slug: 'celerio-zxi-plus-amt', priceLakhs: 7.09, fuel: 'Petrol', tx: 'AMT', powerBhp: 66, torqueNm: 89, cc: 998, cylinders: 3, mileageKmpl: 26.68, kerbWeightKg: 825, zeroToHundredSec: 14.9, topSpeedKmph: 150 },
      { name: 'Celerio VXi S-CNG MT', slug: 'celerio-vxi-cng-mt', priceLakhs: 6.74, fuel: 'CNG', tx: 'Manual', powerBhp: 56, torqueNm: 82, cc: 998, cylinders: 3, mileageKmpl: 34.43, kerbWeightKg: 890, bootSpaceLiters: 145, zeroToHundredSec: 16.8, topSpeedKmph: 140 }
    ]
  },
  'model-wagon-r': {
    lengthMm: 3655, widthMm: 1620, heightMm: 1675, wheelbaseMm: 2435, groundClearanceMm: 165,
    kerbWeightKg: 830, seatingCapacity: 5, bootSpaceLiters: 341, fuelTankLiters: 32,
    warrantyYears: 2, warrantyKm: 40000,
    trims: [
      { name: 'Wagon R LXi 1.0 Petrol MT', slug: 'wagon-r-lxi-mt', priceLakhs: 5.54, fuel: 'Petrol', tx: 'Manual', powerBhp: 66, torqueNm: 89, cc: 998, cylinders: 3, mileageKmpl: 24.35, zeroToHundredSec: 14.6, topSpeedKmph: 150 },
      { name: 'Wagon R VXi 1.0 S-CNG MT', slug: 'wagon-r-vxi-cng-mt', priceLakhs: 6.89, fuel: 'CNG', tx: 'Manual', powerBhp: 56, torqueNm: 82, cc: 998, cylinders: 3, mileageKmpl: 33.47, kerbWeightKg: 905, bootSpaceLiters: 150, zeroToHundredSec: 17.0, topSpeedKmph: 140 },
      { name: 'Wagon R ZXi Plus 1.2 AGS AMT', slug: 'wagon-r-zxi-plus-amt', priceLakhs: 7.38, fuel: 'Petrol', tx: 'AMT', powerBhp: 89, torqueNm: 113, cc: 1197, cylinders: 4, mileageKmpl: 24.43, kerbWeightKg: 855, zeroToHundredSec: 12.1, topSpeedKmph: 160 }
    ]
  },
  'model-swift': {
    lengthMm: 3860, widthMm: 1735, heightMm: 1520, wheelbaseMm: 2450, groundClearanceMm: 163,
    kerbWeightKg: 920, seatingCapacity: 5, bootSpaceLiters: 265, fuelTankLiters: 37,
    warrantyYears: 2, warrantyKm: 40000,
    trims: [
      { name: 'Swift LXi 1.2 Z12E MT', slug: 'swift-lxi-mt', priceLakhs: 6.49, fuel: 'Petrol', tx: 'Manual', powerBhp: 81, torqueNm: 112, cc: 1197, cylinders: 3, mileageKmpl: 24.8, zeroToHundredSec: 12.4, topSpeedKmph: 165 },
      { name: 'Swift VXi Opt 1.2 S-CNG MT', slug: 'swift-vxi-opt-cng', priceLakhs: 8.46, fuel: 'CNG', tx: 'Manual', powerBhp: 69, torqueNm: 102, cc: 1197, cylinders: 3, mileageKmpl: 32.85, kerbWeightKg: 1005, bootSpaceLiters: 120, zeroToHundredSec: 14.8, topSpeedKmph: 152 },
      { name: 'Swift ZXi Plus 1.2 AGS AMT', slug: 'swift-zxi-plus-amt', priceLakhs: 9.64, fuel: 'Petrol', tx: 'AMT', powerBhp: 81, torqueNm: 112, cc: 1197, cylinders: 3, mileageKmpl: 25.75, kerbWeightKg: 935, zeroToHundredSec: 12.9, topSpeedKmph: 165 }
    ]
  },
  'model-dzire': {
    lengthMm: 3995, widthMm: 1735, heightMm: 1525, wheelbaseMm: 2450, groundClearanceMm: 163,
    kerbWeightKg: 940, seatingCapacity: 5, bootSpaceLiters: 382, fuelTankLiters: 37,
    warrantyYears: 2, warrantyKm: 40000,
    trims: [
      { name: 'Dzire LXi 1.2 Z12E MT', slug: 'dzire-lxi-mt', priceLakhs: 6.57, fuel: 'Petrol', tx: 'Manual', powerBhp: 81, torqueNm: 112, cc: 1197, cylinders: 3, mileageKmpl: 24.79, zeroToHundredSec: 12.5, topSpeedKmph: 165 },
      { name: 'Dzire VXi 1.2 S-CNG MT', slug: 'dzire-vxi-cng', priceLakhs: 8.74, fuel: 'CNG', tx: 'Manual', powerBhp: 69, torqueNm: 102, cc: 1197, cylinders: 3, mileageKmpl: 33.73, kerbWeightKg: 1025, bootSpaceLiters: 210, zeroToHundredSec: 15.0, topSpeedKmph: 154 },
      { name: 'Dzire ZXi Plus 1.2 AGS AMT', slug: 'dzire-zxi-plus-amt', priceLakhs: 9.39, fuel: 'Petrol', tx: 'AMT', powerBhp: 81, torqueNm: 112, cc: 1197, cylinders: 3, mileageKmpl: 25.71, kerbWeightKg: 955, zeroToHundredSec: 13.0, topSpeedKmph: 165 }
    ]
  },
  'model-baleno': {
    lengthMm: 3990, widthMm: 1745, heightMm: 1500, wheelbaseMm: 2520, groundClearanceMm: 170,
    kerbWeightKg: 920, seatingCapacity: 5, bootSpaceLiters: 318, fuelTankLiters: 37,
    warrantyYears: 2, warrantyKm: 40000,
    trims: [
      { name: 'Baleno Sigma 1.2 Petrol MT', slug: 'baleno-sigma-mt', priceLakhs: 6.66, fuel: 'Petrol', tx: 'Manual', powerBhp: 89, torqueNm: 113, cc: 1197, cylinders: 4, mileageKmpl: 22.35, zeroToHundredSec: 11.4, topSpeedKmph: 172 },
      { name: 'Baleno Delta 1.2 S-CNG MT', slug: 'baleno-delta-cng', priceLakhs: 8.4, fuel: 'CNG', tx: 'Manual', powerBhp: 76, torqueNm: 99, cc: 1197, cylinders: 4, mileageKmpl: 30.61, kerbWeightKg: 1015, bootSpaceLiters: 175, zeroToHundredSec: 13.9, topSpeedKmph: 160 },
      { name: 'Baleno Alpha 1.2 AGS AMT', slug: 'baleno-alpha-amt', priceLakhs: 9.88, fuel: 'Petrol', tx: 'AMT', powerBhp: 89, torqueNm: 113, cc: 1197, cylinders: 4, mileageKmpl: 22.94, kerbWeightKg: 960, zeroToHundredSec: 12.1, topSpeedKmph: 170 }
    ]
  },
  'model-fronx': {
    lengthMm: 3995, widthMm: 1765, heightMm: 1550, wheelbaseMm: 2520, groundClearanceMm: 190,
    kerbWeightKg: 965, seatingCapacity: 5, bootSpaceLiters: 308, fuelTankLiters: 37,
    warrantyYears: 2, warrantyKm: 40000,
    trims: [
      { name: 'Fronx Sigma 1.2 Petrol MT', slug: 'fronx-sigma-mt', priceLakhs: 7.51, fuel: 'Petrol', tx: 'Manual', powerBhp: 89, torqueNm: 113, cc: 1197, cylinders: 4, mileageKmpl: 21.79, zeroToHundredSec: 11.9, topSpeedKmph: 168 },
      { name: 'Fronx Delta 1.2 S-CNG MT', slug: 'fronx-delta-cng', priceLakhs: 9.32, fuel: 'CNG', tx: 'Manual', powerBhp: 76, torqueNm: 99, cc: 1197, cylinders: 4, mileageKmpl: 28.51, kerbWeightKg: 1055, bootSpaceLiters: 165, zeroToHundredSec: 14.3, topSpeedKmph: 158 },
      { name: 'Fronx Alpha 1.0 Turbo AT', slug: 'fronx-alpha-turbo-at', priceLakhs: 13.04, fuel: 'Petrol', tx: 'Torque Converter', powerBhp: 99, torqueNm: 148, cc: 998, cylinders: 3, mileageKmpl: 20.01, kerbWeightKg: 1045, zeroToHundredSec: 10.6, topSpeedKmph: 180 }
    ]
  },
  'model-brezza': {
    lengthMm: 3995, widthMm: 1790, heightMm: 1685, wheelbaseMm: 2500, groundClearanceMm: 198,
    kerbWeightKg: 1140, seatingCapacity: 5, bootSpaceLiters: 328, fuelTankLiters: 48,
    warrantyYears: 2, warrantyKm: 40000,
    trims: [
      { name: 'Brezza LXi 1.5 Petrol MT', slug: 'brezza-lxi-mt', priceLakhs: 8.34, fuel: 'Petrol', tx: 'Manual', powerBhp: 102, torqueNm: 137, cc: 1462, cylinders: 4, mileageKmpl: 17.38, zeroToHundredSec: 12.1, topSpeedKmph: 170 },
      { name: 'Brezza ZXi 1.5 S-CNG MT', slug: 'brezza-zxi-cng', priceLakhs: 12.09, fuel: 'CNG', tx: 'Manual', powerBhp: 87, torqueNm: 122, cc: 1462, cylinders: 4, mileageKmpl: 25.51, kerbWeightKg: 1235, bootSpaceLiters: 185, zeroToHundredSec: 14.6, topSpeedKmph: 158 },
      { name: 'Brezza ZXi Plus 1.5 AT', slug: 'brezza-zxi-plus-at', priceLakhs: 14.14, fuel: 'Petrol', tx: 'Torque Converter', powerBhp: 102, torqueNm: 137, cc: 1462, cylinders: 4, mileageKmpl: 19.8, kerbWeightKg: 1185, zeroToHundredSec: 12.6, topSpeedKmph: 168 }
    ]
  },
  'model-ertiga': {
    lengthMm: 4395, widthMm: 1735, heightMm: 1690, wheelbaseMm: 2740, groundClearanceMm: 185,
    kerbWeightKg: 1150, seatingCapacity: 7, bootSpaceLiters: 209, fuelTankLiters: 45,
    warrantyYears: 2, warrantyKm: 40000,
    trims: [
      { name: 'Ertiga LXi 1.5 Petrol MT', slug: 'ertiga-lxi-mt', priceLakhs: 8.69, fuel: 'Petrol', tx: 'Manual', powerBhp: 102, torqueNm: 137, cc: 1462, cylinders: 4, mileageKmpl: 20.51, zeroToHundredSec: 12.8, topSpeedKmph: 168 },
      { name: 'Ertiga ZXi 1.5 S-CNG MT', slug: 'ertiga-zxi-cng', priceLakhs: 11.88, fuel: 'CNG', tx: 'Manual', powerBhp: 87, torqueNm: 122, cc: 1462, cylinders: 4, mileageKmpl: 26.11, kerbWeightKg: 1245, bootSpaceLiters: 110, zeroToHundredSec: 15.2, topSpeedKmph: 155 },
      { name: 'Ertiga ZXi Plus 1.5 AT', slug: 'ertiga-zxi-plus-at', priceLakhs: 13.03, fuel: 'Petrol', tx: 'Torque Converter', powerBhp: 102, torqueNm: 137, cc: 1462, cylinders: 4, mileageKmpl: 20.3, kerbWeightKg: 1190, zeroToHundredSec: 13.4, topSpeedKmph: 165 }
    ]
  },
  'model-xl6': {
    lengthMm: 4445, widthMm: 1775, heightMm: 1755, wheelbaseMm: 2740, groundClearanceMm: 180,
    kerbWeightKg: 1180, seatingCapacity: 6, bootSpaceLiters: 209, fuelTankLiters: 45,
    warrantyYears: 2, warrantyKm: 40000,
    trims: [
      { name: 'XL6 Zeta 1.5 Petrol MT', slug: 'xl6-zeta-mt', priceLakhs: 11.61, fuel: 'Petrol', tx: 'Manual', powerBhp: 102, torqueNm: 137, cc: 1462, cylinders: 4, mileageKmpl: 20.97, zeroToHundredSec: 12.9, topSpeedKmph: 168 },
      { name: 'XL6 Zeta 1.5 S-CNG MT', slug: 'xl6-zeta-cng', priceLakhs: 12.56, fuel: 'CNG', tx: 'Manual', powerBhp: 87, torqueNm: 122, cc: 1462, cylinders: 4, mileageKmpl: 26.32, kerbWeightKg: 1270, bootSpaceLiters: 110, zeroToHundredSec: 15.3, topSpeedKmph: 155 },
      { name: 'XL6 Alpha Plus 1.5 AT', slug: 'xl6-alpha-plus-at', priceLakhs: 14.77, fuel: 'Petrol', tx: 'Torque Converter', powerBhp: 102, torqueNm: 137, cc: 1462, cylinders: 4, mileageKmpl: 20.27, kerbWeightKg: 1215, zeroToHundredSec: 13.5, topSpeedKmph: 165 }
    ]
  },
  'model-jimny': {
    lengthMm: 3985, widthMm: 1645, heightMm: 1720, wheelbaseMm: 2590, groundClearanceMm: 210,
    kerbWeightKg: 1195, seatingCapacity: 4, bootSpaceLiters: 208, fuelTankLiters: 40,
    warrantyYears: 2, warrantyKm: 40000,
    trims: [
      { name: 'Jimny Zeta 1.5 4WD MT', slug: 'jimny-zeta-mt', priceLakhs: 12.74, fuel: 'Petrol', tx: 'Manual', powerBhp: 103, torqueNm: 134, cc: 1462, cylinders: 4, mileageKmpl: 16.94, zeroToHundredSec: 13.2, topSpeedKmph: 150 },
      { name: 'Jimny Alpha 1.5 4WD MT', slug: 'jimny-alpha-mt', priceLakhs: 13.69, fuel: 'Petrol', tx: 'Manual', powerBhp: 103, torqueNm: 134, cc: 1462, cylinders: 4, mileageKmpl: 16.94, kerbWeightKg: 1205, zeroToHundredSec: 13.2, topSpeedKmph: 150 },
      { name: 'Jimny Alpha 1.5 4WD AT', slug: 'jimny-alpha-at', priceLakhs: 14.95, fuel: 'Petrol', tx: 'Torque Converter', powerBhp: 103, torqueNm: 134, cc: 1462, cylinders: 4, mileageKmpl: 16.39, kerbWeightKg: 1215, zeroToHundredSec: 14.1, topSpeedKmph: 145 }
    ]
  },
  'model-grand-vitara': {
    lengthMm: 4345, widthMm: 1795, heightMm: 1645, wheelbaseMm: 2600, groundClearanceMm: 210,
    kerbWeightKg: 1185, seatingCapacity: 5, bootSpaceLiters: 373, fuelTankLiters: 45,
    warrantyYears: 2, warrantyKm: 40000,
    trims: [
      { name: 'Grand Vitara Sigma 1.5 MT', slug: 'grand-vitara-sigma-mt', priceLakhs: 10.99, fuel: 'Petrol', tx: 'Manual', powerBhp: 102, torqueNm: 137, cc: 1462, cylinders: 4, mileageKmpl: 21.11, zeroToHundredSec: 12.1, topSpeedKmph: 172 },
      { name: 'Grand Vitara Delta 1.5 S-CNG MT', slug: 'grand-vitara-delta-cng', priceLakhs: 13.15, fuel: 'CNG', tx: 'Manual', powerBhp: 87, torqueNm: 122, cc: 1462, cylinders: 4, mileageKmpl: 26.6, kerbWeightKg: 1275, bootSpaceLiters: 210, zeroToHundredSec: 14.8, topSpeedKmph: 160 },
      { name: 'Grand Vitara Alpha Plus Hybrid e-CVT', slug: 'grand-vitara-alpha-hybrid', priceLakhs: 19.93, fuel: 'Hybrid', tx: 'CVT', powerBhp: 114, torqueNm: 141, cc: 1490, cylinders: 3, mileageKmpl: 27.97, kerbWeightKg: 1295, bootSpaceLiters: 265, zeroToHundredSec: 11.4, topSpeedKmph: 170 }
    ]
  },
  'model-invicto': {
    lengthMm: 4755, widthMm: 1850, heightMm: 1795, wheelbaseMm: 2850, groundClearanceMm: 185,
    kerbWeightKg: 1645, seatingCapacity: 7, bootSpaceLiters: 239, fuelTankLiters: 52,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Invicto Zeta Plus 2.0 Hybrid (7S)', slug: 'invicto-zeta-plus-7s', priceLakhs: 25.21, fuel: 'Hybrid', tx: 'CVT', powerBhp: 184, torqueNm: 206, cc: 1987, cylinders: 4, mileageKmpl: 23.24, zeroToHundredSec: 9.5, topSpeedKmph: 175 },
      { name: 'Invicto Zeta Plus 2.0 Hybrid (8S)', slug: 'invicto-zeta-plus-8s', priceLakhs: 25.26, fuel: 'Hybrid', tx: 'CVT', powerBhp: 184, torqueNm: 206, cc: 1987, cylinders: 4, mileageKmpl: 23.24, kerbWeightKg: 1655, zeroToHundredSec: 9.6, topSpeedKmph: 175 },
      { name: 'Invicto Alpha Plus 2.0 Hybrid (7S)', slug: 'invicto-alpha-plus-7s', priceLakhs: 28.92, fuel: 'Hybrid', tx: 'CVT', powerBhp: 184, torqueNm: 206, cc: 1987, cylinders: 4, mileageKmpl: 23.24, kerbWeightKg: 1685, zeroToHundredSec: 9.5, topSpeedKmph: 175 }
    ]
  },
  'model-ciaz': {
    lengthMm: 4490, widthMm: 1730, heightMm: 1485, wheelbaseMm: 2650, groundClearanceMm: 170,
    kerbWeightKg: 1010, seatingCapacity: 5, bootSpaceLiters: 510, fuelTankLiters: 43,
    warrantyYears: 2, warrantyKm: 40000,
    trims: [
      { name: 'Ciaz Sigma 1.5 Petrol MT', slug: 'ciaz-sigma-mt', priceLakhs: 9.4, fuel: 'Petrol', tx: 'Manual', powerBhp: 103, torqueNm: 138, cc: 1462, cylinders: 4, mileageKmpl: 20.65, zeroToHundredSec: 11.7, topSpeedKmph: 180 },
      { name: 'Ciaz Zeta 1.5 Petrol MT', slug: 'ciaz-zeta-mt', priceLakhs: 10.69, fuel: 'Petrol', tx: 'Manual', powerBhp: 103, torqueNm: 138, cc: 1462, cylinders: 4, mileageKmpl: 20.65, kerbWeightKg: 1020, zeroToHundredSec: 11.7, topSpeedKmph: 180 },
      { name: 'Ciaz Alpha 1.5 Petrol AT', slug: 'ciaz-alpha-at', priceLakhs: 12.3, fuel: 'Petrol', tx: 'Torque Converter', powerBhp: 103, torqueNm: 138, cc: 1462, cylinders: 4, mileageKmpl: 20.04, kerbWeightKg: 1035, zeroToHundredSec: 12.4, topSpeedKmph: 178 }
    ]
  },

  // ==========================================================================
  // 2. TATA MOTORS
  // ==========================================================================
  'model-tiago': {
    lengthMm: 3765, widthMm: 1677, heightMm: 1535, wheelbaseMm: 2400, groundClearanceMm: 170,
    kerbWeightKg: 935, seatingCapacity: 5, bootSpaceLiters: 242, fuelTankLiters: 35,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Tiago XE 1.2 Petrol MT', slug: 'tiago-xe-mt', priceLakhs: 5.65, fuel: 'Petrol', tx: 'Manual', powerBhp: 85, torqueNm: 113, cc: 1199, cylinders: 3, mileageKmpl: 20.09, zeroToHundredSec: 13.8, topSpeedKmph: 155 },
      { name: 'Tiago XT 1.2 iCNG MT', slug: 'tiago-xt-cng', priceLakhs: 7.55, fuel: 'CNG', tx: 'Manual', powerBhp: 72, torqueNm: 95, cc: 1199, cylinders: 3, mileageKmpl: 26.49, kerbWeightKg: 1035, bootSpaceLiters: 125, zeroToHundredSec: 16.0, topSpeedKmph: 145 },
      { name: 'Tiago XZA Plus 1.2 AMT', slug: 'tiago-xza-plus-amt', priceLakhs: 8.9, fuel: 'Petrol', tx: 'AMT', powerBhp: 85, torqueNm: 113, cc: 1199, cylinders: 3, mileageKmpl: 19.43, kerbWeightKg: 965, zeroToHundredSec: 14.3, topSpeedKmph: 155 }
    ]
  },
  'model-tiago-ev': {
    lengthMm: 3825, widthMm: 1684, heightMm: 1562, wheelbaseMm: 2400, groundClearanceMm: 165,
    kerbWeightKg: 1150, seatingCapacity: 5, bootSpaceLiters: 240, fuelTankLiters: null,
    warrantyYears: 8, warrantyKm: 160000,
    trims: [
      { name: 'Tiago EV XE MR (19.2 kWh)', slug: 'tiago-ev-xe-mr', priceLakhs: 7.99, fuel: 'Electric', tx: 'Single Speed', powerBhp: 60, torqueNm: 110, batteryKwh: 19.2, claimedRangeKm: 250, realWorldRangeKm: 190, chargingHours: 6.9, fastCharging: true, homeCostPerKm: 0.95, zeroToHundredSec: 14.8, topSpeedKmph: 120 },
      { name: 'Tiago EV XT LR (24 kWh)', slug: 'tiago-ev-xt-lr', priceLakhs: 10.14, fuel: 'Electric', tx: 'Single Speed', powerBhp: 74, torqueNm: 114, batteryKwh: 24, claimedRangeKm: 315, realWorldRangeKm: 235, chargingHours: 8.7, fastCharging: true, homeCostPerKm: 0.98, kerbWeightKg: 1235, zeroToHundredSec: 11.9, topSpeedKmph: 120 },
      { name: 'Tiago EV XZ Plus Tech Lux LR', slug: 'tiago-ev-xz-plus-lr', priceLakhs: 11.89, fuel: 'Electric', tx: 'Single Speed', powerBhp: 74, torqueNm: 114, batteryKwh: 24, claimedRangeKm: 315, realWorldRangeKm: 235, chargingHours: 3.6, fastCharging: true, homeCostPerKm: 0.98, kerbWeightKg: 1245, zeroToHundredSec: 11.9, topSpeedKmph: 120 }
    ]
  },
  'model-altroz': {
    lengthMm: 3990, widthMm: 1755, heightMm: 1523, wheelbaseMm: 2501, groundClearanceMm: 165,
    kerbWeightKg: 1036, seatingCapacity: 5, bootSpaceLiters: 345, fuelTankLiters: 37,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Altroz Smart 1.2 Petrol MT', slug: 'altroz-smart-mt', priceLakhs: 6.65, fuel: 'Petrol', tx: 'Manual', powerBhp: 87, torqueNm: 115, cc: 1199, cylinders: 3, mileageKmpl: 19.33, zeroToHundredSec: 13.0, topSpeedKmph: 160 },
      { name: 'Altroz Creative 1.5 Diesel MT', slug: 'altroz-creative-diesel-mt', priceLakhs: 9.99, fuel: 'Diesel', tx: 'Manual', powerBhp: 89, torqueNm: 200, cc: 1497, cylinders: 4, mileageKmpl: 23.64, kerbWeightKg: 1150, zeroToHundredSec: 11.5, topSpeedKmph: 170 },
      { name: 'Altroz Accomplished 1.2 DCA', slug: 'altroz-accomplished-dca', priceLakhs: 11.35, fuel: 'Petrol', tx: 'DCT', powerBhp: 87, torqueNm: 115, cc: 1199, cylinders: 3, mileageKmpl: 18.5, kerbWeightKg: 1085, zeroToHundredSec: 13.5, topSpeedKmph: 160 }
    ]
  },
  'model-punch': {
    lengthMm: 3827, widthMm: 1742, heightMm: 1615, wheelbaseMm: 2445, groundClearanceMm: 187,
    kerbWeightKg: 1015, seatingCapacity: 5, bootSpaceLiters: 366, fuelTankLiters: 37,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Punch Pure 1.2 Petrol MT', slug: 'punch-pure-mt', priceLakhs: 6.13, fuel: 'Petrol', tx: 'Manual', powerBhp: 87, torqueNm: 115, cc: 1199, cylinders: 3, mileageKmpl: 20.09, zeroToHundredSec: 13.4, topSpeedKmph: 155 },
      { name: 'Punch Adventure 1.2 iCNG MT', slug: 'punch-adventure-cng', priceLakhs: 8.2, fuel: 'CNG', tx: 'Manual', powerBhp: 72, torqueNm: 103, cc: 1199, cylinders: 3, mileageKmpl: 26.99, kerbWeightKg: 1120, bootSpaceLiters: 210, zeroToHundredSec: 16.0, topSpeedKmph: 145 },
      { name: 'Punch Creative Plus 1.2 AMT', slug: 'punch-creative-plus-amt', priceLakhs: 10.2, fuel: 'Petrol', tx: 'AMT', powerBhp: 87, torqueNm: 115, cc: 1199, cylinders: 3, mileageKmpl: 18.8, kerbWeightKg: 1045, zeroToHundredSec: 14.2, topSpeedKmph: 155 }
    ]
  },
  'model-punch-ev': {
    lengthMm: 3880, widthMm: 1742, heightMm: 1622, wheelbaseMm: 2445, groundClearanceMm: 195,
    kerbWeightKg: 1255, seatingCapacity: 5, bootSpaceLiters: 366, fuelTankLiters: null,
    warrantyYears: 8, warrantyKm: 160000,
    trims: [
      { name: 'Punch EV Smart MR (25 kWh)', slug: 'punch-ev-smart-mr', priceLakhs: 9.99, fuel: 'Electric', tx: 'Single Speed', powerBhp: 80, torqueNm: 114, batteryKwh: 25, claimedRangeKm: 315, realWorldRangeKm: 235, chargingHours: 9.4, fastCharging: true, homeCostPerKm: 1.0, zeroToHundredSec: 13.5, topSpeedKmph: 125 },
      { name: 'Punch EV Adventure LR (35 kWh)', slug: 'punch-ev-adventure-lr', priceLakhs: 12.99, fuel: 'Electric', tx: 'Single Speed', powerBhp: 121, torqueNm: 190, batteryKwh: 35, claimedRangeKm: 421, realWorldRangeKm: 310, chargingHours: 5.0, fastCharging: true, homeCostPerKm: 1.05, kerbWeightKg: 1360, zeroToHundredSec: 9.5, topSpeedKmph: 140 },
      { name: 'Punch EV Empowered Plus LR', slug: 'punch-ev-empowered-plus-lr', priceLakhs: 14.29, fuel: 'Electric', tx: 'Single Speed', powerBhp: 121, torqueNm: 190, batteryKwh: 35, claimedRangeKm: 421, realWorldRangeKm: 310, chargingHours: 5.0, fastCharging: true, homeCostPerKm: 1.05, kerbWeightKg: 1365, zeroToHundredSec: 9.5, topSpeedKmph: 140 }
    ]
  },
  'model-nexon': {
    lengthMm: 3995, widthMm: 1804, heightMm: 1620, wheelbaseMm: 2498, groundClearanceMm: 208,
    kerbWeightKg: 1205, seatingCapacity: 5, bootSpaceLiters: 382, fuelTankLiters: 44,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Nexon Smart 1.2 Turbo Petrol MT', slug: 'nexon-smart-petrol-mt', priceLakhs: 8.0, fuel: 'Petrol', tx: 'Manual', powerBhp: 118, torqueNm: 170, cc: 1199, cylinders: 3, mileageKmpl: 17.44, zeroToHundredSec: 11.4, topSpeedKmph: 178 },
      { name: 'Nexon Creative 1.2 iCNG MT', slug: 'nexon-creative-cng', priceLakhs: 11.99, fuel: 'CNG', tx: 'Manual', powerBhp: 99, torqueNm: 170, cc: 1199, cylinders: 3, mileageKmpl: 24.0, kerbWeightKg: 1315, bootSpaceLiters: 321, zeroToHundredSec: 13.6, topSpeedKmph: 162 },
      { name: 'Nexon Fearless Plus 1.5 Diesel AMT', slug: 'nexon-fearless-diesel-amt', priceLakhs: 15.8, fuel: 'Diesel', tx: 'AMT', powerBhp: 113, torqueNm: 260, cc: 1497, cylinders: 4, mileageKmpl: 24.08, kerbWeightKg: 1310, zeroToHundredSec: 11.2, topSpeedKmph: 180 }
    ]
  },
  'model-nexon-ev': {
    lengthMm: 3995, widthMm: 1804, heightMm: 1620, wheelbaseMm: 2498, groundClearanceMm: 205,
    kerbWeightKg: 1400, seatingCapacity: 5, bootSpaceLiters: 350, fuelTankLiters: null,
    warrantyYears: 8, warrantyKm: 160000,
    trims: [
      { id: 'var-nexon-ev-mr', name: 'Nexon EV Creative Plus MR (30 kWh)', slug: 'nexon-ev-creative-mr', priceLakhs: 12.49, fuel: 'Electric', tx: 'Single Speed', powerBhp: 127, torqueNm: 215, batteryKwh: 30, claimedRangeKm: 325, realWorldRangeKm: 240, chargingHours: 6.5, fastCharging: true, homeCostPerKm: 1.1, kerbWeightKg: 1400, zeroToHundredSec: 9.2, topSpeedKmph: 140 },
      { id: 'var-nexon-ev-lr', name: 'Nexon EV Empowered Plus LR (40.5 kWh)', slug: 'nexon-ev-empowered-lr', priceLakhs: 16.99, fuel: 'Electric', tx: 'Single Speed', powerBhp: 143, torqueNm: 215, batteryKwh: 40.5, claimedRangeKm: 465, realWorldRangeKm: 330, chargingHours: 6.0, fastCharging: true, homeCostPerKm: 1.15, kerbWeightKg: 1445, zeroToHundredSec: 8.9, topSpeedKmph: 150 }
    ]
  },
  'model-curvv': {
    lengthMm: 4308, widthMm: 1810, heightMm: 1630, wheelbaseMm: 2560, groundClearanceMm: 208,
    kerbWeightKg: 1310, seatingCapacity: 5, bootSpaceLiters: 500, fuelTankLiters: 44,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Curvv Smart 1.2 Revotron MT', slug: 'curvv-smart-mt', priceLakhs: 10.0, fuel: 'Petrol', tx: 'Manual', powerBhp: 118, torqueNm: 170, cc: 1199, cylinders: 3, mileageKmpl: 17.5, zeroToHundredSec: 11.2, topSpeedKmph: 180 },
      { name: 'Curvv Creative 1.2 Hyperion DCA', slug: 'curvv-creative-dca', priceLakhs: 14.99, fuel: 'Petrol', tx: 'DCT', powerBhp: 123, torqueNm: 225, cc: 1199, cylinders: 3, mileageKmpl: 18.0, kerbWeightKg: 1345, zeroToHundredSec: 10.2, topSpeedKmph: 185 },
      { name: 'Curvv Accomplished Plus A 1.5 Diesel DCA', slug: 'curvv-accomplished-diesel-dca', priceLakhs: 19.0, fuel: 'Diesel', tx: 'DCT', powerBhp: 116, torqueNm: 260, cc: 1497, cylinders: 4, mileageKmpl: 22.0, kerbWeightKg: 1420, zeroToHundredSec: 10.8, topSpeedKmph: 180 }
    ]
  },
  'model-curvv-ev': {
    lengthMm: 4310, widthMm: 1810, heightMm: 1637, wheelbaseMm: 2560, groundClearanceMm: 190,
    kerbWeightKg: 1605, seatingCapacity: 5, bootSpaceLiters: 500, fuelTankLiters: null,
    warrantyYears: 8, warrantyKm: 160000,
    trims: [
      { name: 'Curvv EV Creative 45 kWh', slug: 'curvv-ev-creative-45', priceLakhs: 17.49, fuel: 'Electric', tx: 'Single Speed', powerBhp: 148, torqueNm: 215, batteryKwh: 45, claimedRangeKm: 502, realWorldRangeKm: 365, chargingHours: 6.5, fastCharging: true, homeCostPerKm: 1.15, zeroToHundredSec: 9.0, topSpeedKmph: 160 },
      { name: 'Curvv EV Accomplished Plus 55 kWh', slug: 'curvv-ev-accomplished-55', priceLakhs: 19.99, fuel: 'Electric', tx: 'Single Speed', powerBhp: 165, torqueNm: 215, batteryKwh: 55, claimedRangeKm: 585, realWorldRangeKm: 425, chargingHours: 7.9, fastCharging: true, homeCostPerKm: 1.18, kerbWeightKg: 1690, zeroToHundredSec: 8.6, topSpeedKmph: 160 },
      { name: 'Curvv EV Empowered Plus A 55 kWh', slug: 'curvv-ev-empowered-55', priceLakhs: 21.99, fuel: 'Electric', tx: 'Single Speed', powerBhp: 165, torqueNm: 215, batteryKwh: 55, claimedRangeKm: 585, realWorldRangeKm: 425, chargingHours: 7.9, fastCharging: true, homeCostPerKm: 1.18, kerbWeightKg: 1705, zeroToHundredSec: 8.6, topSpeedKmph: 160 }
    ]
  },
  'model-harrier': {
    lengthMm: 4605, widthMm: 1922, heightMm: 1718, wheelbaseMm: 2741, groundClearanceMm: 205,
    kerbWeightKg: 1675, seatingCapacity: 5, bootSpaceLiters: 445, fuelTankLiters: 50,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Harrier Smart 2.0 Kryotec MT', slug: 'harrier-smart-mt', priceLakhs: 15.49, fuel: 'Diesel', tx: 'Manual', powerBhp: 168, torqueNm: 350, cc: 1956, cylinders: 4, mileageKmpl: 16.8, zeroToHundredSec: 10.6, topSpeedKmph: 185 },
      { name: 'Harrier Adventure Plus 2.0 MT', slug: 'harrier-adventure-plus-mt', priceLakhs: 20.99, fuel: 'Diesel', tx: 'Manual', powerBhp: 168, torqueNm: 350, cc: 1956, cylinders: 4, mileageKmpl: 16.8, kerbWeightKg: 1710, zeroToHundredSec: 10.6, topSpeedKmph: 185 },
      { name: 'Harrier Fearless Plus 2.0 AT', slug: 'harrier-fearless-plus-at', priceLakhs: 26.44, fuel: 'Diesel', tx: 'Torque Converter', powerBhp: 168, torqueNm: 350, cc: 1956, cylinders: 4, mileageKmpl: 14.6, kerbWeightKg: 1760, zeroToHundredSec: 10.4, topSpeedKmph: 188 }
    ]
  },
  'model-safari': {
    lengthMm: 4668, widthMm: 1922, heightMm: 1795, wheelbaseMm: 2741, groundClearanceMm: 205,
    kerbWeightKg: 1790, seatingCapacity: 7, bootSpaceLiters: 420, fuelTankLiters: 50,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Safari Smart 2.0 Kryotec MT', slug: 'safari-smart-mt', priceLakhs: 16.19, fuel: 'Diesel', tx: 'Manual', powerBhp: 168, torqueNm: 350, cc: 1956, cylinders: 4, mileageKmpl: 16.3, zeroToHundredSec: 10.9, topSpeedKmph: 180 },
      { name: 'Safari Pure Plus S 2.0 MT', slug: 'safari-pure-plus-mt', priceLakhs: 20.49, fuel: 'Diesel', tx: 'Manual', powerBhp: 168, torqueNm: 350, cc: 1956, cylinders: 4, mileageKmpl: 16.3, kerbWeightKg: 1825, zeroToHundredSec: 10.9, topSpeedKmph: 180 },
      { name: 'Safari Accomplished Plus 2.0 AT', slug: 'safari-accomplished-plus-at', priceLakhs: 27.34, fuel: 'Diesel', tx: 'Torque Converter', powerBhp: 168, torqueNm: 350, cc: 1956, cylinders: 4, mileageKmpl: 14.5, kerbWeightKg: 1865, zeroToHundredSec: 10.7, topSpeedKmph: 182 }
    ]
  },

  // ==========================================================================
  // 3. MAHINDRA
  // ==========================================================================
  'model-xuv-3xo': {
    lengthMm: 3990, widthMm: 1821, heightMm: 1647, wheelbaseMm: 2600, groundClearanceMm: 201,
    kerbWeightKg: 1295, seatingCapacity: 5, bootSpaceLiters: 364, fuelTankLiters: 42,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'XUV 3XO MX1 1.2 Turbo Petrol MT', slug: 'xuv-3xo-mx1-mt', priceLakhs: 7.49, fuel: 'Petrol', tx: 'Manual', powerBhp: 110, torqueNm: 200, cc: 1197, cylinders: 3, mileageKmpl: 18.89, zeroToHundredSec: 10.8, topSpeedKmph: 180 },
      { name: 'XUV 3XO AX5 1.5 Diesel AMT', slug: 'xuv-3xo-ax5-diesel-amt', priceLakhs: 12.19, fuel: 'Diesel', tx: 'AMT', powerBhp: 115, torqueNm: 300, cc: 1498, cylinders: 4, mileageKmpl: 21.2, kerbWeightKg: 1360, zeroToHundredSec: 10.4, topSpeedKmph: 185 },
      { name: 'XUV 3XO AX7 L 1.2 TGDi AT', slug: 'xuv-3xo-ax7-l-tgdi-at', priceLakhs: 15.49, fuel: 'Petrol', tx: 'Torque Converter', powerBhp: 129, torqueNm: 230, cc: 1197, cylinders: 3, mileageKmpl: 18.2, kerbWeightKg: 1345, zeroToHundredSec: 9.6, topSpeedKmph: 188 }
    ]
  },
  'model-thar': {
    lengthMm: 3985, widthMm: 1820, heightMm: 1855, wheelbaseMm: 2450, groundClearanceMm: 226,
    kerbWeightKg: 1715, seatingCapacity: 4, bootSpaceLiters: 185, fuelTankLiters: 57,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Thar AX Opt RWD 1.5 Diesel MT', slug: 'thar-ax-opt-rwd-diesel-mt', priceLakhs: 11.35, fuel: 'Diesel', tx: 'Manual', powerBhp: 117, torqueNm: 300, cc: 1497, cylinders: 4, mileageKmpl: 15.2, zeroToHundredSec: 13.8, topSpeedKmph: 155 },
      { name: 'Thar LX 4WD 2.0 Turbo Petrol AT', slug: 'thar-lx-4wd-petrol-at', priceLakhs: 15.82, fuel: 'Petrol', tx: 'Torque Converter', powerBhp: 150, torqueNm: 320, cc: 1997, cylinders: 4, mileageKmpl: 12.4, kerbWeightKg: 1735, zeroToHundredSec: 10.9, topSpeedKmph: 155 },
      { name: 'Thar LX Earth 4WD 2.2 Diesel AT', slug: 'thar-lx-4wd-diesel-at', priceLakhs: 17.6, fuel: 'Diesel', tx: 'Torque Converter', powerBhp: 130, torqueNm: 300, cc: 2184, cylinders: 4, mileageKmpl: 13.8, kerbWeightKg: 1785, zeroToHundredSec: 12.5, topSpeedKmph: 155 }
    ]
  },
  'model-thar-roxx': {
    lengthMm: 4428, widthMm: 1870, heightMm: 1923, wheelbaseMm: 2850, groundClearanceMm: 226,
    kerbWeightKg: 1890, seatingCapacity: 5, bootSpaceLiters: 447, fuelTankLiters: 57,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Thar Roxx MX1 RWD 2.0 Petrol MT', slug: 'thar-roxx-mx1-petrol-mt', priceLakhs: 12.99, fuel: 'Petrol', tx: 'Manual', powerBhp: 160, torqueNm: 330, cc: 1997, cylinders: 4, mileageKmpl: 12.4, zeroToHundredSec: 10.9, topSpeedKmph: 165 },
      { name: 'Thar Roxx MX5 RWD 2.2 Diesel AT', slug: 'thar-roxx-mx5-diesel-at', priceLakhs: 18.49, fuel: 'Diesel', tx: 'Torque Converter', powerBhp: 150, torqueNm: 330, cc: 2184, cylinders: 4, mileageKmpl: 15.2, kerbWeightKg: 1955, zeroToHundredSec: 11.4, topSpeedKmph: 165 },
      { name: 'Thar Roxx AX7 L 4WD 2.2 Diesel AT', slug: 'thar-roxx-ax7l-4wd-diesel-at', priceLakhs: 22.49, fuel: 'Diesel', tx: 'Torque Converter', powerBhp: 172, torqueNm: 370, cc: 2184, cylinders: 4, mileageKmpl: 14.5, kerbWeightKg: 2040, zeroToHundredSec: 10.2, topSpeedKmph: 165 }
    ]
  },
  'model-scorpio-n': {
    lengthMm: 4662, widthMm: 1917, heightMm: 1857, wheelbaseMm: 2750, groundClearanceMm: 187,
    kerbWeightKg: 1920, seatingCapacity: 7, bootSpaceLiters: 460, fuelTankLiters: 57,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Scorpio-N Z2 2.0 Petrol MT', slug: 'scorpio-n-z2-petrol-mt', priceLakhs: 13.85, fuel: 'Petrol', tx: 'Manual', powerBhp: 200, torqueNm: 370, cc: 1997, cylinders: 4, mileageKmpl: 12.12, zeroToHundredSec: 9.8, topSpeedKmph: 170 },
      { name: 'Scorpio-N Z6 2.2 Diesel AT', slug: 'scorpio-n-z6-diesel-at', priceLakhs: 18.91, fuel: 'Diesel', tx: 'Torque Converter', powerBhp: 172, torqueNm: 400, cc: 2184, cylinders: 4, mileageKmpl: 15.42, kerbWeightKg: 1995, zeroToHundredSec: 10.5, topSpeedKmph: 165 },
      { name: 'Scorpio-N Z8 L 4WD 2.2 Diesel AT', slug: 'scorpio-n-z8l-4wd-diesel-at', priceLakhs: 24.54, fuel: 'Diesel', tx: 'Torque Converter', powerBhp: 172, torqueNm: 400, cc: 2184, cylinders: 4, mileageKmpl: 14.8, kerbWeightKg: 2090, zeroToHundredSec: 10.9, topSpeedKmph: 165 }
    ]
  },
  'model-scorpio-classic': {
    lengthMm: 4456, widthMm: 1820, heightMm: 1995, wheelbaseMm: 2680, groundClearanceMm: 209,
    kerbWeightKg: 1820, seatingCapacity: 7, bootSpaceLiters: 460, fuelTankLiters: 60,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Scorpio Classic S 2.2 Diesel MT (7S)', slug: 'scorpio-classic-s-7s', priceLakhs: 13.62, fuel: 'Diesel', tx: 'Manual', powerBhp: 130, torqueNm: 300, cc: 2184, cylinders: 4, mileageKmpl: 15.0, zeroToHundredSec: 13.2, topSpeedKmph: 158 },
      { name: 'Scorpio Classic S 2.2 Diesel MT (9S)', slug: 'scorpio-classic-s-9s', priceLakhs: 13.87, fuel: 'Diesel', tx: 'Manual', powerBhp: 130, torqueNm: 300, cc: 2184, cylinders: 4, mileageKmpl: 15.0, kerbWeightKg: 1835, zeroToHundredSec: 13.4, topSpeedKmph: 158 },
      { name: 'Scorpio Classic S11 2.2 Diesel MT', slug: 'scorpio-classic-s11-mt', priceLakhs: 17.42, fuel: 'Diesel', tx: 'Manual', powerBhp: 130, torqueNm: 300, cc: 2184, cylinders: 4, mileageKmpl: 15.0, kerbWeightKg: 1845, zeroToHundredSec: 13.2, topSpeedKmph: 158 }
    ]
  },
  'model-xuv700': {
    lengthMm: 4695, widthMm: 1890, heightMm: 1755, wheelbaseMm: 2750, groundClearanceMm: 200,
    kerbWeightKg: 1760, seatingCapacity: 7, bootSpaceLiters: 240, fuelTankLiters: 60,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'XUV700 MX 2.0 Turbo Petrol MT', slug: 'xuv700-mx-petrol-mt', priceLakhs: 13.99, fuel: 'Petrol', tx: 'Manual', powerBhp: 197, torqueNm: 380, cc: 1997, cylinders: 4, mileageKmpl: 13.0, zeroToHundredSec: 9.2, topSpeedKmph: 200 },
      { name: 'XUV700 AX5 2.2 Diesel AT', slug: 'xuv700-ax5-diesel-at', priceLakhs: 20.19, fuel: 'Diesel', tx: 'Torque Converter', powerBhp: 182, torqueNm: 450, cc: 2184, cylinders: 4, mileageKmpl: 16.57, kerbWeightKg: 1865, zeroToHundredSec: 9.5, topSpeedKmph: 195 },
      { name: 'XUV700 AX7 L AWD 2.2 Diesel AT', slug: 'xuv700-ax7l-awd-diesel-at', priceLakhs: 25.14, fuel: 'Diesel', tx: 'Torque Converter', powerBhp: 182, torqueNm: 450, cc: 2184, cylinders: 4, mileageKmpl: 15.8, kerbWeightKg: 1965, zeroToHundredSec: 9.9, topSpeedKmph: 195 }
    ]
  },
  'model-xuv400-ev': {
    lengthMm: 4200, widthMm: 1821, heightMm: 1634, wheelbaseMm: 2600, groundClearanceMm: 200,
    kerbWeightKg: 1575, seatingCapacity: 5, bootSpaceLiters: 378, fuelTankLiters: null,
    warrantyYears: 8, warrantyKm: 160000,
    trims: [
      { name: 'XUV400 EC Pro (34.5 kWh)', slug: 'xuv400-ec-pro', priceLakhs: 15.49, fuel: 'Electric', tx: 'Single Speed', powerBhp: 148, torqueNm: 310, batteryKwh: 34.5, claimedRangeKm: 375, realWorldRangeKm: 280, chargingHours: 6.5, fastCharging: true, homeCostPerKm: 1.15, zeroToHundredSec: 8.3, topSpeedKmph: 150 },
      { name: 'XUV400 EL Pro (34.5 kWh)', slug: 'xuv400-el-pro-34', priceLakhs: 16.74, fuel: 'Electric', tx: 'Single Speed', powerBhp: 148, torqueNm: 310, batteryKwh: 34.5, claimedRangeKm: 375, realWorldRangeKm: 280, chargingHours: 6.5, fastCharging: true, homeCostPerKm: 1.15, kerbWeightKg: 1590, zeroToHundredSec: 8.3, topSpeedKmph: 150 },
      { name: 'XUV400 EL Pro (39.4 kWh)', slug: 'xuv400-el-pro-39', priceLakhs: 19.39, fuel: 'Electric', tx: 'Single Speed', powerBhp: 148, torqueNm: 310, batteryKwh: 39.4, claimedRangeKm: 456, realWorldRangeKm: 335, chargingHours: 6.5, fastCharging: true, homeCostPerKm: 1.18, kerbWeightKg: 1615, zeroToHundredSec: 8.3, topSpeedKmph: 150 }
    ]
  },
  'model-mahindra-be6': {
    lengthMm: 4371, widthMm: 1907, heightMm: 1627, wheelbaseMm: 2775, groundClearanceMm: 207,
    kerbWeightKg: 1840, seatingCapacity: 5, bootSpaceLiters: 455, fuelTankLiters: null,
    warrantyYears: 8, warrantyKm: 160000,
    trims: [
      { name: 'BE 6 Pack One (59 kWh)', slug: 'be6-pack-one-59', priceLakhs: 18.9, fuel: 'Electric', tx: 'Single Speed', powerBhp: 228, torqueNm: 380, batteryKwh: 59, claimedRangeKm: 557, realWorldRangeKm: 430, chargingHours: 8.7, fastCharging: true, homeCostPerKm: 1.2, zeroToHundredSec: 6.8, topSpeedKmph: 200 },
      { name: 'BE 6 Pack Two (59 kWh)', slug: 'be6-pack-two-59', priceLakhs: 21.9, fuel: 'Electric', tx: 'Single Speed', powerBhp: 228, torqueNm: 380, batteryKwh: 59, claimedRangeKm: 557, realWorldRangeKm: 430, chargingHours: 6.0, fastCharging: true, homeCostPerKm: 1.2, kerbWeightKg: 1860, zeroToHundredSec: 6.8, topSpeedKmph: 200 },
      { name: 'BE 6 Pack Three (79 kWh)', slug: 'be6-pack-three-79', priceLakhs: 26.9, fuel: 'Electric', tx: 'Single Speed', powerBhp: 282, torqueNm: 380, batteryKwh: 79, claimedRangeKm: 682, realWorldRangeKm: 525, chargingHours: 8.0, fastCharging: true, homeCostPerKm: 1.25, kerbWeightKg: 1945, zeroToHundredSec: 6.7, topSpeedKmph: 202 }
    ]
  },

  // ==========================================================================
  // 4. HYUNDAI
  // ==========================================================================
  'model-exter': {
    lengthMm: 3815, widthMm: 1710, heightMm: 1631, wheelbaseMm: 2450, groundClearanceMm: 185,
    kerbWeightKg: 930, seatingCapacity: 5, bootSpaceLiters: 391, fuelTankLiters: 37,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Exter EX 1.2 Petrol MT', slug: 'exter-ex-mt', priceLakhs: 6.13, fuel: 'Petrol', tx: 'Manual', powerBhp: 82, torqueNm: 114, cc: 1197, cylinders: 4, mileageKmpl: 19.4, zeroToHundredSec: 13.3, topSpeedKmph: 158 },
      { name: 'Exter SX 1.2 Hy-CNG Duo MT', slug: 'exter-sx-cng', priceLakhs: 9.23, fuel: 'CNG', tx: 'Manual', powerBhp: 68, torqueNm: 95, cc: 1197, cylinders: 4, mileageKmpl: 27.1, kerbWeightKg: 1025, bootSpaceLiters: 215, zeroToHundredSec: 15.6, topSpeedKmph: 148 },
      { name: 'Exter SX(O) Connect 1.2 AMT', slug: 'exter-sxo-amt', priceLakhs: 10.28, fuel: 'Petrol', tx: 'AMT', powerBhp: 82, torqueNm: 114, cc: 1197, cylinders: 4, mileageKmpl: 19.2, kerbWeightKg: 955, zeroToHundredSec: 13.9, topSpeedKmph: 158 }
    ]
  },
  'model-i20': {
    lengthMm: 3995, widthMm: 1775, heightMm: 1505, wheelbaseMm: 2580, groundClearanceMm: 170,
    kerbWeightKg: 1025, seatingCapacity: 5, bootSpaceLiters: 311, fuelTankLiters: 37,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'i20 Era 1.2 Petrol MT', slug: 'i20-era-mt', priceLakhs: 7.04, fuel: 'Petrol', tx: 'Manual', powerBhp: 82, torqueNm: 115, cc: 1197, cylinders: 4, mileageKmpl: 16.0, zeroToHundredSec: 13.1, topSpeedKmph: 165 },
      { name: 'i20 Sportz 1.2 Petrol IVT', slug: 'i20-sportz-ivt', priceLakhs: 9.42, fuel: 'Petrol', tx: 'CVT', powerBhp: 87, torqueNm: 115, cc: 1197, cylinders: 4, mileageKmpl: 20.0, kerbWeightKg: 1050, zeroToHundredSec: 13.3, topSpeedKmph: 162 },
      { name: 'i20 Asta(O) 1.2 Petrol IVT', slug: 'i20-asta-o-ivt', priceLakhs: 11.21, fuel: 'Petrol', tx: 'CVT', powerBhp: 87, torqueNm: 115, cc: 1197, cylinders: 4, mileageKmpl: 20.0, kerbWeightKg: 1065, zeroToHundredSec: 13.3, topSpeedKmph: 162 }
    ]
  },
  'model-venue': {
    lengthMm: 3995, widthMm: 1770, heightMm: 1617, wheelbaseMm: 2500, groundClearanceMm: 195,
    kerbWeightKg: 1105, seatingCapacity: 5, bootSpaceLiters: 350, fuelTankLiters: 45,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Venue E 1.2 Kappa Petrol MT', slug: 'venue-e-petrol-mt', priceLakhs: 7.94, fuel: 'Petrol', tx: 'Manual', powerBhp: 82, torqueNm: 114, cc: 1197, cylinders: 4, mileageKmpl: 17.5, zeroToHundredSec: 13.5, topSpeedKmph: 160 },
      { name: 'Venue SX 1.5 CRDi Diesel MT', slug: 'venue-sx-diesel-mt', priceLakhs: 12.44, fuel: 'Diesel', tx: 'Manual', powerBhp: 114, torqueNm: 250, cc: 1493, cylinders: 4, mileageKmpl: 23.4, kerbWeightKg: 1210, zeroToHundredSec: 10.6, topSpeedKmph: 180 },
      { name: 'Venue SX(O) 1.0 Turbo DCT', slug: 'venue-sxo-turbo-dct', priceLakhs: 13.48, fuel: 'Petrol', tx: 'DCT', powerBhp: 118, torqueNm: 172, cc: 998, cylinders: 3, mileageKmpl: 18.31, kerbWeightKg: 1165, zeroToHundredSec: 10.3, topSpeedKmph: 183 }
    ]
  },
  'model-creta': {
    lengthMm: 4330, widthMm: 1790, heightMm: 1635, wheelbaseMm: 2610, groundClearanceMm: 190,
    kerbWeightKg: 1240, seatingCapacity: 5, bootSpaceLiters: 433, fuelTankLiters: 50,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { id: 'var-creta-ex', name: 'Creta EX 1.5 Petrol MT', slug: 'creta-ex-petrol-mt', priceLakhs: 12.2, fuel: 'Petrol', tx: 'Manual', powerBhp: 113, torqueNm: 144, cc: 1497, cylinders: 4, mileageKmpl: 17.4, kerbWeightKg: 1240, zeroToHundredSec: 10.8, topSpeedKmph: 170 },
      { id: 'var-creta-s-o-ivt', name: 'Creta S(O) 1.5 Petrol IVT Automatic', slug: 'creta-so-petrol-ivt', priceLakhs: 15.8, fuel: 'Petrol', tx: 'CVT', powerBhp: 113, torqueNm: 144, cc: 1497, cylinders: 4, mileageKmpl: 17.7, kerbWeightKg: 1265, zeroToHundredSec: 11.2, topSpeedKmph: 170 },
      { id: 'var-creta-sx-tech-adas', name: 'Creta SX Tech 1.5 Diesel Torque Converter', slug: 'creta-sx-tech-diesel-at', priceLakhs: 18.9, fuel: 'Diesel', tx: 'Torque Converter', powerBhp: 114, torqueNm: 250, cc: 1493, cylinders: 4, mileageKmpl: 19.1, kerbWeightKg: 1340, zeroToHundredSec: 10.5, topSpeedKmph: 175 }
    ]
  },
  'model-creta-electric': {
    lengthMm: 4340, widthMm: 1790, heightMm: 1655, wheelbaseMm: 2610, groundClearanceMm: 200,
    kerbWeightKg: 1590, seatingCapacity: 5, bootSpaceLiters: 433, fuelTankLiters: null,
    warrantyYears: 8, warrantyKm: 160000,
    trims: [
      { name: 'Creta Electric Executive (42 kWh)', slug: 'creta-ev-executive-42', priceLakhs: 17.99, fuel: 'Electric', tx: 'Single Speed', powerBhp: 133, torqueNm: 255, batteryKwh: 42, claimedRangeKm: 390, realWorldRangeKm: 310, chargingHours: 4.0, fastCharging: true, homeCostPerKm: 1.15, zeroToHundredSec: 8.6, topSpeedKmph: 160 },
      { name: 'Creta Electric Smart(O) (51.4 kWh)', slug: 'creta-ev-smart-o-51', priceLakhs: 21.5, fuel: 'Electric', tx: 'Single Speed', powerBhp: 169, torqueNm: 255, batteryKwh: 51.4, claimedRangeKm: 473, realWorldRangeKm: 375, chargingHours: 4.9, fastCharging: true, homeCostPerKm: 1.18, kerbWeightKg: 1660, zeroToHundredSec: 7.9, topSpeedKmph: 165 },
      { name: 'Creta Electric Excellence LR (51.4 kWh)', slug: 'creta-ev-excellence-51', priceLakhs: 24.07, fuel: 'Electric', tx: 'Single Speed', powerBhp: 169, torqueNm: 255, batteryKwh: 51.4, claimedRangeKm: 473, realWorldRangeKm: 375, chargingHours: 4.9, fastCharging: true, homeCostPerKm: 1.18, kerbWeightKg: 1675, zeroToHundredSec: 7.9, topSpeedKmph: 165 }
    ]
  },
  'model-verna': {
    lengthMm: 4535, widthMm: 1765, heightMm: 1475, wheelbaseMm: 2670, groundClearanceMm: 170,
    kerbWeightKg: 1175, seatingCapacity: 5, bootSpaceLiters: 528, fuelTankLiters: 45,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Verna EX 1.5 MPi Petrol MT', slug: 'verna-ex-mt', priceLakhs: 11.0, fuel: 'Petrol', tx: 'Manual', powerBhp: 113, torqueNm: 144, cc: 1497, cylinders: 4, mileageKmpl: 18.6, zeroToHundredSec: 10.9, topSpeedKmph: 185 },
      { name: 'Verna SX 1.5 MPi Petrol IVT', slug: 'verna-sx-ivt', priceLakhs: 14.24, fuel: 'Petrol', tx: 'CVT', powerBhp: 113, torqueNm: 144, cc: 1497, cylinders: 4, mileageKmpl: 19.6, kerbWeightKg: 1205, zeroToHundredSec: 11.4, topSpeedKmph: 182 },
      { name: 'Verna SX(O) 1.5 Turbo GDi DCT', slug: 'verna-sxo-turbo-dct', priceLakhs: 17.42, fuel: 'Petrol', tx: 'DCT', powerBhp: 158, torqueNm: 253, cc: 1482, cylinders: 4, mileageKmpl: 20.6, kerbWeightKg: 1255, zeroToHundredSec: 8.1, topSpeedKmph: 210 }
    ]
  },
  'model-ioniq-5': {
    lengthMm: 4635, widthMm: 1890, heightMm: 1625, wheelbaseMm: 3000, groundClearanceMm: 163,
    kerbWeightKg: 1915, seatingCapacity: 5, bootSpaceLiters: 527, fuelTankLiters: null,
    warrantyYears: 8, warrantyKm: 160000,
    trims: [
      { name: 'Ioniq 5 RWD Long Range (72.6 kWh)', slug: 'ioniq-5-rwd-72', priceLakhs: 46.05, fuel: 'Electric', tx: 'Single Speed', powerBhp: 214, torqueNm: 350, batteryKwh: 72.6, claimedRangeKm: 631, realWorldRangeKm: 480, chargingHours: 6.9, fastCharging: true, homeCostPerKm: 1.25, zeroToHundredSec: 7.4, topSpeedKmph: 185 }
    ]
  },

  // ==========================================================================
  // 5. KIA
  // ==========================================================================
  'model-sonet': {
    lengthMm: 3995, widthMm: 1790, heightMm: 1642, wheelbaseMm: 2500, groundClearanceMm: 205,
    kerbWeightKg: 1110, seatingCapacity: 5, bootSpaceLiters: 385, fuelTankLiters: 45,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Sonet HTE 1.2 Petrol MT', slug: 'sonet-hte-petrol-mt', priceLakhs: 7.99, fuel: 'Petrol', tx: 'Manual', powerBhp: 82, torqueNm: 115, cc: 1197, cylinders: 4, mileageKmpl: 18.4, zeroToHundredSec: 13.4, topSpeedKmph: 160 },
      { name: 'Sonet HTX 1.0 Turbo iMT', slug: 'sonet-htx-turbo-imt', priceLakhs: 11.49, fuel: 'Petrol', tx: 'iMT', powerBhp: 118, torqueNm: 172, cc: 998, cylinders: 3, mileageKmpl: 18.7, kerbWeightKg: 1155, zeroToHundredSec: 10.7, topSpeedKmph: 180 },
      { name: 'Sonet GTX Plus 1.5 Diesel AT', slug: 'sonet-gtx-plus-diesel-at', priceLakhs: 15.77, fuel: 'Diesel', tx: 'Torque Converter', powerBhp: 114, torqueNm: 250, cc: 1493, cylinders: 4, mileageKmpl: 19.0, kerbWeightKg: 1235, zeroToHundredSec: 10.5, topSpeedKmph: 178 }
    ]
  },
  'model-kia-syros': {
    lengthMm: 3995, widthMm: 1805, heightMm: 1680, wheelbaseMm: 2550, groundClearanceMm: 190,
    kerbWeightKg: 1225, seatingCapacity: 5, bootSpaceLiters: 465, fuelTankLiters: 45,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Syros HTK 1.0 Turbo Petrol MT', slug: 'syros-htk-turbo-mt', priceLakhs: 8.42, fuel: 'Petrol', tx: 'Manual', powerBhp: 118, torqueNm: 172, cc: 998, cylinders: 3, mileageKmpl: 18.2, zeroToHundredSec: 10.5, topSpeedKmph: 178 },
      { name: 'Syros HTK Plus 1.5 Diesel MT', slug: 'syros-htk-plus-diesel-mt', priceLakhs: 12.7, fuel: 'Diesel', tx: 'Manual', powerBhp: 114, torqueNm: 250, cc: 1493, cylinders: 4, mileageKmpl: 20.75, kerbWeightKg: 1295, zeroToHundredSec: 10.9, topSpeedKmph: 176 },
      { name: 'Syros HTX Plus Opt 1.5 Diesel AT', slug: 'syros-htx-plus-o-diesel-at', priceLakhs: 17.8, fuel: 'Diesel', tx: 'Torque Converter', powerBhp: 114, torqueNm: 250, cc: 1493, cylinders: 4, mileageKmpl: 17.65, kerbWeightKg: 1320, zeroToHundredSec: 10.8, topSpeedKmph: 176 }
    ]
  },
  'model-seltos': {
    lengthMm: 4365, widthMm: 1800, heightMm: 1645, wheelbaseMm: 2610, groundClearanceMm: 190,
    kerbWeightKg: 1255, seatingCapacity: 5, bootSpaceLiters: 433, fuelTankLiters: 50,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Seltos HTE 1.5 Petrol MT', slug: 'seltos-hte-petrol-mt', priceLakhs: 10.9, fuel: 'Petrol', tx: 'Manual', powerBhp: 113, torqueNm: 144, cc: 1497, cylinders: 4, mileageKmpl: 17.0, zeroToHundredSec: 11.2, topSpeedKmph: 170 },
      { name: 'Seltos HTX 1.5 Petrol IVT', slug: 'seltos-htx-petrol-ivt', priceLakhs: 16.6, fuel: 'Petrol', tx: 'CVT', powerBhp: 113, torqueNm: 144, cc: 1497, cylinders: 4, mileageKmpl: 17.7, kerbWeightKg: 1280, zeroToHundredSec: 11.5, topSpeedKmph: 170 },
      { name: 'Seltos X-Line 1.5 Turbo GDi DCT', slug: 'seltos-xline-turbo-dct', priceLakhs: 20.35, fuel: 'Petrol', tx: 'DCT', powerBhp: 158, torqueNm: 253, cc: 1482, cylinders: 4, mileageKmpl: 17.9, kerbWeightKg: 1345, zeroToHundredSec: 8.9, topSpeedKmph: 195 }
    ]
  },
  'model-carens': {
    lengthMm: 4540, widthMm: 1800, heightMm: 1708, wheelbaseMm: 2780, groundClearanceMm: 195,
    kerbWeightKg: 1365, seatingCapacity: 7, bootSpaceLiters: 216, fuelTankLiters: 45,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Carens Premium 1.5 Petrol MT', slug: 'carens-premium-mt', priceLakhs: 10.52, fuel: 'Petrol', tx: 'Manual', powerBhp: 113, torqueNm: 144, cc: 1497, cylinders: 4, mileageKmpl: 15.7, zeroToHundredSec: 12.6, topSpeedKmph: 165 },
      { name: 'Carens Prestige 1.5 Turbo iMT', slug: 'carens-prestige-turbo-imt', priceLakhs: 13.7, fuel: 'Petrol', tx: 'iMT', powerBhp: 158, torqueNm: 253, cc: 1482, cylinders: 4, mileageKmpl: 16.5, kerbWeightKg: 1410, zeroToHundredSec: 9.8, topSpeedKmph: 185 },
      { name: 'Carens Luxury Plus 1.5 Diesel AT', slug: 'carens-luxury-plus-diesel-at', priceLakhs: 19.67, fuel: 'Diesel', tx: 'Torque Converter', powerBhp: 114, torqueNm: 250, cc: 1493, cylinders: 4, mileageKmpl: 18.4, kerbWeightKg: 1455, zeroToHundredSec: 11.4, topSpeedKmph: 175 }
    ]
  },
  'model-ev6': {
    lengthMm: 4695, widthMm: 1890, heightMm: 1570, wheelbaseMm: 2900, groundClearanceMm: 178,
    kerbWeightKg: 2020, seatingCapacity: 5, bootSpaceLiters: 520, fuelTankLiters: null,
    warrantyYears: 8, warrantyKm: 160000,
    trims: [
      { name: 'EV6 GT Line RWD (77.4 kWh)', slug: 'ev6-gt-line-rwd', priceLakhs: 60.95, fuel: 'Electric', tx: 'Single Speed', powerBhp: 226, torqueNm: 350, batteryKwh: 77.4, claimedRangeKm: 708, realWorldRangeKm: 510, chargingHours: 7.5, fastCharging: true, homeCostPerKm: 1.3, zeroToHundredSec: 7.3, topSpeedKmph: 185 },
      { name: 'EV6 GT Line AWD (77.4 kWh)', slug: 'ev6-gt-line-awd', priceLakhs: 65.95, fuel: 'Electric', tx: 'Single Speed', powerBhp: 320, torqueNm: 605, batteryKwh: 77.4, claimedRangeKm: 708, realWorldRangeKm: 485, chargingHours: 7.5, fastCharging: true, homeCostPerKm: 1.38, kerbWeightKg: 2110, zeroToHundredSec: 5.2, topSpeedKmph: 192 }
    ]
  },

  // ==========================================================================
  // 6. HONDA
  // ==========================================================================
  'model-amaze': {
    lengthMm: 3995, widthMm: 1733, heightMm: 1500, wheelbaseMm: 2470, groundClearanceMm: 172,
    kerbWeightKg: 985, seatingCapacity: 5, bootSpaceLiters: 416, fuelTankLiters: 35,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Amaze V 1.2 i-VTEC MT', slug: 'amaze-v-mt', priceLakhs: 7.16, fuel: 'Petrol', tx: 'Manual', powerBhp: 89, torqueNm: 110, cc: 1199, cylinders: 4, mileageKmpl: 18.65, zeroToHundredSec: 12.6, topSpeedKmph: 165 },
      { name: 'Amaze VX 1.2 i-VTEC CVT', slug: 'amaze-vx-cvt', priceLakhs: 9.1, fuel: 'Petrol', tx: 'CVT', powerBhp: 89, torqueNm: 110, cc: 1199, cylinders: 4, mileageKmpl: 19.46, kerbWeightKg: 1015, zeroToHundredSec: 13.4, topSpeedKmph: 162 },
      { name: 'Amaze ZX 1.2 i-VTEC CVT (ADAS)', slug: 'amaze-zx-cvt', priceLakhs: 9.96, fuel: 'Petrol', tx: 'CVT', powerBhp: 89, torqueNm: 110, cc: 1199, cylinders: 4, mileageKmpl: 19.46, kerbWeightKg: 1025, zeroToHundredSec: 13.4, topSpeedKmph: 162 }
    ]
  },
  'model-city': {
    lengthMm: 4583, widthMm: 1748, heightMm: 1489, wheelbaseMm: 2600, groundClearanceMm: 165,
    kerbWeightKg: 1150, seatingCapacity: 5, bootSpaceLiters: 506, fuelTankLiters: 40,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'City SV 1.5 i-VTEC MT', slug: 'city-sv-mt', priceLakhs: 12.08, fuel: 'Petrol', tx: 'Manual', powerBhp: 119, torqueNm: 145, cc: 1498, cylinders: 4, mileageKmpl: 17.8, zeroToHundredSec: 10.2, topSpeedKmph: 195 },
      { name: 'City VX 1.5 i-VTEC CVT', slug: 'city-vx-cvt', priceLakhs: 14.99, fuel: 'Petrol', tx: 'CVT', powerBhp: 119, torqueNm: 145, cc: 1498, cylinders: 4, mileageKmpl: 18.4, kerbWeightKg: 1185, zeroToHundredSec: 10.9, topSpeedKmph: 190 },
      { name: 'City ZX 1.5 i-VTEC CVT', slug: 'city-zx-cvt', priceLakhs: 16.35, fuel: 'Petrol', tx: 'CVT', powerBhp: 119, torqueNm: 145, cc: 1498, cylinders: 4, mileageKmpl: 18.4, kerbWeightKg: 1200, zeroToHundredSec: 10.9, topSpeedKmph: 190 }
    ]
  },
  'model-elevate': {
    lengthMm: 4312, widthMm: 1790, heightMm: 1650, wheelbaseMm: 2650, groundClearanceMm: 220,
    kerbWeightKg: 1225, seatingCapacity: 5, bootSpaceLiters: 458, fuelTankLiters: 40,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Elevate SV 1.5 i-VTEC MT', slug: 'elevate-sv-mt', priceLakhs: 11.69, fuel: 'Petrol', tx: 'Manual', powerBhp: 119, torqueNm: 145, cc: 1498, cylinders: 4, mileageKmpl: 15.31, zeroToHundredSec: 10.8, topSpeedKmph: 180 },
      { name: 'Elevate VX 1.5 i-VTEC CVT', slug: 'elevate-vx-cvt', priceLakhs: 14.6, fuel: 'Petrol', tx: 'CVT', powerBhp: 119, torqueNm: 145, cc: 1498, cylinders: 4, mileageKmpl: 16.92, kerbWeightKg: 1265, zeroToHundredSec: 11.4, topSpeedKmph: 175 },
      { name: 'Elevate ZX 1.5 i-VTEC CVT (ADAS)', slug: 'elevate-zx-cvt', priceLakhs: 16.43, fuel: 'Petrol', tx: 'CVT', powerBhp: 119, torqueNm: 145, cc: 1498, cylinders: 4, mileageKmpl: 16.92, kerbWeightKg: 1280, zeroToHundredSec: 11.4, topSpeedKmph: 175 }
    ]
  },

  // ==========================================================================
  // 7. TOYOTA
  // ==========================================================================
  'model-glanza': {
    lengthMm: 3990, widthMm: 1745, heightMm: 1500, wheelbaseMm: 2520, groundClearanceMm: 170,
    kerbWeightKg: 925, seatingCapacity: 5, bootSpaceLiters: 318, fuelTankLiters: 37,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Glanza E 1.2 Petrol MT', slug: 'glanza-e-mt', priceLakhs: 6.86, fuel: 'Petrol', tx: 'Manual', powerBhp: 89, torqueNm: 113, cc: 1197, cylinders: 4, mileageKmpl: 22.35, zeroToHundredSec: 11.5, topSpeedKmph: 172 },
      { name: 'Glanza S 1.2 E-CNG MT', slug: 'glanza-s-cng', priceLakhs: 8.69, fuel: 'CNG', tx: 'Manual', powerBhp: 76, torqueNm: 99, cc: 1197, cylinders: 4, mileageKmpl: 30.61, kerbWeightKg: 1020, bootSpaceLiters: 175, zeroToHundredSec: 14.0, topSpeedKmph: 160 },
      { name: 'Glanza V 1.2 AMT', slug: 'glanza-v-amt', priceLakhs: 10.0, fuel: 'Petrol', tx: 'AMT', powerBhp: 89, torqueNm: 113, cc: 1197, cylinders: 4, mileageKmpl: 22.94, kerbWeightKg: 960, zeroToHundredSec: 12.1, topSpeedKmph: 170 }
    ]
  },
  'model-urban-cruiser-hyryder': {
    lengthMm: 4365, widthMm: 1795, heightMm: 1645, wheelbaseMm: 2600, groundClearanceMm: 210,
    kerbWeightKg: 1185, seatingCapacity: 5, bootSpaceLiters: 373, fuelTankLiters: 45,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Hyryder E 1.5 NeoDrive MT', slug: 'hyryder-e-mt', priceLakhs: 11.14, fuel: 'Petrol', tx: 'Manual', powerBhp: 102, torqueNm: 137, cc: 1462, cylinders: 4, mileageKmpl: 21.12, zeroToHundredSec: 12.1, topSpeedKmph: 172 },
      { name: 'Hyryder S 1.5 E-CNG MT', slug: 'hyryder-s-cng', priceLakhs: 13.71, fuel: 'CNG', tx: 'Manual', powerBhp: 87, torqueNm: 122, cc: 1462, cylinders: 4, mileageKmpl: 26.6, kerbWeightKg: 1275, bootSpaceLiters: 210, zeroToHundredSec: 14.8, topSpeedKmph: 160 },
      { name: 'Hyryder V 1.5 Strong Hybrid e-CVT', slug: 'hyryder-v-hybrid', priceLakhs: 20.19, fuel: 'Hybrid', tx: 'CVT', powerBhp: 114, torqueNm: 141, cc: 1490, cylinders: 3, mileageKmpl: 27.97, kerbWeightKg: 1295, bootSpaceLiters: 265, zeroToHundredSec: 11.4, topSpeedKmph: 170 }
    ]
  },
  'model-innova-hycross': {
    lengthMm: 4755, widthMm: 1850, heightMm: 1795, wheelbaseMm: 2850, groundClearanceMm: 185,
    kerbWeightKg: 1640, seatingCapacity: 7, bootSpaceLiters: 300, fuelTankLiters: 52,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Innova Hycross GX 2.0 Petrol CVT', slug: 'innova-hycross-gx-cvt', priceLakhs: 19.77, fuel: 'Petrol', tx: 'CVT', powerBhp: 172, torqueNm: 205, cc: 1987, cylinders: 4, mileageKmpl: 16.13, kerbWeightKg: 1580, zeroToHundredSec: 10.6, topSpeedKmph: 175 },
      { name: 'Innova Hycross VX 2.0 Hybrid e-CVT', slug: 'innova-hycross-vx-hybrid', priceLakhs: 26.15, fuel: 'Hybrid', tx: 'CVT', powerBhp: 184, torqueNm: 206, cc: 1987, cylinders: 4, mileageKmpl: 23.24, zeroToHundredSec: 9.5, topSpeedKmph: 175 },
      { name: 'Innova Hycross ZX(O) Hybrid e-CVT', slug: 'innova-hycross-zxo-hybrid', priceLakhs: 30.98, fuel: 'Hybrid', tx: 'CVT', powerBhp: 184, torqueNm: 206, cc: 1987, cylinders: 4, mileageKmpl: 23.24, kerbWeightKg: 1690, zeroToHundredSec: 9.5, topSpeedKmph: 175 }
    ]
  },
  'model-innova-crysta': {
    lengthMm: 4735, widthMm: 1830, heightMm: 1795, wheelbaseMm: 2750, groundClearanceMm: 178,
    kerbWeightKg: 1860, seatingCapacity: 7, bootSpaceLiters: 300, fuelTankLiters: 55,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Innova Crysta GX 2.4 Diesel MT', slug: 'innova-crysta-gx-mt', priceLakhs: 19.99, fuel: 'Diesel', tx: 'Manual', powerBhp: 148, torqueNm: 343, cc: 2393, cylinders: 4, mileageKmpl: 15.6, zeroToHundredSec: 11.9, topSpeedKmph: 170 },
      { name: 'Innova Crysta VX 2.4 Diesel MT', slug: 'innova-crysta-vx-mt', priceLakhs: 24.89, fuel: 'Diesel', tx: 'Manual', powerBhp: 148, torqueNm: 343, cc: 2393, cylinders: 4, mileageKmpl: 15.6, kerbWeightKg: 1875, zeroToHundredSec: 11.9, topSpeedKmph: 170 },
      { name: 'Innova Crysta ZX 2.4 Diesel MT', slug: 'innova-crysta-zx-mt', priceLakhs: 26.55, fuel: 'Diesel', tx: 'Manual', powerBhp: 148, torqueNm: 343, cc: 2393, cylinders: 4, mileageKmpl: 15.6, kerbWeightKg: 1890, zeroToHundredSec: 11.9, topSpeedKmph: 170 }
    ]
  },
  'model-fortuner': {
    lengthMm: 4795, widthMm: 1855, heightMm: 1835, wheelbaseMm: 2745, groundClearanceMm: 225,
    kerbWeightKg: 2110, seatingCapacity: 7, bootSpaceLiters: 296, fuelTankLiters: 80,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Fortuner 4x2 2.7 Petrol MT', slug: 'fortuner-4x2-petrol-mt', priceLakhs: 33.43, fuel: 'Petrol', tx: 'Manual', powerBhp: 164, torqueNm: 245, cc: 2694, cylinders: 4, mileageKmpl: 10.3, kerbWeightKg: 1965, zeroToHundredSec: 12.1, topSpeedKmph: 170 },
      { name: 'Fortuner 4x2 2.8 Diesel AT', slug: 'fortuner-4x2-diesel-at', priceLakhs: 38.21, fuel: 'Diesel', tx: 'Torque Converter', powerBhp: 201, torqueNm: 500, cc: 2755, cylinders: 4, mileageKmpl: 14.4, kerbWeightKg: 2110, zeroToHundredSec: 9.8, topSpeedKmph: 180 },
      { name: 'Fortuner GR-S 4x4 2.8 Diesel AT', slug: 'fortuner-grs-4x4-diesel-at', priceLakhs: 51.44, fuel: 'Diesel', tx: 'Torque Converter', powerBhp: 201, torqueNm: 500, cc: 2755, cylinders: 4, mileageKmpl: 14.2, kerbWeightKg: 2180, zeroToHundredSec: 10.2, topSpeedKmph: 180 }
    ]
  },

  // ==========================================================================
  // 8. MG MOTOR
  // ==========================================================================
  'model-windsor-ev': {
    lengthMm: 4295, widthMm: 1850, heightMm: 1677, wheelbaseMm: 2700, groundClearanceMm: 186,
    kerbWeightKg: 1580, seatingCapacity: 5, bootSpaceLiters: 604, fuelTankLiters: null,
    warrantyYears: 8, warrantyKm: 160000,
    trims: [
      { name: 'Windsor EV Excite (38 kWh)', slug: 'windsor-ev-excite-38', priceLakhs: 13.5, fuel: 'Electric', tx: 'Single Speed', powerBhp: 134, torqueNm: 200, batteryKwh: 38, claimedRangeKm: 332, realWorldRangeKm: 265, chargingHours: 6.5, fastCharging: true, homeCostPerKm: 1.12, zeroToHundredSec: 9.7, topSpeedKmph: 150 },
      { name: 'Windsor EV Exclusive (38 kWh)', slug: 'windsor-ev-exclusive-38', priceLakhs: 14.5, fuel: 'Electric', tx: 'Single Speed', powerBhp: 134, torqueNm: 200, batteryKwh: 38, claimedRangeKm: 332, realWorldRangeKm: 265, chargingHours: 6.5, fastCharging: true, homeCostPerKm: 1.12, kerbWeightKg: 1600, zeroToHundredSec: 9.7, topSpeedKmph: 150 },
      { name: 'Windsor EV Essence (38 kWh)', slug: 'windsor-ev-essence-38', priceLakhs: 15.5, fuel: 'Electric', tx: 'Single Speed', powerBhp: 134, torqueNm: 200, batteryKwh: 38, claimedRangeKm: 332, realWorldRangeKm: 265, chargingHours: 6.5, fastCharging: true, homeCostPerKm: 1.12, kerbWeightKg: 1620, zeroToHundredSec: 9.7, topSpeedKmph: 150 }
    ]
  },
  'model-hector': {
    lengthMm: 4699, widthMm: 1835, heightMm: 1760, wheelbaseMm: 2750, groundClearanceMm: 192,
    kerbWeightKg: 1625, seatingCapacity: 5, bootSpaceLiters: 587, fuelTankLiters: 60,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Hector Style 1.5 Turbo Petrol MT', slug: 'hector-style-mt', priceLakhs: 13.99, fuel: 'Petrol', tx: 'Manual', powerBhp: 141, torqueNm: 250, cc: 1451, cylinders: 4, mileageKmpl: 13.79, zeroToHundredSec: 11.4, topSpeedKmph: 180 },
      { name: 'Hector Sharp Pro 2.0 Diesel MT', slug: 'hector-sharp-pro-diesel-mt', priceLakhs: 21.15, fuel: 'Diesel', tx: 'Manual', powerBhp: 168, torqueNm: 350, cc: 1956, cylinders: 4, mileageKmpl: 15.58, kerbWeightKg: 1720, zeroToHundredSec: 10.6, topSpeedKmph: 185 },
      { name: 'Hector Savvy Pro 1.5 Turbo CVT', slug: 'hector-savvy-pro-cvt', priceLakhs: 22.24, fuel: 'Petrol', tx: 'CVT', powerBhp: 141, torqueNm: 250, cc: 1451, cylinders: 4, mileageKmpl: 12.34, kerbWeightKg: 1680, zeroToHundredSec: 12.2, topSpeedKmph: 178 }
    ]
  },

  // ==========================================================================
  // 9. VOLKSWAGEN
  // ==========================================================================
  'model-virtus': {
    lengthMm: 4561, widthMm: 1752, heightMm: 1507, wheelbaseMm: 2651, groundClearanceMm: 179,
    kerbWeightKg: 1205, seatingCapacity: 5, bootSpaceLiters: 521, fuelTankLiters: 45,
    warrantyYears: 4, warrantyKm: 100000,
    trims: [
      { name: 'Virtus Comfortline 1.0 TSI MT', slug: 'virtus-comfortline-mt', priceLakhs: 11.56, fuel: 'Petrol', tx: 'Manual', powerBhp: 114, torqueNm: 178, cc: 999, cylinders: 3, mileageKmpl: 19.4, zeroToHundredSec: 10.4, topSpeedKmph: 190 },
      { name: 'Virtus Topline 1.0 TSI AT', slug: 'virtus-topline-at', priceLakhs: 16.36, fuel: 'Petrol', tx: 'Torque Converter', powerBhp: 114, torqueNm: 178, cc: 999, cylinders: 3, mileageKmpl: 18.12, kerbWeightKg: 1245, zeroToHundredSec: 10.9, topSpeedKmph: 188 },
      { name: 'Virtus GT Plus 1.5 TSI DSG', slug: 'virtus-gt-plus-dsg', priceLakhs: 19.41, fuel: 'Petrol', tx: 'DCT', powerBhp: 148, torqueNm: 250, cc: 1498, cylinders: 4, mileageKmpl: 18.67, kerbWeightKg: 1285, zeroToHundredSec: 8.8, topSpeedKmph: 210 }
    ]
  },
  'model-taigun': {
    lengthMm: 4221, widthMm: 1760, heightMm: 1612, wheelbaseMm: 2651, groundClearanceMm: 188,
    kerbWeightKg: 1230, seatingCapacity: 5, bootSpaceLiters: 385, fuelTankLiters: 50,
    warrantyYears: 4, warrantyKm: 100000,
    trims: [
      { name: 'Taigun Comfortline 1.0 TSI MT', slug: 'taigun-comfortline-mt', priceLakhs: 11.7, fuel: 'Petrol', tx: 'Manual', powerBhp: 114, torqueNm: 178, cc: 999, cylinders: 3, mileageKmpl: 19.2, zeroToHundredSec: 10.6, topSpeedKmph: 185 },
      { name: 'Taigun Topline 1.0 TSI AT', slug: 'taigun-topline-at', priceLakhs: 17.56, fuel: 'Petrol', tx: 'Torque Converter', powerBhp: 114, torqueNm: 178, cc: 999, cylinders: 3, mileageKmpl: 17.88, kerbWeightKg: 1270, zeroToHundredSec: 11.1, topSpeedKmph: 182 },
      { name: 'Taigun GT Plus 1.5 TSI DSG', slug: 'taigun-gt-plus-dsg', priceLakhs: 19.74, fuel: 'Petrol', tx: 'DCT', powerBhp: 148, torqueNm: 250, cc: 1498, cylinders: 4, mileageKmpl: 18.6, kerbWeightKg: 1305, zeroToHundredSec: 9.1, topSpeedKmph: 205 }
    ]
  },

  // ==========================================================================
  // 10. SKODA
  // ==========================================================================
  'model-slavia': {
    lengthMm: 4541, widthMm: 1752, heightMm: 1507, wheelbaseMm: 2651, groundClearanceMm: 179,
    kerbWeightKg: 1200, seatingCapacity: 5, bootSpaceLiters: 521, fuelTankLiters: 45,
    warrantyYears: 4, warrantyKm: 100000,
    trims: [
      { name: 'Slavia Classic 1.0 TSI MT', slug: 'slavia-classic-mt', priceLakhs: 10.69, fuel: 'Petrol', tx: 'Manual', powerBhp: 114, torqueNm: 178, cc: 999, cylinders: 3, mileageKmpl: 20.32, zeroToHundredSec: 10.4, topSpeedKmph: 190 },
      { name: 'Slavia Prestige 1.0 TSI AT', slug: 'slavia-prestige-at', priceLakhs: 16.09, fuel: 'Petrol', tx: 'Torque Converter', powerBhp: 114, torqueNm: 178, cc: 999, cylinders: 3, mileageKmpl: 18.73, kerbWeightKg: 1240, zeroToHundredSec: 10.9, topSpeedKmph: 188 },
      { name: 'Slavia Prestige 1.5 TSI DSG', slug: 'slavia-prestige-dsg', priceLakhs: 18.69, fuel: 'Petrol', tx: 'DCT', powerBhp: 148, torqueNm: 250, cc: 1498, cylinders: 4, mileageKmpl: 19.36, kerbWeightKg: 1280, zeroToHundredSec: 8.8, topSpeedKmph: 210 }
    ]
  },
  'model-kushaq': {
    lengthMm: 4225, widthMm: 1760, heightMm: 1612, wheelbaseMm: 2651, groundClearanceMm: 188,
    kerbWeightKg: 1225, seatingCapacity: 5, bootSpaceLiters: 385, fuelTankLiters: 50,
    warrantyYears: 4, warrantyKm: 100000,
    trims: [
      { name: 'Kushaq Classic 1.0 TSI MT', slug: 'kushaq-classic-mt', priceLakhs: 10.89, fuel: 'Petrol', tx: 'Manual', powerBhp: 114, torqueNm: 178, cc: 999, cylinders: 3, mileageKmpl: 19.76, zeroToHundredSec: 10.6, topSpeedKmph: 185 },
      { name: 'Kushaq Prestige 1.0 TSI AT', slug: 'kushaq-prestige-at', priceLakhs: 16.89, fuel: 'Petrol', tx: 'Torque Converter', powerBhp: 114, torqueNm: 178, cc: 999, cylinders: 3, mileageKmpl: 18.09, kerbWeightKg: 1265, zeroToHundredSec: 11.1, topSpeedKmph: 182 },
      { name: 'Kushaq Monte Carlo 1.5 TSI DSG', slug: 'kushaq-monte-carlo-dsg', priceLakhs: 18.79, fuel: 'Petrol', tx: 'DCT', powerBhp: 148, torqueNm: 250, cc: 1498, cylinders: 4, mileageKmpl: 18.86, kerbWeightKg: 1300, zeroToHundredSec: 9.1, topSpeedKmph: 205 }
    ]
  },
  'model-kylaq': {
    lengthMm: 3995, widthMm: 1783, heightMm: 1619, wheelbaseMm: 2566, groundClearanceMm: 189,
    kerbWeightKg: 1175, seatingCapacity: 5, bootSpaceLiters: 446, fuelTankLiters: 45,
    warrantyYears: 4, warrantyKm: 100000,
    trims: [
      { name: 'Kylaq Classic 1.0 TSI MT', slug: 'kylaq-classic-mt', priceLakhs: 7.89, fuel: 'Petrol', tx: 'Manual', powerBhp: 114, torqueNm: 178, cc: 999, cylinders: 3, mileageKmpl: 19.31, zeroToHundredSec: 10.5, topSpeedKmph: 188 },
      { name: 'Kylaq Signature Plus 1.0 TSI AT', slug: 'kylaq-signature-plus-at', priceLakhs: 11.49, fuel: 'Petrol', tx: 'Torque Converter', powerBhp: 114, torqueNm: 178, cc: 999, cylinders: 3, mileageKmpl: 19.05, kerbWeightKg: 1210, zeroToHundredSec: 11.2, topSpeedKmph: 185 },
      { name: 'Kylaq Prestige 1.0 TSI AT', slug: 'kylaq-prestige-at', priceLakhs: 13.5, fuel: 'Petrol', tx: 'Torque Converter', powerBhp: 114, torqueNm: 178, cc: 999, cylinders: 3, mileageKmpl: 19.05, kerbWeightKg: 1225, zeroToHundredSec: 11.2, topSpeedKmph: 185 }
    ]
  },

  // ==========================================================================
  // 11. BYD, JEEP & BMW
  // ==========================================================================
  'model-byd-atto-3': {
    lengthMm: 4455, widthMm: 1875, heightMm: 1615, wheelbaseMm: 2720, groundClearanceMm: 175,
    kerbWeightKg: 1680, seatingCapacity: 5, bootSpaceLiters: 440, fuelTankLiters: null,
    warrantyYears: 8, warrantyKm: 160000,
    trims: [
      { name: 'Atto 3 Dynamic (49.92 kWh)', slug: 'atto-3-dynamic-49', priceLakhs: 24.99, fuel: 'Electric', tx: 'Single Speed', powerBhp: 201, torqueNm: 310, batteryKwh: 49.92, claimedRangeKm: 468, realWorldRangeKm: 360, chargingHours: 7.5, fastCharging: true, homeCostPerKm: 1.2, zeroToHundredSec: 7.9, topSpeedKmph: 160 },
      { name: 'Atto 3 Premium (60.48 kWh)', slug: 'atto-3-premium-60', priceLakhs: 29.85, fuel: 'Electric', tx: 'Single Speed', powerBhp: 201, torqueNm: 310, batteryKwh: 60.48, claimedRangeKm: 521, realWorldRangeKm: 410, chargingHours: 9.5, fastCharging: true, homeCostPerKm: 1.22, kerbWeightKg: 1750, zeroToHundredSec: 7.3, topSpeedKmph: 160 },
      { name: 'Atto 3 Superior (60.48 kWh)', slug: 'atto-3-superior-60', priceLakhs: 33.99, fuel: 'Electric', tx: 'Single Speed', powerBhp: 201, torqueNm: 310, batteryKwh: 60.48, claimedRangeKm: 521, realWorldRangeKm: 410, chargingHours: 9.5, fastCharging: true, homeCostPerKm: 1.22, kerbWeightKg: 1750, zeroToHundredSec: 7.3, topSpeedKmph: 160 }
    ]
  },
  'model-byd-seal': {
    lengthMm: 4800, widthMm: 1875, heightMm: 1460, wheelbaseMm: 2920, groundClearanceMm: 145,
    kerbWeightKg: 1922, seatingCapacity: 5, bootSpaceLiters: 400, fuelTankLiters: null,
    warrantyYears: 8, warrantyKm: 160000,
    trims: [
      { name: 'Seal Dynamic RWD (61.44 kWh)', slug: 'seal-dynamic-61', priceLakhs: 41.5, fuel: 'Electric', tx: 'Single Speed', powerBhp: 201, torqueNm: 310, batteryKwh: 61.44, claimedRangeKm: 510, realWorldRangeKm: 415, chargingHours: 8.6, fastCharging: true, homeCostPerKm: 1.25, zeroToHundredSec: 7.5, topSpeedKmph: 180 },
      { name: 'Seal Premium RWD (82.56 kWh)', slug: 'seal-premium-82', priceLakhs: 45.7, fuel: 'Electric', tx: 'Single Speed', powerBhp: 308, torqueNm: 360, batteryKwh: 82.56, claimedRangeKm: 650, realWorldRangeKm: 520, chargingHours: 11.2, fastCharging: true, homeCostPerKm: 1.28, kerbWeightKg: 2055, zeroToHundredSec: 5.9, topSpeedKmph: 180 },
      { name: 'Seal Performance AWD (82.56 kWh)', slug: 'seal-performance-awd', priceLakhs: 56.49, fuel: 'Electric', tx: 'Single Speed', powerBhp: 523, torqueNm: 670, batteryKwh: 82.56, claimedRangeKm: 580, realWorldRangeKm: 460, chargingHours: 11.2, fastCharging: true, homeCostPerKm: 1.4, kerbWeightKg: 2185, zeroToHundredSec: 3.8, topSpeedKmph: 180 }
    ]
  },
  'model-jeep-compass': {
    lengthMm: 4405, widthMm: 1818, heightMm: 1640, wheelbaseMm: 2636, groundClearanceMm: 178,
    kerbWeightKg: 1630, seatingCapacity: 5, bootSpaceLiters: 438, fuelTankLiters: 60,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Compass Sport 2.0 Multijet MT', slug: 'compass-sport-mt', priceLakhs: 21.99, fuel: 'Diesel', tx: 'Manual', powerBhp: 168, torqueNm: 350, cc: 1956, cylinders: 4, mileageKmpl: 17.1, zeroToHundredSec: 10.4, topSpeedKmph: 195 },
      { name: 'Compass Longitude 2.0 Multijet AT', slug: 'compass-longitude-at', priceLakhs: 27.99, fuel: 'Diesel', tx: 'Torque Converter', powerBhp: 168, torqueNm: 350, cc: 1956, cylinders: 4, mileageKmpl: 16.2, kerbWeightKg: 1685, zeroToHundredSec: 10.6, topSpeedKmph: 192 },
      { name: 'Compass Model S 4x4 2.0 AT', slug: 'compass-model-s-4x4-at', priceLakhs: 36.97, fuel: 'Diesel', tx: 'Torque Converter', powerBhp: 168, torqueNm: 350, cc: 1956, cylinders: 4, mileageKmpl: 14.9, kerbWeightKg: 1780, zeroToHundredSec: 11.0, topSpeedKmph: 190 }
    ]
  },
  'model-bmw-x1': {
    lengthMm: 4500, widthMm: 1845, heightMm: 1642, wheelbaseMm: 2692, groundClearanceMm: 183,
    kerbWeightKg: 1585, seatingCapacity: 5, bootSpaceLiters: 476, fuelTankLiters: 51,
    warrantyYears: 2, warrantyKm: 200000,
    trims: [
      { name: 'X1 sDrive18i xLine 1.5 Turbo DCT', slug: 'bmw-x1-sdrive18i-xline', priceLakhs: 49.5, fuel: 'Petrol', tx: 'DCT', powerBhp: 134, torqueNm: 230, cc: 1499, cylinders: 3, mileageKmpl: 16.35, zeroToHundredSec: 9.2, topSpeedKmph: 208 },
      { name: 'X1 sDrive18d M Sport 2.0 Diesel DCT', slug: 'bmw-x1-sdrive18d-msport', priceLakhs: 54.3, fuel: 'Diesel', tx: 'DCT', powerBhp: 148, torqueNm: 360, cc: 1995, cylinders: 4, mileageKmpl: 20.37, kerbWeightKg: 1650, zeroToHundredSec: 8.9, topSpeedKmph: 210 },
      { name: 'X1 sDrive18d M Sport Pro DCT', slug: 'bmw-x1-sdrive18d-msport-pro', priceLakhs: 60.84, fuel: 'Diesel', tx: 'DCT', powerBhp: 148, torqueNm: 360, cc: 1995, cylinders: 4, mileageKmpl: 20.37, kerbWeightKg: 1660, zeroToHundredSec: 8.9, topSpeedKmph: 210 }
    ]
  },
  'model-kia-sorento': {
    lengthMm: 4815, widthMm: 1900, heightMm: 1785, wheelbaseMm: 2815, groundClearanceMm: 208,
    kerbWeightKg: 1856, seatingCapacity: 7, bootSpaceLiters: 179, fuelTankLiters: 67,
    warrantyYears: 3, warrantyKm: 100000,
    trims: [
      { name: 'Sorento HTE 2.2 Diesel DCT (7S)', slug: 'sorento-hte-diesel-dct-7s', priceLakhs: 27.99, fuel: 'Diesel', tx: 'DCT', powerBhp: 193, torqueNm: 442, cc: 2151, cylinders: 4, mileageKmpl: 17.66, kerbWeightKg: 1856, zeroToHundredSec: 9.3, topSpeedKmph: 205 },
      { name: 'Sorento HTX 2.2 Diesel AWD DCT (7S)', slug: 'sorento-htx-diesel-awd-dct-7s', priceLakhs: 37.49, fuel: 'Diesel', tx: 'DCT', powerBhp: 193, torqueNm: 442, cc: 2151, cylinders: 4, mileageKmpl: 15.79, kerbWeightKg: 2022, zeroToHundredSec: 9.5, topSpeedKmph: 205 },
      { name: 'Sorento HTX(A) Black Line 1.6 Hybrid AWD AT', slug: 'sorento-htxa-black-line-hybrid-awd-at', priceLakhs: 40.39, fuel: 'Hybrid', tx: 'Torque Converter', powerBhp: 230, torqueNm: 380, cc: 1598, cylinders: 4, mileageKmpl: 17.7, kerbWeightKg: 1960, zeroToHundredSec: 8.8, topSpeedKmph: 195 }
    ]
  }
};

export const VARIANTS_DB: Variant[] = Object.entries(MODEL_SPECS_CATALOG).flatMap(([modelId, entry]) =>
  entry.trims.map(trim => toVariant(modelId, entry, trim))
);
