const trips = [];

function requestTrip(riderId, { pickup, dropoff, fare }) {
  const trip = {
    id: `trp_${Date.now()}`,
    riderId,
    driverId: null,
    pickup,
    dropoff,
    fare,
    status: 'REQUESTED',
    rating: null
  };
  trips.push(trip);
  return trip;
}

function rateTrip(tripId, stars) {
  const t = trips.find(x => x.id === tripId);
  if (!t || t.status !== 'COMPLETED') throw new Error('Only completed trips can be rated');
  t.rating = Math.max(1, Math.min(5, stars));
  return t;
}

module.exports = { trips, requestTrip, rateTrip };
