import { DriveIQScores } from '../../types/database';

/*
================================================================================
DRIVEIQ — MODEL SCORING MATRIX (ALL 65 MODELS)
================================================================================
Tuple order:
[safety, comfort, performance, features, reliability, maintenance, ownership, resale, city(1-10), highway(1-10), family(1-10), value]
================================================================================
*/

type ScoreTuple = [
  number, number, number, number, number, number,
  number, number, number, number, number, number
];

const SCORES_CATALOG: Record<string, ScoreTuple> = {
  // MARUTI SUZUKI
  'model-alto-k10': [54, 62, 62, 58, 94, 98, 96, 86, 10, 5, 6, 94],
  'model-s-presso': [46, 60, 62, 56, 93, 98, 95, 81, 10, 5, 6, 90],
  'model-celerio': [68, 68, 64, 66, 94, 98, 96, 84, 10, 6, 7, 92],
  'model-wagon-r': [48, 72, 68, 64, 95, 98, 96, 91, 10, 6, 8, 93],
  'model-swift': [74, 78, 76, 78, 94, 96, 95, 94, 10, 7, 7, 91],
  'model-dzire': [92, 82, 74, 84, 95, 96, 96, 94, 10, 8, 8, 95],
  'model-baleno': [84, 83, 76, 85, 94, 95, 95, 91, 10, 8, 8, 92],
  'model-fronx': [84, 83, 82, 86, 94, 94, 94, 91, 9, 8, 8, 91],
  'model-brezza': [92, 85, 78, 86, 95, 94, 95, 93, 9, 8, 9, 93],
  'model-ertiga': [72, 84, 72, 76, 95, 94, 95, 96, 8, 8, 10, 95],
  'model-xl6': [74, 88, 72, 83, 95, 93, 94, 89, 8, 8, 10, 90],
  'model-jimny': [74, 70, 68, 74, 90, 90, 88, 82, 8, 6, 6, 78],
  'model-grand-vitara': [89, 89, 80, 90, 94, 93, 94, 91, 9, 9, 9, 92],
  'model-invicto': [94, 95, 86, 91, 95, 90, 92, 92, 7, 10, 10, 90],
  'model-ciaz': [76, 88, 74, 75, 93, 93, 90, 74, 8, 8, 9, 82],

  // TATA MOTORS
  'model-tiago': [80, 74, 68, 74, 82, 88, 86, 82, 9, 7, 7, 89],
  'model-tiago-ev': [80, 78, 74, 80, 82, 96, 92, 75, 10, 6, 7, 92],
  'model-altroz': [94, 82, 76, 86, 84, 87, 86, 83, 9, 8, 8, 91],
  'model-punch': [90, 78, 70, 80, 84, 88, 88, 89, 10, 7, 8, 93],
  'model-punch-ev': [96, 83, 84, 90, 83, 96, 92, 78, 10, 7, 8, 94],
  'model-nexon': [94, 84, 84, 90, 84, 86, 87, 89, 9, 8, 9, 92],
  'model-nexon-ev': [98, 88, 92, 92, 82, 96, 92, 78, 10, 8, 9, 94],
  'model-curvv': [94, 86, 86, 92, 83, 84, 86, 85, 8, 9, 8, 90],
  'model-curvv-ev': [96, 88, 90, 93, 82, 95, 91, 78, 9, 9, 8, 91],
  'model-harrier': [96, 91, 90, 93, 82, 78, 82, 86, 7, 10, 9, 89],
  'model-safari': [96, 93, 89, 94, 82, 77, 82, 86, 6, 10, 10, 89],

  // MAHINDRA
  'model-xuv-3xo': [94, 86, 88, 92, 84, 85, 86, 88, 9, 9, 8, 94],
  'model-thar': [78, 66, 84, 68, 85, 80, 82, 94, 6, 7, 5, 85],
  'model-thar-roxx': [96, 82, 88, 90, 85, 79, 84, 94, 7, 9, 8, 92],
  'model-scorpio-n': [92, 85, 92, 86, 86, 79, 84, 93, 6, 10, 9, 91],
  'model-scorpio-classic': [58, 68, 76, 58, 88, 83, 84, 91, 6, 8, 8, 84],
  'model-xuv700': [98, 95, 98, 94, 84, 75, 84, 88, 7, 10, 10, 91],
  'model-xuv400-ev': [94, 84, 90, 84, 83, 94, 88, 72, 9, 8, 8, 86],
  'model-mahindra-be6': [97, 90, 96, 96, 84, 95, 92, 82, 9, 9, 8, 94],

  // HYUNDAI
  'model-exter': [76, 80, 70, 84, 90, 91, 91, 86, 10, 7, 8, 90],
  'model-i20': [72, 84, 75, 86, 90, 90, 90, 86, 10, 8, 8, 87],
  'model-venue': [82, 82, 83, 86, 90, 89, 90, 89, 9, 8, 8, 89],
  'model-creta': [82, 92, 85, 95, 88, 85, 88, 92, 9, 8, 9, 89],
  'model-creta-electric': [87, 93, 91, 94, 88, 96, 94, 85, 10, 9, 9, 93],
  'model-verna': [92, 90, 93, 92, 90, 86, 89, 85, 8, 10, 8, 91],
  'model-ioniq-5': [95, 96, 93, 96, 90, 91, 89, 75, 8, 10, 9, 88],

  // KIA
  'model-sonet': [76, 82, 84, 90, 89, 88, 89, 88, 9, 8, 8, 89],
  'model-kia-syros': [92, 91, 84, 95, 86, 86, 88, 86, 10, 8, 9, 92],
  'model-seltos': [92, 90, 89, 95, 88, 85, 88, 91, 9, 9, 9, 91],
  'model-carens': [76, 90, 84, 88, 88, 86, 89, 89, 8, 9, 10, 92],
  'model-ev6': [96, 93, 98, 96, 90, 89, 87, 72, 7, 10, 8, 84],

  // HONDA
  'model-amaze': [90, 83, 76, 84, 94, 92, 93, 88, 10, 8, 8, 93],
  'model-city': [90, 92, 84, 88, 94, 88, 91, 88, 8, 10, 9, 90],
  'model-elevate': [88, 89, 82, 85, 94, 89, 91, 86, 9, 9, 9, 90],

  // TOYOTA
  'model-glanza': [84, 83, 76, 85, 96, 96, 96, 90, 10, 8, 8, 92],
  'model-urban-cruiser-hyryder': [89, 89, 80, 90, 96, 93, 95, 93, 9, 9, 9, 93],
  'model-innova-hycross': [95, 96, 87, 92, 97, 91, 94, 96, 7, 10, 10, 93],
  'model-innova-crysta': [91, 91, 84, 78, 98, 90, 94, 98, 6, 10, 10, 90],
  'model-fortuner': [92, 86, 90, 80, 98, 87, 93, 99, 5, 10, 9, 84],

  // MG MOTOR
  'model-windsor-ev': [80, 93, 82, 92, 84, 94, 90, 79, 9, 8, 9, 94],
  'model-hector': [80, 92, 82, 94, 84, 82, 84, 78, 7, 9, 9, 87],

  // VOLKSWAGEN & SKODA
  'model-virtus': [93, 88, 94, 88, 86, 80, 84, 82, 8, 10, 8, 90],
  'model-taigun': [93, 87, 92, 86, 86, 79, 84, 82, 9, 9, 8, 89],
  'model-slavia': [93, 89, 94, 88, 86, 80, 84, 81, 8, 10, 8, 90],
  'model-kushaq': [93, 87, 92, 86, 86, 79, 84, 81, 9, 9, 8, 89],
  'model-kylaq': [95, 84, 88, 84, 86, 84, 86, 84, 9, 9, 8, 93],

  // BYD, JEEP, BMW
  'model-byd-atto-3': [95, 92, 92, 94, 88, 90, 86, 75, 8, 9, 9, 87],
  'model-byd-seal': [96, 94, 99, 97, 88, 88, 86, 76, 8, 10, 8, 89],
  'model-jeep-compass': [92, 88, 89, 86, 78, 68, 74, 70, 7, 10, 8, 77],
  'model-bmw-x1': [95, 94, 91, 95, 86, 62, 74, 68, 8, 10, 9, 76],
  'model-kia-sorento': [96, 94, 90, 96, 86, 78, 82, 79, 7, 10, 10, 86]
};

export const DRIVEIQ_SCORES_DB: Record<string, DriveIQScores> = Object.fromEntries(
  Object.entries(SCORES_CATALOG).map(([modelId, t]) => [
    modelId,
    {
      safetyScore: t[0],
      comfortScore: t[1],
      performanceScore: t[2],
      featureScore: t[3],
      reliabilityScore: t[4],
      maintenanceScore: t[5],
      ownershipScore: t[6],
      resaleScore: t[7],
      citySuitability: t[8],
      highwaySuitability: t[9],
      familySuitability: t[10],
      valueForMoneyScore: t[11]
    }
  ])
);
