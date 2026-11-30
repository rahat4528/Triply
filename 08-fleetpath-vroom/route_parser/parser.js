function parseRoutes(solverOutput) {
  return solverOutput.routes.map(r => ({
    vehicleId: r.vehicleId,
    stopCount: r.steps.filter(s => s.type === 'job').length,
    totalDistance: r.totalDistance,
    jobIds: r.steps.filter(s => s.type === 'job').map(s => s.jobId)
  }));
}

module.exports = { parseRoutes };
