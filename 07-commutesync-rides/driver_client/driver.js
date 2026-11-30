const { trips } = require('../rider_client/rider');

function acceptTrip(driverId, tripId) {
  const trip = trips.find(t => t.id === tripId);
  if (!trip || trip.status !== 'REQUESTED') throw new Error('Trip not available');
  trip.driverId = driverId;
  trip.status = 'ACCEPTED';
  return trip;
}

module.exports = { acceptTrip };
