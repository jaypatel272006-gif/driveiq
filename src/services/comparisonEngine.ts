import { Vehicle, UserProfile } from '../types/car';
import { calculateOwnershipCost } from './calculators';

export interface CategoryWinner {
  category: string;
  winningVehicleId: string;
  winningVehicleName: string;
  reason: string;
}

export interface ComparisonAnalysis {
  vehicles: Vehicle[];
  winners: CategoryWinner[];
  aiVerdict: string;
  bestOverallVehicleId: string;
  bestValueVehicleId: string;
  bestPerformanceVehicleId: string;
  bestMileageLabel: string;
  bestMileageVehicleId: string;
  bestOwnershipVehicleId: string;
  vehicleAdvantages: Record<string, string[]>;
  verdictCriteriaNote: string;
}

export function compareVehicles(vehicles: Vehicle[], profile?: UserProfile): ComparisonAnalysis {
  if (vehicles.length === 0) {
    return {
      vehicles: [],
      winners: [],
      aiVerdict: 'Select up to 3 vehicles to perform a side-by-side comparison.',
      bestOverallVehicleId: '',
      bestValueVehicleId: '',
      bestPerformanceVehicleId: '',
      bestMileageLabel: '',
      bestMileageVehicleId: '',
      bestOwnershipVehicleId: '',
      vehicleAdvantages: {},
      verdictCriteriaNote: ''
    };
  }

  const winners: CategoryWinner[] = [];
  const annualKm = Math.max(3000, (profile?.monthlyKm || 1500) * 12);

  // Safety Winner
  const safetySorted = [...vehicles].sort((a, b) => b.safetyScore - a.safetyScore);
  winners.push({
    category: 'Safety',
    winningVehicleId: safetySorted[0].id,
    winningVehicleName: safetySorted[0].name,
    reason: `${safetySorted[0].ncapRating}-Star rated (${safetySorted[0].ncapTestAgency}), safety score ${safetySorted[0].safetyScore}/100.`
  });

  // Performance Winner
  const perfSorted = [...vehicles].sort((a, b) => b.performanceScore - a.performanceScore);
  winners.push({
    category: 'Performance',
    winningVehicleId: perfSorted[0].id,
    winningVehicleName: perfSorted[0].name,
    reason: `Strongest power delivery and highway responsiveness (Score: ${perfSorted[0].performanceScore}/100).`
  });

  // Comfort Winner
  const comfortSorted = [...vehicles].sort((a, b) => b.comfortScore - a.comfortScore);
  winners.push({
    category: 'Comfort & Space',
    winningVehicleId: comfortSorted[0].id,
    winningVehicleName: comfortSorted[0].name,
    reason: `Leading ride compliance, cabin refinement, and seating space (Score: ${comfortSorted[0].comfortScore}/100).`
  });

  // Ownership / TCO Winner (lower net 5-year TCO wins)
  const tcoMap: Record<string, number> = {};
  vehicles.forEach(v => {
    const priceRs = Math.round(v.startingPriceLakhs * 100000);
    tcoMap[v.id] = calculateOwnershipCost(v, priceRs, annualKm, 5).netOwnershipCostRs;
  });
  const ownershipSorted = [...vehicles].sort((a, b) => tcoMap[a.id] - tcoMap[b.id]);
  winners.push({
    category: 'Ownership Economics',
    winningVehicleId: ownershipSorted[0].id,
    winningVehicleName: ownershipSorted[0].name,
    reason: `Lowest est. 5-yr net ownership cost (~₹${(tcoMap[ownershipSorted[0].id] / 100000).toFixed(2)}L at ${(annualKm / 1000).toFixed(0)}k km/yr) and ~₹${ownershipSorted[0].annualMaintenanceEstRs.toLocaleString('en-IN')}/yr service.`
  });

  // Resale Winner
  const resaleSorted = [...vehicles].sort((a, b) => b.resaleScore - a.resaleScore);
  winners.push({
    category: 'Resale Retention',
    winningVehicleId: resaleSorted[0].id,
    winningVehicleName: resaleSorted[0].name,
    reason: `Highest 5-year resale value retention (${resaleSorted[0].resaleValue5YrPercent}%).`
  });

  // Value for Money Winner (weighted composite score relative to starting price)
  const valueSorted = [...vehicles].sort((a, b) => {
    const scoreA = (a.safetyScore + a.featureScore + a.comfortScore + a.resaleScore) / (4 * Math.max(4, a.startingPriceLakhs));
    const scoreB = (b.safetyScore + b.featureScore + b.comfortScore + b.resaleScore) / (4 * Math.max(4, b.startingPriceLakhs));
    return scoreB - scoreA;
  });

  // Mileage / Range Winner — compare only comparable units!
  const allEV = vehicles.every(v => v.fuelTypes.every(f => f === 'Electric'));
  const allICE = vehicles.every(v => !v.fuelTypes.includes('Electric') || v.variants[0]?.mileageKmpl < 100);
  let bestMileageVehicleId = '';
  let bestMileageLabel = 'Mixed powertrains';
  if (allEV) {
    const evSorted = [...vehicles].sort(
      (a, b) => (b.variants[0]?.mileageKmpl || 0) - (a.variants[0]?.mileageKmpl || 0)
    );
    if ((evSorted[0].variants[0]?.mileageKmpl || 0) > 0) {
      bestMileageVehicleId = evSorted[0].id;
      bestMileageLabel = `${evSorted[0].variants[0].mileageKmpl} km range`;
    }
  } else if (allICE) {
    const iceSorted = [...vehicles].sort(
      (a, b) => (b.variants[0]?.mileageKmpl || 0) - (a.variants[0]?.mileageKmpl || 0)
    );
    if ((iceSorted[0].variants[0]?.mileageKmpl || 0) > 0) {
      bestMileageVehicleId = iceSorted[0].id;
      bestMileageLabel = `${iceSorted[0].variants[0].mileageKmpl} km/l`;
    }
  } else {
    bestMileageLabel = 'EV vs Fuel (compare by ₹/km)';
  }

  // Key advantages per vehicle based on real comparative metrics
  const vehicleAdvantages: Record<string, string[]> = {};
  const minPrice = Math.min(...vehicles.map(v => v.startingPriceLakhs));
  const maxBoot = Math.max(...vehicles.map(v => v.bootSpaceLiters));
  const maxGC = Math.max(...vehicles.map(v => v.groundClearanceMm));
  const minMaint = Math.min(...vehicles.map(v => v.annualMaintenanceEstRs));
  const maxSafety = Math.max(...vehicles.map(v => v.safetyScore));
  const maxPerf = Math.max(...vehicles.map(v => v.performanceScore));
  const maxResale = Math.max(...vehicles.map(v => v.resaleValue5YrPercent));

  vehicles.forEach(v => {
    const adv: string[] = [];
    if (vehicles.length > 1 && v.startingPriceLakhs === minPrice) {
      adv.push(`Lowest starting price (₹${v.startingPriceLakhs}L)`);
    }
    if (vehicles.length > 1 && v.safetyScore === maxSafety) {
      adv.push(`Top safety score (${v.safetyScore}/100, ${v.ncapRating}★)`);
    }
    if (vehicles.length > 1 && v.performanceScore === maxPerf) {
      adv.push(`Strongest performance score (${v.performanceScore}/100)`);
    }
    if (vehicles.length > 1 && v.bootSpaceLiters === maxBoot) {
      adv.push(`Largest boot capacity (${v.bootSpaceLiters}L)`);
    }
    if (vehicles.length > 1 && v.groundClearanceMm === maxGC) {
      adv.push(`Highest ground clearance (${v.groundClearanceMm} mm)`);
    }
    if (vehicles.length > 1 && v.annualMaintenanceEstRs === minMaint) {
      adv.push(`Lowest service cost (~₹${v.annualMaintenanceEstRs.toLocaleString('en-IN')}/yr)`);
    }
    if (vehicles.length > 1 && v.resaleValue5YrPercent === maxResale) {
      adv.push(`Best 5-yr resale retention (${v.resaleValue5YrPercent}%)`);
    }
    if (adv.length === 0) {
      adv.push(`Balanced ${v.bodyType} (${v.safetyScore}/100 safety, ${v.comfortScore}/100 comfort)`);
    }
    vehicleAdvantages[v.id] = adv.slice(0, 3);
  });

  // Best overall determination
  let bestOverallVehicleId = vehicles[0].id;
  let aiVerdict = '';
  let verdictCriteriaNote = '';

  if (profile) {
    const topPriority = profile.priorities[0] || 'Safety';
    if (topPriority === 'Safety') bestOverallVehicleId = safetySorted[0].id;
    else if (topPriority === 'Performance' || topPriority === 'Driving Experience') bestOverallVehicleId = perfSorted[0].id;
    else if (topPriority === 'Comfort' || topPriority === 'Space') bestOverallVehicleId = comfortSorted[0].id;
    else if (topPriority === 'Maintenance' || topPriority === 'Mileage') bestOverallVehicleId = ownershipSorted[0].id;
    else if (topPriority === 'Resale') bestOverallVehicleId = resaleSorted[0].id;
    else bestOverallVehicleId = valueSorted[0].id;

    const bestVehicle = vehicles.find(v => v.id === bestOverallVehicleId) || vehicles[0];
    verdictCriteriaNote = `Weighted toward your #1 priority (${topPriority}) and ~${(annualKm / 1000).toFixed(0)}k km/yr driving profile. Change your priorities in Find My Car to re-rank.`;
    aiVerdict =
      vehicles.length === 1
        ? `${bestVehicle.name} is currently selected. Add 1 or 2 more vehicles to compare prices, specs, safety, and 5-year ownership costs side-by-side.`
        : `Based on your #1 priority (${topPriority}), ${bestVehicle.name} leads this comparison. It pairs ${topPriority.toLowerCase()} strength with your ₹${profile.budgetLakhs}L target budget, while ${ownershipSorted[0].name} offers the lowest estimated 5-year net ownership outlay.`;
  } else {
    bestOverallVehicleId = safetySorted[0].id;
    verdictCriteriaNote = 'Default ranking emphasizes safety score and build quality; final choice depends on your budget and driving priorities.';
    aiVerdict = `For buyers prioritizing safety, ${safetySorted[0].name} leads. For lowest estimated 5-year ownership cost, ${ownershipSorted[0].name} is the strongest pick.`;
  }

  return {
    vehicles,
    winners,
    aiVerdict,
    bestOverallVehicleId,
    bestValueVehicleId: valueSorted[0].id,
    bestPerformanceVehicleId: perfSorted[0].id,
    bestMileageLabel,
    bestMileageVehicleId,
    bestOwnershipVehicleId: ownershipSorted[0].id,
    vehicleAdvantages,
    verdictCriteriaNote
  };
}
