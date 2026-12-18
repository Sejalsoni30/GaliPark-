<div align="center">

# 🅿️ GaliPark — Nagpur Civic-Tech Parking Pilot

### *"Main road nahi, gali mein park karo."*  
**Your parking friend in every lane.** · *Turn invisible lanes into visible parking.*

[![Stack](https://img.shields.io/badge/React_19-Tailwind_v4-EA580C?style=for-the-badge)](https://react.dev/)
[![Maps](https://img.shields.io/badge/OpenStreetMap-Leaflet-16A34A?style=for-the-badge)](https://www.openstreetmap.org/)
[![Languages](https://img.shields.io/badge/EN_|_हिं_|_मरा-Zero_Install-0F172A?style=for-the-badge)](#)
[![Deploy](https://img.shields.io/badge/Vercel-Ready-000000?style=for-the-badge)](https://vercel.com/new)

**Built by Team Kinetix:** **Sejal Soni** & **Meghansh Jhedu**  
*Prepared for the Nagpur Municipal Corporation (NMC) & Nagpur City Traffic Police*

</div>

---

![Nagpur Commercial Street and Side-Lane Parking](public/images/hero-nagpur-gali.jpg)

## 🚨 The Problem in Nagpur
On Nagpur's busiest commercial corridors—**Sitabuldi**, **Dharampeth**, and **Sadar**—kerbside parking narrows the carriageway during peak hours, creating bottlenecks and towing conflicts. Just **100–200 metres away**, adjacent side lanes (*galis*) often hold safe, legal, unused space—especially for **two-wheelers**—but drivers avoid them because they:
1. **Can't Find** unmarked side-lane entries from the main road.
2. **Can't Check** whether spots are free before turning into a narrow lane.
3. **Don't Trust** legality, freshness, or resident consent.

---

## 💡 How GaliPark Solves It (Zero Sensors in Phase 1)

```text
  [ Main Road Driver ] ──(1. Scan QR / "Hi GaliPark" / Web)──▶ [ Best Pick Lane (2 min walk) ]
                                                                       │
  [ GaliPark Marshal ] ──(2. 10-sec Shopkeeper Update)─────────────────┼──▶ [ Trust Score T(t) ]
                                                                       │
  [ NMC & Police     ] ──(3. Legality Sign-off & Hotspots)─────────────▼
                                                            [ GaliPark Verified Badge ]
```

### Three Sub-Brands
| Sub-Brand | Who Uses It | What It Does |
| :--- | :--- | :--- |
| 🏪 **GaliPark Marshal** | Local shopkeepers & lane volunteers | Confirms free 2W/4W spots in 10 seconds via 1-tap web, WhatsApp, or SMS; earns **Lane Partner** badge & shop-front sticker. |
| ✅ **GaliPark Verified** | Drivers & two-wheeler riders | Trust badge shown *only* when a lane has NMC + Traffic Police legality clearance and a fresh check-in (e.g., *"Confirmed 4 min ago"*). |
| 📊 **GaliPark Dashboard** | NMC & Nagpur Traffic Police | Hourly kerb-pressure hotspot heatmap, violation hotspots, policy simulator, weekly PDF report, and 1-click lane approval/revocation. |

---

## ✨ Key Features Built in This Repo
- **🗺️ Live OSM Map & Smart Best Pick:** Real OpenStreetMap geometries (`Sitabuldi`, `Dharampeth`, `Sadar`), main-road congestion overlays, and smart ranking by `GaliPark Verified` status, freshness, and walking distance.
- **🗣️ Talking Marshal Video & Interactive Demo:** Animated lip-sync **GaliPark Marshal** presenter (`EN / HI / MR` Web Speech voiceover) + 2:30 interactive demo player.
- **📱 No App, No Login, Low-Data Ready:**
  - **EN / हिं / मरा** language toggle on every screen
  - **Hindi / Marathi Voice Search** (Web Speech API with graceful fallback)
  - **Offline / Low-Data Mode** (`localStorage` cache + tile-free lane list)
  - **Festival / Market-Day Surge Mode** & **♿ Senior Citizen / PwD Reserved Spots**
  - **WhatsApp (`"Hi GaliPark"`) + SMS (`PARK SITABULDI`) + IVR** mockup & printable **`"Scan GaliPark"`** QR pole stickers.
- **📋 Complete Civic Blueprint:** Interactive **Trust Engine** simulator ($T(t) = B_{\text{source}} e^{-\lambda t} + C_{\text{corrob}} - P_{\text{conflict}}$), **Field Survey Sheet**, **KoboToolbox JSON Schema**, **90-Day NMC Plan**, and **DPDP Act 2023** safeguards.

---

## 📍 Real OpenStreetMap Geography Used
| Hub | Lane / Road | OSM Way ID |
| :--- | :--- | :--- |
| **Sitabuldi** | Modi Number 1, Modi Number 2, Modi Number 3, *Lane A (unnamed, to be surveyed)* | `28462031`, `28462034`, `28462052`, `28462055` |
| **Dharampeth** | *Lane B, Lane C, Lane D (unnamed, to be surveyed)* | `27210646`, `27210641`, `28463137` |
| **Sadar** | Red Cross Road, Samullah Khan Road, *Lane E (unnamed, to be surveyed)* | `27210946`, `225644646`, `225372073` |

> **Data Note:** All OpenStreetMap geometries and Way IDs are real. Pilot availability counts, hourly kerb-pressure curves, and policy-simulator outputs start from baseline demo estimates and update live in your browser via Marshal/rider check-ins until the Phase 1 field survey is completed.

---

## 🚀 Run Locally or Deploy on Vercel

### Local Development
```bash
git clone https://github.com/Sejalsoni30/GaliPark-.git
cd GaliPark-
npm install
npm run dev
```
Open `http://localhost:5173/`.

### Deploy on Vercel (1-Click)
1. Go to [vercel.com/new](https://vercel.com/new) and import `Sejalsoni30/GaliPark-`.
2. Keep **Root Directory** as `./`, **Framework** as `Vite`, **Build Command** `npm run build`, **Output** `dist`.
3. Click **Deploy** (`vercel.json` is already configured).

---

<div align="center">

**Team Kinetix** — Sejal Soni & Meghansh Jhedu · *Nagpur, India*

</div>
