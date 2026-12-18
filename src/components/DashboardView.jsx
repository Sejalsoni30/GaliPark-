import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import {
  Activity,
  AlertOctagon,
  CheckCircle2,
  ShieldCheck,
  TrendingDown,
  Users,
  Clock,
  Sliders,
  FileDown,
} from 'lucide-react';
import { VIOLATION_HOTSPOTS, HOURLY_KERB_MULTIPLIER } from '../data/lanesData';
import { getLaneStatus } from './MapView';

export default function DashboardView({ lanes, t, onToggleVerify }) {
  const heatMapRef = useRef(null);
  const heatInstanceRef = useRef(null);
  const heatLayerRef = useRef(null);

  const [selectedHour, setSelectedHour] = useState(18);
  const [simLanesOpened, setSimLanesOpened] = useState(10);

  const hourMult = HOURLY_KERB_MULTIPLIER[selectedHour] ?? 1.0;

  // Policy Simulator calculations (SAMPLE DATA / ESTIMATE)
  const avg2WPerLane = 26;
  const avg4WPerLane = 6;
  const simVehiclesMoved = Math.round(simLanesOpened * (avg2WPerLane * 0.7 + avg4WPerLane * 0.6));
  const simKerbClearedMeters = Math.round(simVehiclesMoved * 1.4);

  useEffect(() => {
    if (!heatMapRef.current || heatInstanceRef.current) return;

    const map = L.map(heatMapRef.current, {
      center: [21.148, 79.076],
      zoom: 13,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    heatLayerRef.current = L.layerGroup().addTo(map);
    heatInstanceRef.current = map;

    return () => {
      map.remove();
      heatInstanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    const group = heatLayerRef.current;
    if (!group) return;
    group.clearLayers();

    VIOLATION_HOTSPOTS.forEach((spot) => {
      const scaledCount = Math.round(spot.kerbCount * hourMult);
      L.circle([spot.lat, spot.lng], {
        color: '#dc2626',
        fillColor: '#ef4444',
        fillOpacity: Math.min(0.65, 0.25 * hourMult + 0.1),
        radius: spot.radius * Math.max(0.75, hourMult),
        weight: 2,
      })
        .bindPopup(
          `<div style="font-size:12px"><strong>${spot.name}</strong><br/>SAMPLE DATA (${selectedHour}:00): ~${scaledCount} kerb vehicles/hr • ${spot.challansWeek} challans/wk</div>`
        )
        .addTo(group);
    });

    lanes.forEach((lane) => {
      const mid = lane.coords[Math.floor(lane.coords.length / 2)];
      const st = getLaneStatus(lane);
      const col = st === 'open' ? '#16a34a' : st === 'limited' ? '#d97706' : '#dc2626';
      L.circleMarker(mid, {
        radius: 6,
        color: '#fff',
        fillColor: col,
        fillOpacity: 0.95,
        weight: 2,
      })
        .bindPopup(`<strong>${lane.name}</strong><br/>Free: ${lane.free2W} 2W, ${lane.free4W} 4W`)
        .addTo(group);
    });
  }, [lanes, selectedHour, hourMult]);

  const totalCap2W = lanes.reduce((s, l) => s + l.cap2W, 0);
  const totalFree2W = lanes.reduce((s, l) => s + l.free2W, 0);
  const utilPct = Math.round(((totalCap2W - totalFree2W) / Math.max(1, totalCap2W)) * 100);
  const verifiedCount = lanes.filter((l) => l.verified).length;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-slate-900 text-white rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-orange-400">
            {t.subBrands.dashboard}
          </span>
          <h2 className="text-lg font-bold mt-0.5">{t.labels.dashboardTitle}</h2>
          <p className="text-xs text-slate-300 mt-0.5">{t.labels.dashboardSubtitle}</p>
        </div>
        <div className="flex items-center gap-2 print:hidden">
          <span className="bg-orange-600/20 border border-orange-500/40 text-orange-300 text-xs font-bold px-3 py-1.5 rounded-full">
            SAMPLE DATA
          </span>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-100 text-slate-900 text-xs font-extrabold px-3 py-2 rounded-lg cursor-pointer"
          >
            <FileDown className="w-3.5 h-3.5 text-orange-600" />
            Weekly PDF Report
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Side-Lane Utilisation</span>
            <Activity className="w-4 h-4 text-orange-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">{utilPct}%</div>
          <div className="text-[11px] text-emerald-700 font-semibold mt-0.5">
            {totalFree2W} 2W spots currently free
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>GaliPark Verified Lanes</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">
            {verifiedCount}/{lanes.length}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            NMC legality confirmed
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Kerb Pressure Hotspots</span>
            <AlertOctagon className="w-4 h-4 text-red-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">
            {VIOLATION_HOTSPOTS.length}
          </div>
          <div className="text-[11px] text-red-600 font-semibold mt-0.5">
            Sitabuldi, Dharampeth, Sadar
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Active Marshals (Demo)</span>
            <Users className="w-4 h-4 text-sky-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">12</div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            Avg check-in freshness: 6 min
          </div>
        </div>
      </div>

      {/* Policy Simulator (SAMPLE DATA / ESTIMATE) */}
      <div className="bg-orange-50/70 border border-orange-200 rounded-2xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
            <Sliders className="w-4 h-4 text-orange-600" />
            NMC Policy Simulator: &ldquo;If N Side Lanes Open&rdquo;
          </div>
          <span className="bg-amber-100 text-amber-900 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
            SAMPLE DATA / ESTIMATE
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">
              Side lanes opened &amp; verified: <span className="text-orange-600">{simLanesOpened} lanes</span>
            </label>
            <input
              type="range"
              min="3"
              max="35"
              value={simLanesOpened}
              onChange={(e) => setSimLanesOpened(Number(e.target.value))}
              className="w-full accent-orange-600"
            />
          </div>
          <div className="bg-white rounded-xl p-3 border border-orange-200">
            <div className="text-slate-500">Est. vehicles moved off main road</div>
            <div className="text-xl font-black text-slate-900">~{simVehiclesMoved} vehicles</div>
          </div>
          <div className="bg-white rounded-xl p-3 border border-orange-200">
            <div className="text-slate-500">Est. main-road kerb cleared</div>
            <div className="text-xl font-black text-emerald-700">~{simKerbClearedMeters} metres</div>
          </div>
        </div>
      </div>

      {/* Hourly Heatmap & Hotspots */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900">
              Kerb-Parking Hotspot Heatmap by Hour (SAMPLE DATA)
            </h3>
            <div className="flex items-center gap-2 text-xs">
              <Clock className="w-3.5 h-3.5 text-orange-600" />
              <span className="font-bold text-slate-800">{selectedHour}:00</span>
              <input
                type="range"
                min="10"
                max="21"
                value={selectedHour}
                onChange={(e) => setSelectedHour(Number(e.target.value))}
                className="w-28 accent-orange-600"
              />
            </div>
          </div>
          <div ref={heatMapRef} className="w-full h-[320px]" />
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
            <TrendingDown className="w-4 h-4 text-red-600" />
            Enforcement &amp; Diversion Priority
          </h3>
          <div className="space-y-2.5">
            {VIOLATION_HOTSPOTS.map((spot) => (
              <div
                key={spot.id}
                className="p-3 rounded-lg bg-red-50/60 border border-red-100 text-xs space-y-1"
              >
                <div className="font-bold text-slate-900">{spot.name}</div>
                <div className="text-slate-600">
                  Kerb/hr ({selectedHour}:00): <strong>{Math.round(spot.kerbCount * hourMult)}</strong> •
                  Challans/wk: <strong>{spot.challansWeek}</strong>
                </div>
                <div className="text-[11px] text-orange-700 font-semibold">
                  Suggested Action: {spot.action}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* NMC Legality Sign-Off Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
        <div className="px-4 py-3 border-b border-slate-100">
          <h3 className="text-sm font-bold text-slate-900">
            NMC Legality Sign-Off &amp; GaliPark Verified Registry
          </h3>
        </div>
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
            <tr>
              <th className="px-4 py-2.5 font-semibold">Lane / OSM Way</th>
              <th className="px-4 py-2.5 font-semibold">Hub</th>
              <th className="px-4 py-2.5 font-semibold">Capacity (2W / 4W)</th>
              <th className="px-4 py-2.5 font-semibold">Freshness</th>
              <th className="px-4 py-2.5 font-semibold">GaliPark Verified</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {lanes.map((lane) => (
              <tr key={lane.id} className="hover:bg-slate-50/70">
                <td className="px-4 py-2.5 font-medium text-slate-900">
                  {lane.name}
                  <div className="text-[11px] text-slate-400">OSM #{lane.osmId}</div>
                </td>
                <td className="px-4 py-2.5 capitalize text-slate-700">{lane.hub}</td>
                <td className="px-4 py-2.5 text-slate-700">
                  {lane.free2W}/{lane.cap2W} • {lane.free4W}/{lane.cap4W}
                </td>
                <td className="px-4 py-2.5 text-slate-600">{lane.minutesAgo} min ago</td>
                <td className="px-4 py-2.5">
                  <button
                    onClick={() => onToggleVerify(lane.id)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer transition ${
                      lane.verified
                        ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {lane.verified ? 'Verified (Click to Revoke)' : 'Pending (Approve)'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
