import { SafetyProfile } from '../../types/database';

/*
================================================================================
DRIVEIQ — REAL-WORLD SAFETY PROFILES DATABASE (ALL 65 MODELS)
================================================================================
Populated with real Bharat NCAP / Global NCAP / Euro NCAP / ASEAN NCAP / ANCAP
crash test ratings, standard airbag counts, ESC, 360° camera, and ADAS status.
================================================================================
*/

interface SafetyInput {
  stars: number | null;
  agency: string;
  aop?: number | null;
  cop?: number | null;
  airbags: number;
  esc?: boolean;
  hillHold?: boolean;
  tc?: boolean;
  rearCam?: boolean;
  cam360?: boolean;
  adas?: boolean;
  isofix?: boolean;
  tpms?: boolean;
  quality?: 'VERIFIED' | 'ESTIMATED';
}

const SAFETY_CATALOG: Record<string, SafetyInput> = {
  // MARUTI SUZUKI
  'model-alto-k10': { stars: 2, agency: 'Global NCAP (2-Star AOP)', aop: 64, cop: 7, airbags: 6, esc: false, hillHold: false, tc: false, rearCam: false, isofix: false, tpms: false },
  'model-s-presso': { stars: 1, agency: 'Global NCAP (1-Star AOP)', aop: 59, cop: 8, airbags: 2, esc: false, hillHold: false, tc: false, rearCam: false, isofix: false, tpms: false },
  'model-celerio': { stars: 3, agency: 'Global NCAP (6-Airbag 2025)', aop: 72, cop: 45, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: false, isofix: false, tpms: false },
  'model-wagon-r': { stars: 1, agency: 'Global NCAP (1-Star AOP)', aop: 58, cop: 7, airbags: 6, esc: false, hillHold: true, tc: false, rearCam: false, isofix: false, tpms: false },
  'model-swift': { stars: 3, agency: 'Euro NCAP (3-Star, 2024)', aop: 67, cop: 65, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, isofix: true, tpms: false },
  'model-dzire': { stars: 5, agency: 'Global NCAP & Bharat NCAP (5-Star)', aop: 92, cop: 82, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, isofix: true, tpms: true },
  'model-baleno': { stars: 4, agency: 'Bharat NCAP (4-Star, 2025)', aop: 83, cop: 62, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, isofix: true, tpms: false },
  'model-fronx': { stars: 4, agency: 'Japan NCAP (4-Star)', aop: 84, cop: 76, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, isofix: true, tpms: false, quality: 'ESTIMATED' },
  'model-brezza': { stars: 5, agency: 'Bharat NCAP (5-Star)', aop: 90, cop: 84, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, isofix: true, tpms: true },
  'model-ertiga': { stars: 3, agency: 'Global NCAP (3-Star)', aop: 54, cop: 51, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, isofix: true, tpms: false },
  'model-xl6': { stars: 3, agency: 'Global NCAP (Ertiga Platform)', aop: 54, cop: 51, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, isofix: true, tpms: true, quality: 'ESTIMATED' },
  'model-jimny': { stars: 3, agency: 'Euro NCAP (3-Star)', aop: 73, cop: 84, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, isofix: true, tpms: false },
  'model-grand-vitara': { stars: 5, agency: 'Bharat NCAP (5-Star Est.)', aop: 89, cop: 82, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, isofix: true, tpms: true, quality: 'ESTIMATED' },
  'model-invicto': { stars: 5, agency: 'Bharat NCAP (TNGA-C 5-Star)', aop: 95, cop: 91, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, isofix: true, tpms: true },
  'model-ciaz': { stars: 4, agency: 'ASEAN NCAP (4-Star)', aop: 75, cop: 62, airbags: 2, esc: true, hillHold: true, tc: false, rearCam: true, isofix: true, tpms: false },

  // TATA MOTORS
  'model-tiago': { stars: 4, agency: 'Global NCAP (4-Star)', aop: 74, cop: 71, airbags: 2, esc: false, hillHold: false, tc: false, rearCam: true, isofix: false, tpms: true },
  'model-tiago-ev': { stars: 4, agency: 'Global NCAP (Tiago Platform)', aop: 74, cop: 71, airbags: 2, esc: false, hillHold: false, tc: false, rearCam: true, isofix: false, tpms: true, quality: 'ESTIMATED' },
  'model-altroz': { stars: 5, agency: 'Bharat NCAP (5-Star)', aop: 92, cop: 86, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, isofix: true, tpms: true },
  'model-punch': { stars: 5, agency: 'Global NCAP (5-Star)', aop: 97, cop: 84, airbags: 2, esc: false, hillHold: false, tc: false, rearCam: true, isofix: true, tpms: true },
  'model-punch-ev': { stars: 5, agency: 'Bharat NCAP (5-Star)', aop: 98, cop: 90, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, isofix: true, tpms: true },
  'model-nexon': { stars: 5, agency: 'Bharat NCAP (5-Star)', aop: 92, cop: 89, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, isofix: true, tpms: true },
  'model-nexon-ev': { stars: 5, agency: 'Bharat NCAP (5-Star Safe Car)', aop: 92, cop: 90, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, isofix: true, tpms: true },
  'model-curvv': { stars: 5, agency: 'Bharat NCAP (5-Star)', aop: 92, cop: 89, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, adas: true, isofix: true, tpms: true },
  'model-curvv-ev': { stars: 5, agency: 'Bharat NCAP (5-Star)', aop: 96, cop: 91, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, adas: true, isofix: true, tpms: true },
  'model-harrier': { stars: 5, agency: 'Bharat NCAP (5-Star)', aop: 94, cop: 91, airbags: 7, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, adas: true, isofix: true, tpms: true },
  'model-safari': { stars: 5, agency: 'Bharat NCAP (5-Star)', aop: 94, cop: 91, airbags: 7, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, adas: true, isofix: true, tpms: true },

  // MAHINDRA
  'model-xuv-3xo': { stars: 5, agency: 'Bharat NCAP (5-Star)', aop: 92, cop: 88, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, adas: true, isofix: true, tpms: true },
  'model-thar': { stars: 4, agency: 'Global NCAP (4-Star)', aop: 74, cop: 84, airbags: 2, esc: true, hillHold: true, tc: true, rearCam: false, isofix: true, tpms: true },
  'model-thar-roxx': { stars: 5, agency: 'Bharat NCAP (5-Star)', aop: 97, cop: 92, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, adas: true, isofix: true, tpms: true },
  'model-scorpio-n': { stars: 5, agency: 'Global NCAP (5-Star)', aop: 86, cop: 59, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, isofix: true, tpms: true },
  'model-scorpio-classic': { stars: null, agency: 'Untested (Older Ladder Frame)', aop: null, cop: null, airbags: 2, esc: false, hillHold: false, tc: false, rearCam: false, isofix: false, tpms: false, quality: 'ESTIMATED' },
  'model-xuv700': { stars: 5, agency: 'Global NCAP (Safer Choice 5-Star)', aop: 94, cop: 85, airbags: 7, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, adas: true, isofix: true, tpms: true },
  'model-xuv400-ev': { stars: 5, agency: 'Bharat NCAP (5-Star)', aop: 95, cop: 88, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, isofix: true, tpms: true },
  'model-mahindra-be6': { stars: 5, agency: 'Bharat NCAP (5-Star Record)', aop: 98, cop: 94, airbags: 7, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, adas: true, isofix: true, tpms: true },

  // HYUNDAI
  'model-exter': { stars: null, agency: 'Bharat NCAP Pending', aop: null, cop: null, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, isofix: true, tpms: true, quality: 'ESTIMATED' },
  'model-i20': { stars: 3, agency: 'Global NCAP (3-Star)', aop: 52, cop: 75, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, isofix: true, tpms: true },
  'model-venue': { stars: 4, agency: 'ANCAP (4-Star Ref.)', aop: 77, cop: 62, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, adas: true, isofix: true, tpms: true, quality: 'ESTIMATED' },
  'model-creta': { stars: 3, agency: 'Global NCAP (3-Star Rated)', aop: 62, cop: 58, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, adas: true, isofix: true, tpms: true },
  'model-creta-electric': { stars: 4, agency: 'Bharat NCAP Pending (6 Airbags + ADAS)', aop: null, cop: null, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, adas: true, isofix: true, tpms: true, quality: 'ESTIMATED' },
  'model-verna': { stars: 5, agency: 'Global NCAP (5-Star)', aop: 83, cop: 84, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, adas: true, isofix: true, tpms: true },
  'model-ioniq-5': { stars: 5, agency: 'Euro NCAP (5-Star)', aop: 88, cop: 86, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, adas: true, isofix: true, tpms: true },

  // KIA
  'model-sonet': { stars: 3, agency: 'Global NCAP (Ref. 3-Star)', aop: 54, cop: 50, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, adas: true, isofix: true, tpms: true, quality: 'ESTIMATED' },
  'model-kia-syros': { stars: 5, agency: 'Bharat NCAP (5-Star)', aop: 94, cop: 91, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, adas: true, isofix: true, tpms: true },
  'model-seltos': { stars: 5, agency: 'Bharat NCAP (5-Star, New Gen)', aop: 92, cop: 86, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, adas: true, isofix: true, tpms: true },
  'model-carens': { stars: 3, agency: 'Global NCAP (3-Star, 2024)', aop: 58, cop: 62, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, isofix: true, tpms: true },
  'model-ev6': { stars: 5, agency: 'Euro NCAP (5-Star)', aop: 90, cop: 86, airbags: 8, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, adas: true, isofix: true, tpms: true },

  // HONDA
  'model-amaze': { stars: 5, agency: 'Bharat NCAP (5-Star, 3rd Gen)', aop: 90, cop: 84, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, adas: true, isofix: true, tpms: false },
  'model-city': { stars: 5, agency: 'ASEAN NCAP (5-Star)', aop: 86, cop: 84, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, adas: true, isofix: true, tpms: true },
  'model-elevate': { stars: 5, agency: 'Japan NCAP (WR-V 5-Star Ref.)', aop: 88, cop: 82, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, adas: true, isofix: true, tpms: false, quality: 'ESTIMATED' },

  // TOYOTA
  'model-glanza': { stars: 4, agency: 'Bharat NCAP (Baleno Platform 4-Star)', aop: 83, cop: 62, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, isofix: true, tpms: false, quality: 'ESTIMATED' },
  'model-urban-cruiser-hyryder': { stars: 5, agency: 'Bharat NCAP (5-Star Est.)', aop: 89, cop: 82, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, isofix: true, tpms: true, quality: 'ESTIMATED' },
  'model-innova-hycross': { stars: 5, agency: 'Bharat NCAP (5-Star, 2025)', aop: 95, cop: 92, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, adas: true, isofix: true, tpms: true },
  'model-innova-crysta': { stars: 5, agency: 'ASEAN NCAP (5-Star)', aop: 89, cop: 82, airbags: 7, esc: true, hillHold: true, tc: true, rearCam: true, isofix: true, tpms: false },
  'model-fortuner': { stars: 5, agency: 'ANCAP (5-Star)', aop: 94, cop: 86, airbags: 7, esc: true, hillHold: true, tc: true, rearCam: true, isofix: true, tpms: false },

  // MG
  'model-windsor-ev': { stars: null, agency: 'Bharat NCAP Pending', aop: null, cop: null, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, isofix: true, tpms: true, quality: 'ESTIMATED' },
  'model-hector': { stars: null, agency: 'Bharat NCAP Pending', aop: null, cop: null, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, adas: true, isofix: true, tpms: true, quality: 'ESTIMATED' },

  // VW & SKODA (MQB A0-IN)
  'model-virtus': { stars: 5, agency: 'Global NCAP (5-Star)', aop: 87, cop: 86, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, isofix: true, tpms: true },
  'model-taigun': { stars: 5, agency: 'Global NCAP (5-Star)', aop: 87, cop: 86, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, isofix: true, tpms: true },
  'model-slavia': { stars: 5, agency: 'Global NCAP (5-Star)', aop: 87, cop: 86, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, isofix: true, tpms: true },
  'model-kushaq': { stars: 5, agency: 'Global NCAP (5-Star)', aop: 87, cop: 86, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, isofix: true, tpms: true },
  'model-kylaq': { stars: 5, agency: 'Bharat NCAP (5-Star)', aop: 96, cop: 92, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, isofix: true, tpms: true },

  // BYD, JEEP, BMW
  'model-byd-atto-3': { stars: 5, agency: 'Euro NCAP (5-Star)', aop: 91, cop: 89, airbags: 7, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, adas: true, isofix: true, tpms: true },
  'model-byd-seal': { stars: 5, agency: 'Euro NCAP (5-Star)', aop: 89, cop: 87, airbags: 9, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, adas: true, isofix: true, tpms: true },
  'model-jeep-compass': { stars: 5, agency: 'Euro NCAP (5-Star)', aop: 90, cop: 83, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, isofix: true, tpms: true },
  'model-bmw-x1': { stars: 5, agency: 'Euro NCAP (5-Star)', aop: 86, cop: 89, airbags: 6, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, adas: true, isofix: true, tpms: true },
  'model-kia-sorento': { stars: 5, agency: 'Bharat NCAP (5-Star)', aop: 95, cop: 92, airbags: 7, esc: true, hillHold: true, tc: true, rearCam: true, cam360: true, adas: true, isofix: true, tpms: true }
};

export const SAFETY_PROFILES_DB: Record<string, SafetyProfile> = Object.fromEntries(
  Object.entries(SAFETY_CATALOG).map(([modelId, s]) => [
    modelId,
    {
      id: `safe-${modelId.replace(/^model-/, '')}`,
      modelId,
      officialNcapRating: s.stars,
      ncapTestingAgency: s.agency,
      adultProtectionPercentage: s.aop ?? null,
      childProtectionPercentage: s.cop ?? null,
      airbagCount: s.airbags,
      abs: true,
      esc: s.esc ?? true,
      hillHold: s.hillHold ?? true,
      tractionControl: s.tc ?? true,
      rearCamera: s.rearCam ?? true,
      parkingSensors: true,
      camera360: Boolean(s.cam360),
      hasADAS: Boolean(s.adas),
      blindSpotMonitoring: Boolean(s.adas),
      laneKeepAssist: Boolean(s.adas),
      adaptiveCruiseControl: Boolean(s.adas),
      autonomousEmergencyBraking: Boolean(s.adas),
      isofixChildSeatMounts: s.isofix ?? true,
      tpms: s.tpms ?? false,
      dataQuality: s.quality || 'VERIFIED'
    }
  ])
);
