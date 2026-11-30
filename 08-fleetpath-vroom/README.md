# FleetPath VROOM: Vehicle Routing & Multi-Stop Delivery Optimizer

**Project Blueprint #98**  
**Strict Reference & Stack:** `VROOM Optimization Engine` (`github.com/VROOM-Project/vroom`)  
**Pipeline:** Vehicles & Jobs JSON ➔ Time-Window & Capacity Constraints ➔ VROOM Solver ➔ Ordered Dispatch Routes

---

## 1. System Overview

FleetPath VROOM is a Capacitated Vehicle Routing Problem with Time Windows (CVRPTW) optimizer inspired by the VROOM engine. It ingests fleet vehicle specifications (start/end coordinates, cargo capacity, shift time windows) and delivery jobs, solves optimal stop sequences respecting capacity and time-window constraints, and extracts ordered dispatch manifests.

---

## 2. Architecture & Modules

- **`problem_payloads/`**: VROOM-compliant JSON payload builder for vehicles, capacity limits, and delivery jobs.
- **`vroom_solver_bridge/`**: Nearest-neighbor & constraint-aware CVRPTW solver computing valid route assignments and tracking unassigned jobs.
- **`route_parser/`**: Solver output parser extracting stop sequences, estimated arrival times, and total route distance.
- **`dispatch_visualizer/`**: Color-coded driver manifest formatter.
- **`tests/`**: Automated test suite verifying capacity/time-window constraints, stop sequencing, and unassigned job handling.

---

## 3. Verification & Testing

```bash
npm test
```
