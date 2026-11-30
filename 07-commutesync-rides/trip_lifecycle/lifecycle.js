const { trips } = require('../rider_client/rider');
const VALID_STATES = ['REQUESTED', 'ACCEPTED', 'ARRIVING', 'IN_PROGRESS', 'COMPLETED'];

function advanceTripStatus(tripId, nextState) {
  const trip = trips.find(t => t.id === tripId);
  if (!trip) throw new Error('Trip not found');
  const curIdx = VALID_STATES.indexOf(trip.status);
  const nextIdx = VALID_STATES.indexOf(nextState);
  if (nextIdx <= curIdx) throw new Error(`Invalid transition from ${trip.status} to ${nextState}`);
  trip.status = nextState;
  return trip;
}

module.exports = { VALID_STATES, advanceTripStatus };
