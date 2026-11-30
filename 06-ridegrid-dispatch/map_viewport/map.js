function haversineDistanceKm(coord1, coord2) {
  const R = 6371;
  const dLat = (coord2.lat - coord1.lat) * Math.PI / 180;
  const dLon = (coord2.lng - coord1.lng) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(coord1.lat * Math.PI / 180) * Math.cos(coord2.lat * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
  return Number((2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(2));
}

function estimateDurationMin(distanceKm, avgSpeedKmh = 35) {
  return Math.max(1, Math.round((distanceKm / avgSpeedKmh) * 60));
}

module.exports = { haversineDistanceKm, estimateDurationMin };
