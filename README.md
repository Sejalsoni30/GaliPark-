# GaliPark — Nagpur Civic-Tech Parking Pilot

> **"Main road nahi, gali mein park karo."** | *"Your parking friend in every lane."*  
> **One-line impact claim:** *Turn invisible lanes into visible parking.*

**Team Kinetix:** Sejal Soni & Meghansh Jhedu  
**Target Stakeholders:** Drivers & two-wheeler riders, main-street shopkeepers, side-lane residents, Nagpur Municipal Corporation (NMC), and Nagpur City Traffic Police.

---

## The Problem
On Nagpur's busiest commercial roads (**Sitabuldi**, **Dharampeth**, and **Sadar**), kerbside parking narrows the carriageway and slows mixed traffic during peak hours. Nearby side lanes (*galis*) often hold legal, safe, unused parking capacity—especially for two-wheelers—but drivers **cannot find it**, **cannot verify it is free**, and **do not trust it**.

## Our Solution & Sub-Brands
* **GaliPark Marshal:** Local shopkeepers and lane volunteers who confirm free 2W/4W spots in 10 seconds via 1-tap web, WhatsApp, or SMS—zero street sensors required in Phase 1.
* **GaliPark Verified:** Trust badge awarded only when a lane has written NMC + Traffic Police legality sign-off and a fresh check-in (e.g., *"Confirmed 4 min ago"*).
* **GaliPark Dashboard:** Real-time NMC and Traffic Police console featuring hourly kerb-pressure heatmaps, violation hotspots, a policy simulator, and a weekly printable report.

---

## Tech Stack
* **Frontend:** React 19, Vite, Tailwind CSS v4, Lucide Icons
* **Mapping:** Leaflet + OpenStreetMap (OSM) tiles & real OSM Way IDs/geometries (`api.openstreetmap.org`)
* **Accessibility & Low-End Phone Support:** English / Hindi / Marathi (`EN / हिं / मरा`) toggle, Web Speech API voice search with graceful fallback, `localStorage` offline/low-data cache mode, no install & no login.
* **Deployment:** Ready for Vercel (`vercel.json` included) or Netlify.

---

## Run Locally
```bash
npm install
npm run dev
```
Open `http://localhost:5173/` in your browser.

To build for production:
```bash
npm run build
```

---

## Important Note on SAMPLE DATA
All OpenStreetMap lane geometries and Way IDs for Sitabuldi, Dharampeth, and Sadar are real. All availability counts, predictions, hourly kerb-pressure figures, and policy-simulator outputs in the demo are synthetic and visibly labelled **`SAMPLE DATA`** until validated by the Phase 1 field survey.
