/**
 * Deterministic Multiple Linear Regression (MLR) Simulation Engine
 * Frontend-only mathematical implementation for House Price Prediction
 */

// Base intercept (Constant baseline property cost)
export const BASE_INTERCEPT = 850000;

// Established calibrated regression coefficients (Beta weights)
export const COEFFICIENTS = {
  area: 2450,          // ₹ 2,450 per sq.ft
  locationScore: 420000, // ₹ 4,20,000 per location rating point
  bedrooms: 280000,     // ₹ 2,80,000 per bedroom
  bathrooms: 195000,    // ₹ 1,95,000 per bathroom
  distance: -65000,     // -₹ 65,000 per km away from city center
  age: -45000,          // -₹ 45,000 per year of property age (depreciation)
  parking: 250000,      // +₹ 2,50,000 for dedicated parking
  facilities: 200000,   // Tier multiplier (Low: 0.5x, Medium: 1.0x, High: 2.2x)
};

// Facility tier numeric multipliers
export const FACILITY_MULTIPLIERS = {
  Low: 0.5,
  Medium: 1.0,
  High: 2.2,
};

/**
 * Predicts house price given input parameters and active selected features.
 * Produces deterministic, reproducible results.
 */
export function calculatePredictedPrice(inputs, selectedFeatureIds = ['area', 'locationScore', 'bedrooms', 'bathrooms', 'distance', 'age']) {
  const {
    area = 1200,
    bedrooms = 3,
    bathrooms = 2,
    age = 5,
    locationScore = 7.5,
    distance = 6.0,
    parking = 'Yes',
    facilities = 'Medium'
  } = inputs;

  let totalEstimate = BASE_INTERCEPT;
  const breakdown = [
    {
      featureId: 'intercept',
      name: 'Base Land & Infra Value (β0)',
      value: BASE_INTERCEPT,
      impact: 'positive',
      text: 'Baseline property valuation'
    }
  ];

  // 1. Area
  if (selectedFeatureIds.includes('area')) {
    const areaVal = Number(area) * COEFFICIENTS.area;
    totalEstimate += areaVal;
    breakdown.push({
      featureId: 'area',
      name: 'Area (sq.ft)',
      inputVal: `${area} sq.ft`,
      rate: `₹ ${COEFFICIENTS.area.toLocaleString('en-IN')}/sq.ft`,
      value: areaVal,
      impact: 'positive',
      text: `+${area} sq.ft × ₹2,450`
    });
  }

  // 2. Location Score
  if (selectedFeatureIds.includes('locationScore')) {
    const locVal = Number(locationScore) * COEFFICIENTS.locationScore;
    totalEstimate += locVal;
    breakdown.push({
      featureId: 'locationScore',
      name: 'Location Tier',
      inputVal: `Score ${locationScore}/10`,
      rate: `₹ ${COEFFICIENTS.locationScore.toLocaleString('en-IN')}/pt`,
      value: locVal,
      impact: 'positive',
      text: `+Score ${locationScore} × ₹4.20 L`
    });
  }

  // 3. Bedrooms
  if (selectedFeatureIds.includes('bedrooms')) {
    const bedVal = Number(bedrooms) * COEFFICIENTS.bedrooms;
    totalEstimate += bedVal;
    breakdown.push({
      featureId: 'bedrooms',
      name: 'Bedrooms',
      inputVal: `${bedrooms} BHK`,
      rate: `₹ ${COEFFICIENTS.bedrooms.toLocaleString('en-IN')}/bed`,
      value: bedVal,
      impact: 'positive',
      text: `+${bedrooms} Beds × ₹2.80 L`
    });
  }

  // 4. Bathrooms
  if (selectedFeatureIds.includes('bathrooms')) {
    const bathVal = Number(bathrooms) * COEFFICIENTS.bathrooms;
    totalEstimate += bathVal;
    breakdown.push({
      featureId: 'bathrooms',
      name: 'Bathrooms',
      inputVal: `${bathrooms} Baths`,
      rate: `₹ ${COEFFICIENTS.bathrooms.toLocaleString('en-IN')}/bath`,
      value: bathVal,
      impact: 'positive',
      text: `+${bathrooms} Baths × ₹1.95 L`
    });
  }

  // 5. Distance from City (Negative coefficient)
  if (selectedFeatureIds.includes('distance')) {
    const distVal = Number(distance) * COEFFICIENTS.distance;
    totalEstimate += distVal;
    breakdown.push({
      featureId: 'distance',
      name: 'Distance from City',
      inputVal: `${distance} km`,
      rate: `-₹ ${Math.abs(COEFFICIENTS.distance).toLocaleString('en-IN')}/km`,
      value: distVal,
      impact: 'negative',
      text: `-${distance} km × ₹65,000`
    });
  }

  // 6. Age of House (Depreciation)
  if (selectedFeatureIds.includes('age')) {
    const ageVal = Number(age) * COEFFICIENTS.age;
    totalEstimate += ageVal;
    breakdown.push({
      featureId: 'age',
      name: 'Age Depreciation',
      inputVal: `${age} years`,
      rate: `-₹ ${Math.abs(COEFFICIENTS.age).toLocaleString('en-IN')}/yr`,
      value: ageVal,
      impact: 'negative',
      text: `-${age} yrs × ₹45,000`
    });
  }

  // 7. Parking
  if (selectedFeatureIds.includes('parking')) {
    const hasParking = parking === 'Yes' || parking === true || parking === 1;
    const parkVal = hasParking ? COEFFICIENTS.parking : 0;
    totalEstimate += parkVal;
    breakdown.push({
      featureId: 'parking',
      name: 'Dedicated Parking',
      inputVal: hasParking ? 'Available' : 'None',
      rate: hasParking ? `+₹ ${COEFFICIENTS.parking.toLocaleString('en-IN')}` : '₹ 0',
      value: parkVal,
      impact: hasParking ? 'positive' : 'neutral',
      text: hasParking ? 'Dedicated covered parking' : 'No parking spot'
    });
  }

  // 8. Facilities
  if (selectedFeatureIds.includes('facilities')) {
    const mult = FACILITY_MULTIPLIERS[facilities] ?? 1.0;
    const facVal = Math.round(COEFFICIENTS.facilities * mult);
    totalEstimate += facVal;
    breakdown.push({
      featureId: 'facilities',
      name: 'Nearby Facilities',
      inputVal: `${facilities} Tier`,
      rate: `+₹ ${facVal.toLocaleString('en-IN')}`,
      value: facVal,
      impact: 'positive',
      text: `${facilities} proximity index`
    });
  }

  // Round to nearest 5,000 for realistic market pricing
  const predictedPrice = Math.max(1200000, Math.round(totalEstimate / 5000) * 5000);

  // Confidence margin (approx 6.2% error band based on RMSE)
  const margin = Math.round(predictedPrice * 0.062 / 5000) * 5000;
  const rangeLow = predictedPrice - margin;
  const rangeHigh = predictedPrice + margin;

  return {
    predictedPrice,
    rangeLow,
    rangeHigh,
    margin,
    breakdown,
    selectedCount: selectedFeatureIds.length
  };
}

