const test = require('node:test');
const assert = require('node:assert/strict');
const { requestTrip, rateTrip } = require('../rider_client/rider');
const { acceptTrip } = require('../driver_client/driver');
const { pushGpsUpdate, getVehiclePosition } = require('../live_tracking/tracking');
const { advanceTripStatus } = require('../trip_lifecycle/lifecycle');

test('CommuteSync Rides Test Suite', () => {
  const trip = requestTrip('rider_1', { pickup: 'Banani', dropoff: 'Dhanmondi', fare: 14.5 });
  assert.equal(trip.status, 'REQUESTED');

  acceptTrip('driver_1', trip.id);
  assert.equal(trip.status, 'ACCEPTED');

  pushGpsUpdate('driver_1', 23.79, 90.40);
  assert.equal(getVehiclePosition('driver_1').lat, 23.79);

  advanceTripStatus(trip.id, 'ARRIVING');
  advanceTripStatus(trip.id, 'IN_PROGRESS');
  advanceTripStatus(trip.id, 'COMPLETED');

  const rated = rateTrip(trip.id, 5);
  assert.equal(rated.rating, 5);
});
