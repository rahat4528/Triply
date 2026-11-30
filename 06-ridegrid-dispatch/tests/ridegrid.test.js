const test = require('node:test');
const assert = require('node:assert/strict');
const { searchAddress } = require('../address_autocomplete/autocomplete');
const { haversineDistanceKm, estimateDurationMin } = require('../map_viewport/map');
const { calculateTierFares } = require('../fare_calculator/fares');
const { confirmRide } = require('../ride_booking/booking');

test('RideGrid Dispatch Test Suite', () => {
  const origin = searchAddress('Central')[0];
  const dest = searchAddress('Airport')[0];
  assert.ok(origin && dest);

  const dist = haversineDistanceKm(origin, dest);
  assert.ok(dist > 10);
  const mins = estimateDurationMin(dist);

  const fares = calculateTierFares(dist, mins);
  assert.equal(fares.length, 3);
  assert.ok(fares[2].estimatedFare > fares[0].estimatedFare);

  const ride = confirmRide('pax_1', { origin, destination: dest, tier: 'RideX', fare: fares[0].estimatedFare });
  assert.equal(ride.status, 'CONFIRMED');
});
