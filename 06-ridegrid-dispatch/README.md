# RideGrid Dispatch: On-Demand Passenger Pickup & Driver Matching App

**Project Blueprint #86**  
**Strict Reference & Stack:** `github.com/CleverProgrammers/uber-clone`  
**Pipeline:** Pickup/Dropoff Autocomplete ➔ Route & Fare Estimation ➔ Vehicle Tier Selection ➔ Ride Confirmation

---

## 1. System Overview

RideGrid Dispatch is an on-demand ride-matching application modeled after Uber. It features geolocation and pickup/destination address autocomplete, Haversine route distance & travel duration estimation, dynamic tiered vehicle fare calculation (`RideX`, `RideXL`, `RideBlack`), and ride dispatch confirmation.

---

## 2. Architecture & Modules

- **`map_viewport/`**: Geolocation coordinate bounding and route distance/duration calculation.
- **`address_autocomplete/`**: Predictive address lookup matching street names and landmarks.
- **`fare_calculator/`**: Dynamic multiplier pricing across vehicle tiers (`RideX`, `RideXL`, `RideBlack`).
- **`ride_booking/`**: Ride dispatch confirmation, driver assignment, and trip summary generation.
- **`tests/`**: Automated test suite verifying autocomplete, Haversine distance, tier fares, and booking confirmation.

---

## 3. Verification & Testing

```bash
npm test
```
