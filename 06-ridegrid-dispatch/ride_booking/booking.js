function confirmRide(passengerId, { origin, destination, tier, fare }) {
  return {
    rideId: `rg_${Date.now()}`,
    passengerId,
    origin,
    destination,
    tier,
    fare,
    driverAssigned: { id: 'drv_77', name: 'Karim', vehicle: 'Toyota Prius' },
    status: 'CONFIRMED'
  };
}

module.exports = { confirmRide };
