function renderManifest(parsedRoutes) {
  return parsedRoutes.map((r, i) => `[Route #${i + 1} | Vehicle ${r.vehicleId}]: Stops=${r.jobIds.join(' -> ')} (Dist=${r.totalDistance})`);
}

module.exports = { renderManifest };
