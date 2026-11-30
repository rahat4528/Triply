const TIERS = {
  RideX: 1.0,
  RideXL: 1.5,
  RideBlack: 2.2
};

function calculateTierFares(distanceKm, durationMin) {
  const base = 3.0 + (distanceKm * 1.2) + (durationMin * 0.25);
  return Object.entries(TIERS).map(([tier, mult]) => ({
    tier,
    estimatedFare: Number((base * mult).toFixed(2))
  }));
}

module.exports = { TIERS, calculateTierFares };
