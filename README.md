# Vehicle Tracking System — TrackFlow Fleet Intelligence

A fleet management dashboard built with **React, Vite and Leaflet** that simulates live vehicle tracking on a Hyderabad map.

**Live demo:** https://kokkulaspandana.github.io/Vehicle-Tracking-System/

## Features
- **Dashboard** — fleet stats (total/active vehicles, drivers, alerts) and a live map
- **Live Tracking** — vehicle cards with driver, speed, location and fuel; "Track Vehicle" focuses the map on that vehicle
- **Vehicles** — fleet list with type, driver, location and fuel level bars
- **Drivers** — driver profiles with rating and trip count
- **Trips** — trip table with route, distance and status
- **Alerts** — overspeed, low-fuel and offline alerts
- **Analytics** — average speed/fuel and fuel-by-vehicle chart
- **Settings** — fleet preferences form

Vehicles move smoothly along their own routes on the map (simulated GPS data in `src/data.js` — replace with a real API/GPS feed for production use).

## Tech Stack
React 19, Vite, React Leaflet, Leaflet, Lucide React, OpenStreetMap

## Run Locally
```bash
npm install
npm run dev
```
Open http://localhost:5173

## Author
**Spandana Kokkula** — MCA Graduate, Hyderabad
- GitHub: https://github.com/Kokkulaspandana
- Portfolio: https://kokkulaspandana.github.io/Portfolio/
