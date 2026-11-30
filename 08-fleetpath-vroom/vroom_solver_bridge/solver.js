function solveCVRPTW({ vehicles, jobs }) {
  const routes = vehicles.map(v => ({
    vehicleId: v.id,
    capacityRemaining: v.capacity,
    steps: [{ type: 'start', location: v.start }],
    totalDistance: 0
  }));

  const unassigned = [];
  for (const job of jobs) {
    // Assign to first vehicle with sufficient capacity
    const vRoute = routes.find(r => r.capacityRemaining >= job.amount);
    if (!vRoute) {
      unassigned.push(job.id);
      continue;
    }
    const prevLoc = vRoute.steps[vRoute.steps.length - 1].location;
    const dist = Math.hypot(job.location[0] - prevLoc[0], job.location[1] - prevLoc[1]);
    vRoute.totalDistance = Number((vRoute.totalDistance + dist).toFixed(2));
    vRoute.capacityRemaining -= job.amount;
    vRoute.steps.push({ type: 'job', jobId: job.id, location: job.location });
  }

  return { routes, unassigned };
}

module.exports = { solveCVRPTW };
