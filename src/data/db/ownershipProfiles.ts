import { OwnershipProfile } from '../../types/database';

/*
================================================================================
DRIVEIQ — REAL-WORLD OWNERSHIP & MAINTENANCE PROFILES (ALL 65 MODELS)
================================================================================
Annual scheduled maintenance (INR), comprehensive insurance estimate (INR),
standard/battery warranty, service intervals, parts & service network scores.
================================================================================
*/

type OwnershipTuple = [
  annualMaintRs: number,
  annualInsRs: number,
  warrantyYrs: number,
  warrantyKm: number,
  intervalMonths: number,
  intervalKm: number,
  partsScore: number,
  networkScore: number
];

const OWNERSHIP_CATALOG: Record<string, OwnershipTuple> = {
  // MARUTI SUZUKI (Lowest service cost, widest network in India)
  'model-alto-k10': [4200, 14500, 2, 40000, 12, 10000, 99, 99],
  'model-s-presso': [4300, 15000, 2, 40000, 12, 10000, 99, 99],
  'model-celerio': [4600, 17500, 2, 40000, 12, 10000, 98, 99],
  'model-wagon-r': [4800, 18000, 2, 40000, 12, 10000, 99, 99],
  'model-swift': [5600, 22500, 2, 40000, 12, 10000, 99, 99],
  'model-dzire': [5800, 23000, 2, 40000, 12, 10000, 99, 99],
  'model-baleno': [6200, 24000, 2, 40000, 12, 10000, 98, 98],
  'model-fronx': [6800, 27500, 2, 40000, 12, 10000, 97, 98],
  'model-brezza': [7200, 29500, 2, 40000, 12, 10000, 98, 99],
  'model-ertiga': [7400, 29000, 2, 40000, 12, 10000, 98, 99],
  'model-xl6': [7800, 32000, 2, 40000, 12, 10000, 97, 98],
  'model-jimny': [8400, 34000, 2, 40000, 12, 10000, 90, 96],
  'model-grand-vitara': [8600, 38000, 2, 40000, 12, 10000, 95, 97],
  'model-invicto': [11500, 62000, 3, 100000, 12, 10000, 90, 96],
  'model-ciaz': [6800, 27000, 2, 40000, 12, 10000, 94, 98],

  // TATA MOTORS
  'model-tiago': [6400, 20000, 3, 100000, 12, 15000, 90, 90],
  'model-tiago-ev': [3200, 24000, 8, 160000, 6, 7500, 86, 88],
  'model-altroz': [7600, 25000, 3, 100000, 12, 15000, 90, 90],
  'model-punch': [6900, 22500, 3, 100000, 12, 15000, 92, 91],
  'model-punch-ev': [3800, 28500, 8, 160000, 6, 7500, 86, 88],
  'model-nexon': [9200, 30500, 3, 100000, 12, 15000, 92, 91],
  'model-nexon-ev': [4500, 34000, 8, 160000, 6, 7500, 85, 88],
  'model-curvv': [10800, 38500, 3, 100000, 12, 15000, 86, 89],
  'model-curvv-ev': [5000, 44000, 8, 160000, 12, 15000, 84, 88],
  'model-harrier': [15500, 49000, 3, 100000, 12, 15000, 86, 89],
  'model-safari': [16200, 52000, 3, 100000, 12, 15000, 86, 89],

  // MAHINDRA
  'model-xuv-3xo': [9400, 31000, 3, 100000, 12, 10000, 88, 90],
  'model-thar': [12800, 38000, 3, 100000, 12, 10000, 88, 90],
  'model-thar-roxx': [14500, 44000, 3, 100000, 12, 10000, 86, 90],
  'model-scorpio-n': [14800, 46000, 3, 100000, 12, 10000, 90, 92],
  'model-scorpio-classic': [11500, 39000, 3, 100000, 12, 10000, 94, 93],
  'model-xuv700': [16000, 46000, 3, 100000, 12, 10000, 90, 90],
  'model-xuv400-ev': [4900, 41000, 8, 160000, 12, 10000, 84, 88],
  'model-mahindra-be6': [5200, 42000, 8, 160000, 12, 10000, 84, 88],

  // HYUNDAI
  'model-exter': [6200, 22000, 3, 100000, 12, 10000, 95, 94],
  'model-i20': [6900, 25000, 3, 100000, 12, 10000, 95, 94],
  'model-venue': [8200, 29000, 3, 100000, 12, 10000, 95, 94],
  'model-creta': [12500, 38000, 3, 100000, 12, 10000, 95, 92],
  'model-creta-electric': [4800, 40000, 8, 160000, 12, 10000, 92, 92],
  'model-verna': [9800, 35500, 3, 100000, 12, 10000, 94, 93],
  'model-ioniq-5': [7500, 82000, 8, 160000, 12, 15000, 78, 86],

  // KIA
  'model-sonet': [8500, 30000, 3, 100000, 12, 10000, 90, 87],
  'model-kia-syros': [11500, 35000, 3, 100000, 12, 10000, 90, 86],
  'model-seltos': [11800, 38500, 3, 100000, 12, 10000, 90, 87],
  'model-carens': [10800, 37000, 3, 100000, 12, 10000, 90, 87],
  'model-ev6': [9200, 98000, 8, 160000, 12, 15000, 74, 80],

  // HONDA
  'model-amaze': [6400, 23500, 3, 100000, 12, 10000, 91, 88],
  'model-city': [8900, 36000, 3, 100000, 12, 10000, 91, 88],
  'model-elevate': [8800, 35500, 3, 100000, 12, 10000, 90, 88],

  // TOYOTA (Reliable & reasonable scheduled service)
  'model-glanza': [6000, 24000, 3, 100000, 12, 10000, 96, 94],
  'model-urban-cruiser-hyryder': [8400, 39000, 3, 100000, 12, 10000, 93, 92],
  'model-innova-hycross': [10900, 62000, 3, 100000, 12, 10000, 94, 92],
  'model-innova-crysta': [11200, 56000, 3, 100000, 12, 10000, 95, 93],
  'model-fortuner': [14500, 92000, 3, 100000, 12, 10000, 94, 92],

  // MG MOTOR
  'model-windsor-ev': [4400, 36000, 8, 160000, 12, 10000, 82, 82],
  'model-hector': [11900, 44000, 3, 100000, 12, 10000, 84, 82],

  // VOLKSWAGEN & SKODA
  'model-virtus': [12800, 39500, 4, 100000, 12, 15000, 84, 78],
  'model-taigun': [13200, 40500, 4, 100000, 12, 15000, 84, 78],
  'model-slavia': [12600, 38500, 4, 100000, 12, 15000, 84, 79],
  'model-kushaq': [13000, 39500, 4, 100000, 12, 15000, 84, 79],
  'model-kylaq': [9800, 29500, 4, 100000, 12, 15000, 84, 79],

  // BYD, JEEP, BMW
  'model-byd-atto-3': [6800, 58000, 8, 160000, 12, 20000, 74, 68],
  'model-byd-seal': [8500, 68000, 8, 160000, 12, 20000, 76, 70],
  'model-jeep-compass': [21500, 68000, 3, 100000, 12, 15000, 74, 68],
  'model-bmw-x1': [42000, 112000, 2, 200000, 12, 15000, 78, 72],
  'model-kia-sorento': [10000, 81171, 3, 100000, 12, 10000, 85, 85]
};

export const OWNERSHIP_PROFILES_DB: Record<string, OwnershipProfile> = Object.fromEntries(
  Object.entries(OWNERSHIP_CATALOG).map(([modelId, [maint, ins, wYrs, wKm, iMo, iKm, parts, net]]) => [
    modelId,
    {
      modelId,
      annualMaintenanceEstRs: maint,
      annualInsuranceEstRs: ins,
      warrantyYears: wYrs,
      warrantyKm: wKm,
      serviceIntervalMonths: iMo,
      serviceIntervalKm: iKm,
      partsAvailabilityScore: parts,
      serviceNetworkScore: net
    }
  ])
);
