# CommuteSync Rides: Real-Time Urban Ride-Hailing Platform

**Project Blueprint #87**  
**Strict Reference & Stack:** `github.com/alex996/uber-clone`  
**Pipeline:** Rider/Driver Mode Switch ➔ Live Map Marker Tracking ➔ Trip Request Dispatch ➔ Status Lifecycle

---

## 1. System Overview

CommuteSync Rides is a real-time dual-client ride-hailing platform. It provides dedicated interfaces for riders requesting trips and drivers accepting nearby requests, live GPS coordinate streaming for smooth marker tracking, strict trip state machine transitions (`REQUESTED` ➔ `ACCEPTED` ➔ `ARRIVING` ➔ `IN_PROGRESS` ➔ `COMPLETED`), and post-ride rating feedback.

---

## 2. Architecture & Modules

- **`rider_client/`**: Rider trip request submission, fare summary, and post-ride driver rating.
- **`driver_client/`**: Driver availability toggle and nearby trip request acceptance.
- **`live_tracking/`**: Real-time GPS coordinate stream updating vehicle marker positions.
- **`trip_lifecycle/`**: Enforced trip state machine (`REQUESTED` ➔ `ACCEPTED` ➔ `ARRIVING` ➔ `IN_PROGRESS` ➔ `COMPLETED`).
- **`tests/`**: Automated test suite verifying dual-client dispatch, GPS marker updates, state transitions, and ratings.

---

## 3. Verification & Testing

```bash
npm test
```
