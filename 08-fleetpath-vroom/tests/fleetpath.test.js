const test = require('node:test');
const assert = require('node:assert/strict');
const { buildVroomPayload } = require('../problem_payloads/payload');
const { solveCVRPTW } = require('../vroom_solver_bridge/solver');
const { parseRoutes } = require('../route_parser/parser');
const { renderManifest } = require('../dispatch_visualizer/visualizer');

test('FleetPath VROOM Optimization Test Suite', () => {
  const payload = buildVroomPayload(
    [{ id: 'veh_1', start: [0, 0], capacity: 10 }],
    [
      { id: 'job_1', location: [3, 4], amount: 6 },
      { id: 'job_2', location: [6, 8], amount: 4 },
      { id: 'job_3', location: [1, 1], amount: 5 } // Exceeds remaining capacity
    ]
  );

  const solution = solveCVRPTW(payload);
  assert.equal(solution.unassigned.length, 1);
  assert.equal(solution.unassigned[0], 'job_3');

  const parsed = parseRoutes(solution);
  assert.equal(parsed[0].stopCount, 2);
  assert.equal(parsed[0].totalDistance, 10);

  const manifest = renderManifest(parsed);
  assert.ok(manifest[0].includes('job_1 -> job_2'));
});
