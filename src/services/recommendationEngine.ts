import { Vehicle, UserProfile, RecommendationResult, ScoreBreakdown, PriorityCategory } from '../types/car';
import { vehicleDb } from '../data/db/vehicleDatabase';

export function calculateRecommendation(vehicle: Vehicle, profile: UserProfile): RecommendationResult {
  const complete = vehicleDb.getCompleteVehicleDataByModelId(vehicle.id);
  const scores = complete?.scores || {
    safetyScore: vehicle.safetyScore,
    comfortScore: vehicle.comfortScore,
    performanceScore: vehicle.performanceScore,
    featureScore: vehicle.featureScore,
    reliabilityScore: vehicle.reliabilityScore,
    maintenanceScore: vehicle.maintenanceScore,
    ownershipScore: 88,
    resaleScore: vehicle.resaleScore,
    citySuitability: vehicle.citySuitability,
    highwaySuitability: vehicle.highwaySuitability,
    familySuitability: vehicle.familySuitability,
    valueForMoneyScore: 88
  };

  // 1. Budget Fit Score (0 - 100)
  let budgetFit = 100;
  const startPrice = vehicle.startingPriceLakhs;
  const userBudget = profile.budgetLakhs;

  if (startPrice <= userBudget && vehicle.maxPriceLakhs >= userBudget * 0.8) {
    budgetFit = 100;
  } else if (startPrice <= userBudget * 1.15) {
    budgetFit = Math.max(50, 100 - Math.round(((startPrice - userBudget) / userBudget) * 200));
  } else if (startPrice > userBudget * 1.15) {
    budgetFit = Math.max(10, 100 - Math.round(((startPrice - userBudget) / userBudget) * 300));
  } else {
    budgetFit = 92; // Slightly under budget
  }

  // 2. Fuel Fit Score (0 - 100) — supports single or multi-select fuels
  const fuelPrefs =
    profile.fuelPreferences && profile.fuelPreferences.length > 0
      ? profile.fuelPreferences
      : profile.fuelPreference !== "Doesn't matter"
      ? [profile.fuelPreference]
      : [];

  let fuelFit = 100;
  if (fuelPrefs.length > 0 && !fuelPrefs.includes("Doesn't matter")) {
    const fuelScores = fuelPrefs.map(pref => {
      if (vehicle.fuelTypes.includes(pref)) return 100;
      if (pref === 'Hybrid' && vehicle.fuelTypes.includes('Petrol')) return 75;
      if (pref === 'Electric' && !vehicle.fuelTypes.includes('Electric')) return 20;
      return 40;
    });
    fuelFit = Math.max(...fuelScores);
  }

  // 3. Transmission Fit Score (0 - 100) — supports single or multi-select transmissions
  const txPrefs =
    profile.transmissionPreferences && profile.transmissionPreferences.length > 0
      ? profile.transmissionPreferences
      : profile.transmissionPreference !== "Doesn't matter"
      ? [profile.transmissionPreference]
      : [];

  let transmissionFit = 100;
  if (txPrefs.length > 0 && !txPrefs.includes("Doesn't matter")) {
    const txScores = txPrefs.map(pref => {
      if (pref === 'Any Automatic') {
        return vehicle.transmissions.some(t => t !== 'Manual') ? 100 : 30;
      }
      if (vehicle.transmissions.includes(pref)) return 100;
      return vehicle.transmissions.some(t => t !== 'Manual') ? 70 : 40;
    });
    transmissionFit = Math.max(...txScores);
  }

  // 4. Environment / Usage Fit Score (City vs Highway vs Hills)
  const usageFit = Math.round(
    ((scores.citySuitability * 10 * profile.cityPercentage) +
     (scores.highwaySuitability * 10 * profile.highwayPercentage) +
     (scores.familySuitability * 10 * profile.hillsPercentage)) / 100
  );

  // 5. Family & Boot Practicality Fit (0 - 100)
  let familyFit = 100;
  if (vehicle.seatingCapacity < profile.familySize) {
    familyFit = 30;
  } else if (vehicle.seatingCapacity === profile.familySize) {
    familyFit = 95;
  } else {
    familyFit = 100;
  }

  const reqLiters = profile.bootRequirement === 'Small' ? 300
    : profile.bootRequirement === 'Medium' ? 370
    : profile.bootRequirement === 'Large' ? 430 : 480;

  if (vehicle.bootSpaceLiters < reqLiters) {
    familyFit = Math.max(40, familyFit - 20);
  }

  // 6. Running Cost Fit (based on monthly KM & fuel efficiency)
  let runningCostFit = 80;
  if (vehicle.fuelTypes.includes('Electric')) {
    runningCostFit = 98;
  } else if (vehicle.fuelTypes.includes('Hybrid') || vehicle.fuelTypes.includes('CNG')) {
    runningCostFit = 92;
  } else if (vehicle.fuelTypes.includes('Diesel')) {
    runningCostFit = 85;
  } else {
    runningCostFit = 72;
  }

  // 7. Body Category Fit (0 - 100) — supports single or multi-select body categories
  const bodyPrefs =
    profile.bodyPreferences && profile.bodyPreferences.length > 0
      ? profile.bodyPreferences
      : profile.bodyPreference && profile.bodyPreference !== "Doesn't matter"
      ? [profile.bodyPreference]
      : [];

  let bodyFit = 100;
  if (bodyPrefs.length > 0) {
    const bodyScores = bodyPrefs.map(pref => {
      if (vehicle.bodyType === pref) return 100;
      if ((pref === 'SUV' && vehicle.bodyType === 'Compact SUV') || (pref === 'Compact SUV' && vehicle.bodyType === 'SUV')) {
        return 75;
      }
      return 35;
    });
    bodyFit = Math.max(...bodyScores);
  }

  // 8. Important Features Fit (0 - 100)
  let featureMatchFit = scores.featureScore;
  const requestedFeatures = profile.desiredFeatures || [];
  const missingRequested: string[] = [];
  const matchedRequested: string[] = [];
  if (requestedFeatures.length > 0) {
    requestedFeatures.forEach(feat => {
      const hasFeat =
        (feat === 'Sunroof' && vehicle.variants.some(v => v.hasSunroof)) ||
        (feat === 'ADAS' && vehicle.variants.some(v => v.hasADAS)) ||
        (feat === '360 Camera' && vehicle.variants.some(v => v.has360Camera)) ||
        (feat === 'Ventilated Seats' && vehicle.variants.some(v => v.hasVentilatedSeats)) ||
        (feat === '6+ Airbags' && vehicle.variants.some(v => v.airbagCount >= 6));
      if (hasFeat) matchedRequested.push(feat);
      else missingRequested.push(feat);
    });
    featureMatchFit = Math.round((matchedRequested.length / requestedFeatures.length) * 100);
  }

  // Sub-scores
  const safetyFit = scores.safetyScore;
  const comfortFit = scores.comfortScore;
  const performanceFit = scores.performanceScore;
  const reliabilityFit = scores.reliabilityScore;
  const resaleFit = scores.resaleScore;

  const scoreBreakdown: ScoreBreakdown = {
    budgetFit,
    fuelFit,
    transmissionFit,
    usageFit,
    familyFit,
    safetyFit,
    comfortFit,
    performanceFit,
    runningCostFit,
    reliabilityFit,
    resaleFit
  };

  // Dynamic Priority Weights Mapping
  const priorityWeights: Record<PriorityCategory, number> = {
    'Safety': 1.0,
    'Mileage': 1.0,
    'Performance': 1.0,
    'Comfort': 1.0,
    'Features': 1.0,
    'Space': 1.0,
    'Reliability': 1.0,
    'Maintenance': 1.0,
    'Resale': 1.0,
    'Looks': 1.0,
    'Driving Experience': 1.0,
    'Technology': 1.0
  };

  profile.priorities.forEach((p, idx) => {
    const weightMultiplier = Math.max(1.1, 2.5 - (idx * 0.15));
    if (priorityWeights[p] !== undefined) {
      priorityWeights[p] = weightMultiplier;
    }
  });

  // Calculate Weighted Match Sum
  let totalScore = 0;
  let totalWeight = 0;

  const components = [
    { value: budgetFit, weight: 2.2 },
    { value: fuelFit, weight: 1.8 },
    { value: transmissionFit, weight: 1.6 },
    { value: bodyFit, weight: profile.bodyPreference && profile.bodyPreference !== "Doesn't matter" ? 1.8 : 0.6 },
    { value: usageFit, weight: 1.5 },
    { value: familyFit, weight: 1.4 },
    { value: safetyFit, weight: priorityWeights['Safety'] },
    { value: runningCostFit, weight: priorityWeights['Mileage'] },
    { value: performanceFit, weight: priorityWeights['Performance'] },
    { value: comfortFit, weight: priorityWeights['Comfort'] },
    { value: featureMatchFit, weight: requestedFeatures.length > 0 ? Math.max(1.6, priorityWeights['Features']) : priorityWeights['Features'] },
    { value: reliabilityFit, weight: priorityWeights['Reliability'] },
    { value: resaleFit, weight: priorityWeights['Resale'] }
  ];

  components.forEach(c => {
    totalScore += c.value * c.weight;
    totalWeight += c.weight;
  });

  const finalMatchPercent = Math.min(99, Math.max(45, Math.round(totalScore / totalWeight)));

  // Dynamic Score Ring Color
  let matchRingColor = '#06b6d4';
  if (finalMatchPercent >= 90) matchRingColor = '#10b981';
  else if (finalMatchPercent >= 80) matchRingColor = '#06b6d4';
  else if (finalMatchPercent >= 70) matchRingColor = '#3b82f6';
  else matchRingColor = '#f59e0b';

  // Why We Recommend List
  const whyRecommend: string[] = [];
  if (profile.bodyPreference && profile.bodyPreference !== "Doesn't matter" && vehicle.bodyType === profile.bodyPreference) {
    whyRecommend.push(`Matches your preferred ${vehicle.bodyType} category`);
  }
  if (budgetFit >= 90) whyRecommend.push(`Fits within your ₹${profile.budgetLakhs} Lakh target budget`);
  if (matchedRequested.length > 0) whyRecommend.push(`Includes requested ${matchedRequested.join(', ')}`);
  if (safetyFit >= 90) whyRecommend.push(`Strong ${vehicle.ncapRating}-Star safety rating for family protection`);
  if (usageFit >= 85) whyRecommend.push(`Optimized for ${profile.cityPercentage}% City / ${profile.highwayPercentage}% Highway driving`);
  if (runningCostFit >= 85) whyRecommend.push(`Efficient running economics for ${profile.monthlyKm} km/month`);
  if (resaleFit >= 88) whyRecommend.push(`High 5-year resale value retention (${vehicle.resaleValue5YrPercent}%)`);
  if (whyRecommend.length < 3) whyRecommend.push(`Practical ${vehicle.bootSpaceLiters}L boot & ${vehicle.seatingCapacity}-seat cabin`);

  // Things to Consider List
  const thingsToConsider: string[] = [];
  if (missingRequested.length > 0) thingsToConsider.push(`Does not offer ${missingRequested.join(', ')} in this lineup`);
  if (vehicle.ncapRating < 4) thingsToConsider.push(`NCAP rating is ${vehicle.ncapRating}-Star (${vehicle.ncapTestAgency})`);
  if (startPrice > profile.budgetLakhs) thingsToConsider.push(`Starting price (₹${startPrice}L) exceeds your ₹${profile.budgetLakhs}L target`);
  if (vehicle.bootSpaceLiters < reqLiters) thingsToConsider.push(`Boot capacity (${vehicle.bootSpaceLiters}L) is smaller than your ${profile.bootRequirement} preference`);
  if (scores.maintenanceScore < 80) thingsToConsider.push(`Annual maintenance costs (~₹${vehicle.annualMaintenanceEstRs.toLocaleString()}/yr) are above average`);
  if (thingsToConsider.length === 0) thingsToConsider.push(`Higher variants required for full top-trim feature suite`);

  return {
    vehicle,
    matchPercentage: finalMatchPercent,
    matchRingColor,
    scoreBreakdown,
    whyRecommend: whyRecommend.slice(0, 4),
    thingsToConsider: thingsToConsider.slice(0, 3)
  };
}

export function rankVehicles(vehicles: Vehicle[], profile: UserProfile): RecommendationResult[] {
  const results = vehicles.map(v => calculateRecommendation(v, profile));
  return results.sort((a, b) => b.matchPercentage - a.matchPercentage);
}