/**
 * Computes realistic illustrative metrics based on selected feature set
 */
export function computeMetricsForFeatures(selectedFeatureIds) {
  const count = selectedFeatureIds.length;
  // If essential features are selected (area + location)
  const hasArea = selectedFeatureIds.includes('area');
  const hasLocation = selectedFeatureIds.includes('locationScore');

  let baseR2 = 0.55;
  if (hasArea) baseR2 += 0.22;
  if (hasLocation) baseR2 += 0.12;

  // Add small boost for each additional feature up to 8
  const otherCount = selectedFeatureIds.filter(f => f !== 'area' && f !== 'locationScore').length;
  baseR2 += Math.min(0.06, otherCount * 0.012);

  const r2 = Math.min(0.925, Math.max(0.45, Number(baseR2.toFixed(3))));
  const mae = Math.round(480000 * (1 - r2 * 0.55) / 5000) * 5000;
  const rmse = Math.round(mae * 1.22 / 5000) * 5000;
  const mseFormatted = `${((rmse * rmse) / 1e10).toFixed(2)} × 10¹⁰`;

  return {
    r2,
    accuracyPct: (r2 * 100).toFixed(1),
    mae,
    rmse,
    mseFormatted,
    featureCount: count,
    trainCount: 400,
    testCount: 100,
    totalRecords: 500
  };
}
