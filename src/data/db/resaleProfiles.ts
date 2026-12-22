import { ResaleProfile } from '../../types/database';

export const RESALE_PROFILES_DB: Record<string, ResaleProfile> = {
  'model-creta': {
    modelId: 'model-creta',
    resaleAfter1YearPercent: 85,
    resaleAfter3YearsPercent: 76,
    resaleAfter5YearsPercent: 66,
    annualDepreciationRatePct: 7.5,
    resaleConfidence: 'High'
  },
  'model-nexon-ev': {
    modelId: 'model-nexon-ev',
    resaleAfter1YearPercent: 80,
    resaleAfter3YearsPercent: 68,
    resaleAfter5YearsPercent: 55,
    annualDepreciationRatePct: 9.0,
    resaleConfidence: 'Medium'
  },
  'model-xuv700': {
    modelId: 'model-xuv700',
    resaleAfter1YearPercent: 86,
    resaleAfter3YearsPercent: 75,
    resaleAfter5YearsPercent: 64,
    annualDepreciationRatePct: 7.8,
    resaleConfidence: 'High'
  },
  'model-kia-syros': {
    modelId: 'model-kia-syros',
    resaleAfter1YearPercent: 86,
    resaleAfter3YearsPercent: 74,
    resaleAfter5YearsPercent: 63,
    annualDepreciationRatePct: 7.8,
    resaleConfidence: 'High'
  },
  'model-mahindra-be6': {
    modelId: 'model-mahindra-be6',
    resaleAfter1YearPercent: 82,
    resaleAfter3YearsPercent: 70,
    resaleAfter5YearsPercent: 58,
    annualDepreciationRatePct: 8.6,
    resaleConfidence: 'Medium'
  },
  'model-creta-electric': {
    modelId: 'model-creta-electric',
    resaleAfter1YearPercent: 84,
    resaleAfter3YearsPercent: 72,
    resaleAfter5YearsPercent: 60,
    annualDepreciationRatePct: 8.2,
    resaleConfidence: 'Medium'
  },
  'model-byd-seal': {
    modelId: 'model-byd-seal',
    resaleAfter1YearPercent: 81,
    resaleAfter3YearsPercent: 67,
    resaleAfter5YearsPercent: 54,
    annualDepreciationRatePct: 9.2,
    resaleConfidence: 'Medium'
  }
};
