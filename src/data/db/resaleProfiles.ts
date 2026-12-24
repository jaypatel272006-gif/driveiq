import { ResaleProfile, ResaleConfidence } from '../../types/database';

/*
================================================================================
DRIVEIQ — REAL-WORLD RESALE & DEPRECIATION PROFILES (ALL 65 MODELS)
================================================================================
Based on Indian used-car market demand: Toyota Fortuner/Innova & Maruti mass
models hold peak resale value, while luxury imports and niche EVs depreciate faster.
================================================================================
*/

type ResaleTuple = [yr1: number, yr3: number, yr5: number, annualDepPct: number, confidence: ResaleConfidence];

const RESALE_CATALOG: Record<string, ResaleTuple> = {
  // MARUTI SUZUKI
  'model-alto-k10': [84, 71, 60, 8.0, 'High'],
  'model-s-presso': [81, 67, 56, 8.8, 'High'],
  'model-celerio': [83, 70, 58, 8.4, 'High'],
  'model-wagon-r': [86, 75, 65, 7.0, 'High'],
  'model-swift': [88, 78, 69, 6.2, 'High'],
  'model-dzire': [88, 77, 68, 6.4, 'High'],
  'model-baleno': [86, 75, 65, 7.0, 'High'],
  'model-fronx': [86, 75, 65, 7.0, 'High'],
  'model-brezza': [87, 77, 67, 6.6, 'High'],
  'model-ertiga': [89, 80, 71, 5.8, 'High'],
  'model-xl6': [85, 74, 63, 7.4, 'High'],
  'model-jimny': [80, 68, 57, 8.6, 'Medium'],
  'model-grand-vitara': [86, 75, 64, 7.2, 'High'],
  'model-invicto': [85, 75, 65, 7.0, 'High'],
  'model-ciaz': [79, 64, 52, 9.6, 'Medium'],

  // TATA MOTORS
  'model-tiago': [82, 69, 57, 8.6, 'High'],
  'model-tiago-ev': [78, 64, 52, 9.6, 'Medium'],
  'model-altroz': [82, 69, 58, 8.4, 'High'],
  'model-punch': [85, 74, 63, 7.4, 'High'],
  'model-punch-ev': [80, 67, 54, 9.2, 'Medium'],
  'model-nexon': [85, 74, 63, 7.4, 'High'],
  'model-nexon-ev': [80, 68, 55, 9.0, 'Medium'],
  'model-curvv': [83, 71, 60, 8.0, 'Medium'],
  'model-curvv-ev': [80, 67, 54, 9.2, 'Medium'],
  'model-harrier': [84, 72, 60, 8.0, 'High'],
  'model-safari': [84, 72, 60, 8.0, 'High'],

  // MAHINDRA
  'model-xuv-3xo': [84, 73, 62, 7.6, 'High'],
  'model-thar': [88, 79, 70, 6.0, 'High'],
  'model-thar-roxx': [89, 80, 70, 6.0, 'High'],
  'model-scorpio-n': [88, 78, 68, 6.4, 'High'],
  'model-scorpio-classic': [87, 77, 67, 6.6, 'High'],
  'model-xuv700': [86, 75, 64, 7.8, 'High'],
  'model-xuv400-ev': [78, 63, 50, 10.0, 'Medium'],
  'model-mahindra-be6': [82, 70, 58, 8.6, 'Medium'],

  // HYUNDAI
  'model-exter': [84, 72, 61, 7.8, 'High'],
  'model-i20': [84, 72, 61, 7.8, 'High'],
  'model-venue': [85, 74, 63, 7.4, 'High'],
  'model-creta': [85, 76, 66, 7.5, 'High'],
  'model-creta-electric': [84, 72, 60, 8.2, 'Medium'],
  'model-verna': [83, 71, 60, 8.0, 'High'],
  'model-ioniq-5': [79, 64, 51, 9.8, 'Medium'],

  // KIA
  'model-sonet': [84, 73, 62, 7.6, 'High'],
  'model-kia-syros': [86, 74, 63, 7.8, 'High'],
  'model-seltos': [86, 75, 65, 7.0, 'High'],
  'model-carens': [85, 74, 63, 7.4, 'High'],
  'model-ev6': [78, 62, 48, 10.4, 'Low'],

  // HONDA
  'model-amaze': [84, 73, 62, 7.6, 'High'],
  'model-city': [84, 73, 63, 7.4, 'High'],
  'model-elevate': [84, 72, 61, 7.8, 'High'],

  // TOYOTA
  'model-glanza': [85, 74, 64, 7.2, 'High'],
  'model-urban-cruiser-hyryder': [87, 77, 67, 6.6, 'High'],
  'model-innova-hycross': [90, 82, 74, 5.2, 'High'],
  'model-innova-crysta': [91, 84, 76, 4.8, 'High'],
  'model-fortuner': [92, 85, 78, 4.4, 'High'],

  // MG MOTOR
  'model-windsor-ev': [81, 68, 56, 8.8, 'Medium'],
  'model-hector': [81, 67, 55, 9.0, 'Medium'],

  // VOLKSWAGEN & SKODA
  'model-virtus': [82, 69, 57, 8.6, 'Medium'],
  'model-taigun': [82, 69, 57, 8.6, 'Medium'],
  'model-slavia': [81, 68, 56, 8.8, 'Medium'],
  'model-kushaq': [81, 68, 56, 8.8, 'Medium'],
  'model-kylaq': [83, 71, 59, 8.2, 'Medium'],

  // BYD, JEEP, BMW
  'model-byd-atto-3': [80, 66, 53, 9.4, 'Medium'],
  'model-byd-seal': [81, 67, 54, 9.2, 'Medium'],
  'model-jeep-compass': [77, 61, 47, 10.6, 'Low'],
  'model-bmw-x1': [78, 60, 46, 10.8, 'Medium'],
  'model-kia-sorento': [82, 69, 56, 8.8, 'Medium']
};

export const RESALE_PROFILES_DB: Record<string, ResaleProfile> = Object.fromEntries(
  Object.entries(RESALE_CATALOG).map(([modelId, [yr1, yr3, yr5, dep, confidence]]) => [
    modelId,
    {
      modelId,
      resaleAfter1YearPercent: yr1,
      resaleAfter3YearsPercent: yr3,
      resaleAfter5YearsPercent: yr5,
      annualDepreciationRatePct: dep,
      resaleConfidence: confidence
    }
  ])
);
