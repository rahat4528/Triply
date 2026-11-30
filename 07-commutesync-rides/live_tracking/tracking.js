const vehicleCoords = new Map();

function pushGpsUpdate(driverId, lat, lng) {
  const pos = { driverId, lat, lng, timestamp: Date.now() };
  vehicleCoords.set(driverId, pos);
  return pos;
}

function getVehiclePosition(driverId) {
  return vehicleCoords.get(driverId);
}

module.exports = { pushGpsUpdate, getVehiclePosition };
