import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import {
  MapPin,
  Navigation,
  CheckCircle2,
  Clock,
  ShieldCheck,
  AlertTriangle,
  Bike,
  Car,
  ThumbsUp,
  LogOut,
  Mic,
  WifiOff,
  Sparkles,
  Accessibility,
  CalendarClock,
} from 'lucide-react';
import { HUB_CENTERS, MAIN_ROAD_CONGESTION } from '../data/lanesData';

const STATUS_COLORS = {
  open: '#16a34a',
  limited: '#d97706',
  full: '#dc2626',
  unverified: '#64748b',
};

function haversineMeters(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

export function getLaneStatus(lane) {
  if (!lane.verified) return 'unverified';
  const totalFree = lane.free2W + lane.free4W;
  const totalCap = lane.cap2W + lane.cap4W;
  if (totalFree <= 0 || lane.condition === 'blocked') return 'full';
  if (totalFree / totalCap <= 0.25) return 'limited';
  return 'open';
}

export default function MapView({
  lanes,
  selectedHub,
  setSelectedHub,
  t,
  onUserAction,
  parkedLaneId,
}) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const layerGroupRef = useRef(null);

  const [selectedLaneId, setSelectedLaneId] = useState(lanes[0]?.id || null);
  const [userPos, setUserPos] = useState(HUB_CENTERS.sitabuldi);
  const [locating, setLocating] = useState(false);
  const [bestPick, setBestPick] = useState(null);
  const [festivalMode, setFestivalMode] = useState(false);
  const [lowDataMode, setLowDataMode] = useState(false);
  const [voiceMsg, setVoiceMsg] = useState('');

  // Cache last known lane state in localStorage for offline / low-data mode
  useEffect(() => {
    try {
      localStorage.setItem('galipark_cached_lanes', JSON.stringify(lanes));
    } catch {
      // ignore storage quota errors
    }
  }, [lanes]);

  const visibleLanes = lanes.filter(
    (l) => selectedHub === 'all' || l.hub === selectedHub
  );

  const selectedLane =
    lanes.find((l) => l.id === selectedLaneId) || visibleLanes[0] || lanes[0];

  useEffect(() => {
    if (lowDataMode) {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
      return;
    }
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [HUB_CENTERS.sitabuldi.lat, HUB_CENTERS.sitabuldi.lng],
      zoom: 15,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    layerGroupRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [lowDataMode]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    if (selectedHub !== 'all' && HUB_CENTERS[selectedHub]) {
      map.flyTo([HUB_CENTERS[selectedHub].lat, HUB_CENTERS[selectedHub].lng], 16, {
        duration: 0.6,
      });
      setUserPos(HUB_CENTERS[selectedHub]);
    } else if (selectedHub === 'all') {
      map.flyTo([21.149, 79.074], 14, { duration: 0.6 });
    }
  }, [selectedHub]);

  useEffect(() => {
    const group = layerGroupRef.current;
    if (!group || lowDataMode) return;
    group.clearLayers();

    // Main-road kerb congestion overlays (SAMPLE DATA)
    MAIN_ROAD_CONGESTION.filter(
      (mr) => selectedHub === 'all' || mr.hub === selectedHub
    ).forEach((mr) => {
      L.polyline(mr.coords, {
        color: mr.level === 'high' ? '#dc2626' : '#f97316',
        weight: 7,
        opacity: 0.55,
        dashArray: '10, 8',
      })
        .bindTooltip(mr.name, { sticky: true })
        .addTo(group);
    });

    // User reference marker
    L.circleMarker([userPos.lat, userPos.lng], {
      radius: 7,
      color: '#ea580c',
      fillColor: '#f97316',
      fillOpacity: 0.95,
      weight: 2,
    })
      .bindTooltip('You / Search Point', { direction: 'top' })
      .addTo(group);

    visibleLanes.forEach((lane) => {
      const status = getLaneStatus(lane);
      const color = STATUS_COLORS[status];
      const isSelected = selectedLane?.id === lane.id;

      const poly = L.polyline(lane.coords, {
        color,
        weight: isSelected ? 8 : 5,
        opacity: isSelected ? 1 : 0.85,
        dashArray: lane.verified ? null : '6, 6',
      }).addTo(group);

      const mid = lane.coords[Math.floor(lane.coords.length / 2)];
      const marker = L.circleMarker(mid, {
        radius: isSelected ? 10 : 7,
        color: '#ffffff',
        fillColor: color,
        fillOpacity: 1,
        weight: 2,
      }).addTo(group);

      const handleClick = () => setSelectedLaneId(lane.id);
      poly.on('click', handleClick);
      marker.on('click', handleClick);
    });
  }, [visibleLanes, selectedLane, userPos, lowDataMode, selectedHub]);

  // Smart ranking: Verified + Freshness + Availability + Walking distance
  const handleFindNearMe = () => {
    setLocating(true);
    const rankAndPick = (lat, lng) => {
      setUserPos({ lat, lng });
      const scored = visibleLanes
        .map((l) => {
          const mid = l.coords[Math.floor(l.coords.length / 2)];
          const dist = haversineMeters(lat, lng, mid[0], mid[1]);
          const freeEff = festivalMode ? Math.floor(l.free2W * 0.6) : l.free2W;
          const score =
            (l.verified ? 50 : 0) +
            (freeEff > 0 ? 30 : -100) +
            l.trustScore * 0.3 -
            dist * 0.05;
          return { lane: l, dist, score };
        })
        .sort((a, b) => b.score - a.score);

      const top = scored[0];
      if (top) {
        setSelectedLaneId(top.lane.id);
        setBestPick({ name: top.lane.name, dist: top.dist, free2W: top.lane.free2W });
        const mid = top.lane.coords[Math.floor(top.lane.coords.length / 2)];
        mapInstanceRef.current?.flyTo(mid, 17, { duration: 0.6 });
      }
      setLocating(false);
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          const dNagpur = haversineMeters(latitude, longitude, 21.1458, 79.0882);
          if (dNagpur > 15000) {
            const hub = HUB_CENTERS[selectedHub === 'all' ? 'sitabuldi' : selectedHub];
            rankAndPick(hub.lat, hub.lng);
          } else {
            rankAndPick(latitude, longitude);
          }
        },
        () => {
          const hub = HUB_CENTERS[selectedHub === 'all' ? 'sitabuldi' : selectedHub];
          rankAndPick(hub.lat, hub.lng);
        },
        { timeout: 3000 }
      );
    } else {
      const hub = HUB_CENTERS[selectedHub === 'all' ? 'sitabuldi' : selectedHub];
      rankAndPick(hub.lat, hub.lng);
    }
  };

  // Voice search in Hindi / Marathi / English with graceful fallback
  const handleVoiceSearch = () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setVoiceMsg('Voice search unavailable on this browser — tap a hub button instead.');
      return;
    }
    const rec = new SpeechRec();
    rec.lang = 'hi-IN';
    rec.interimResults = false;
    setVoiceMsg('Listening... say "Sitabuldi", "Dharampeth", or "Sadar"');
    rec.onresult = (event) => {
      const text = event.results[0][0].transcript.toLowerCase();
      setVoiceMsg(`Heard: "${text}"`);
      if (text.includes('sitabuldi') || text.includes('सीताबर्डी')) setSelectedHub('sitabuldi');
      else if (text.includes('dharampeth') || text.includes('धरमपेठ')) setSelectedHub('dharampeth');
      else if (text.includes('sadar') || text.includes('सदर')) setSelectedHub('sadar');
    };
    rec.onerror = () => {
      setVoiceMsg('Could not capture voice — tap a hub button above.');
    };
    rec.start();
  };

  const selectedMid = selectedLane
    ? selectedLane.coords[Math.floor(selectedLane.coords.length / 2)]
    : [21.145, 79.083];
  const walkMeters = haversineMeters(userPos.lat, userPos.lng, selectedMid[0], selectedMid[1]);
  const walkMins = Math.max(1, Math.round(walkMeters / 75));
  const selectedStatus = selectedLane ? getLaneStatus(selectedLane) : 'open';
  const effective2W = selectedLane
    ? festivalMode
      ? Math.max(0, Math.floor(selectedLane.free2W * 0.6))
      : selectedLane.free2W
    : 0;

  return (
    <div className="space-y-3">
      {/* Top Controls */}
      <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {['all', 'sitabuldi', 'dharampeth', 'sadar'].map((hub) => (
              <button
                key={hub}
                onClick={() => setSelectedHub(hub)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  selectedHub === hub
                    ? 'bg-orange-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {t.hubs[hub]}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={handleVoiceSearch}
              className="inline-flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-3 py-2 rounded-lg cursor-pointer"
              title="Voice Search (HI/MR/EN)"
            >
              <Mic className="w-3.5 h-3.5 text-orange-600" />
              Voice
            </button>

            <button
              onClick={handleFindNearMe}
              disabled={locating}
              className="inline-flex items-center gap-1.5 bg-orange-600 hover:bg-orange-700 text-white text-xs font-extrabold px-3.5 py-2 rounded-lg shadow-sm transition cursor-pointer"
            >
              <Navigation className="w-3.5 h-3.5" />
              {locating ? '...' : t.actions.findNearMe}
            </button>
          </div>
        </div>

        {/* Mode Toggles: Festival/Market Day + Offline/Low-Data */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-1.5 font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={festivalMode}
                onChange={(e) => setFestivalMode(e.target.checked)}
                className="accent-orange-600"
              />
              <Sparkles className="w-3.5 h-3.5 text-orange-600" />
              Festival / Market-Day Surge Mode
            </label>

            <label className="inline-flex items-center gap-1.5 font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={lowDataMode}
                onChange={(e) => setLowDataMode(e.target.checked)}
                className="accent-slate-800"
              />
              <WifiOff className="w-3.5 h-3.5 text-slate-600" />
              Offline / Low-Data Mode (Cached)
            </label>
          </div>

          {voiceMsg && <span className="text-[11px] font-semibold text-orange-700">{voiceMsg}</span>}
        </div>
      </div>

      {/* Smart Best Pick Banner */}
      {bestPick && (
        <div className="bg-emerald-600 text-white rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs shadow-sm">
          <div className="font-bold">
            ⭐ Best Pick: <span className="underline">{bestPick.name}</span> — {bestPick.free2W} 2W
            spots free • {bestPick.dist} m walk • GaliPark Verified
          </div>
          <button onClick={() => setBestPick(null)} className="text-emerald-100 hover:text-white font-bold cursor-pointer">
            Dismiss
          </button>
        </div>
      )}

      {/* Map + Selected Lane Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <div className="lg:col-span-2 relative rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-white">
          {lowDataMode ? (
            <div className="p-6 text-center space-y-2 bg-slate-50 min-h-[260px] flex flex-col items-center justify-center">
              <WifiOff className="w-8 h-8 text-slate-500" />
              <div className="text-sm font-bold text-slate-900">
                Low-Data / Offline Mode Active
              </div>
              <p className="text-xs text-slate-600 max-w-md">
                Map tiles paused to save mobile data. Showing last cached lane availability below.
              </p>
            </div>
          ) : (
            <div ref={mapContainerRef} className="w-full h-[360px] sm:h-[440px]" />
          )}

          {/* Legend */}
          <div className="flex flex-wrap items-center gap-3 px-3 py-2 bg-slate-50 border-t border-slate-200 text-xs text-slate-700">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-green-600" /> {t.status.open}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-amber-600" /> {t.status.limited}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-600" /> {t.status.full}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-slate-500" /> {t.status.unverified}
            </span>
            <span className="inline-flex items-center gap-1.5 text-red-700 font-semibold">
              --- Main-Rd Congestion (SAMPLE)
            </span>
          </div>
        </div>

        {/* Selected Lane Card */}
        {selectedLane && (
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex flex-col justify-between space-y-3">
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600">
                    {t.hubs[selectedLane.hub]} • OSM #{selectedLane.osmId}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 leading-snug mt-0.5">
                    {selectedLane.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Near: {selectedLane.landmark}
                  </p>
                </div>

                {selectedLane.verified ? (
                  <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-1 rounded-full text-[11px] font-bold shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {t.labels.verifiedBadge}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-600 border border-slate-300 px-2 py-1 rounded-full text-[11px] font-semibold shrink-0">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    {t.labels.pendingBadge}
                  </span>
                )}
              </div>

              {/* Freshness + Walk Distance */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-slate-50 rounded-lg p-2.5 border border-slate-100">
                  <div className="flex items-center gap-1 text-slate-500 mb-0.5">
                    <Clock className="w-3.5 h-3.5 text-orange-600" />
                    <span>{t.labels.confirmedAgo}</span>
                  </div>
                  <div className="font-bold text-slate-900">
                    {selectedLane.minutesAgo} {t.labels.minAgo}
                  </div>
                  <div className="text-[11px] text-slate-500 truncate">
                    {selectedLane.source}
                  </div>
                </div>

                <div className="bg-slate-50 rounded-lg p-2.5 border border-slate-100">
                  <div className="flex items-center gap-1 text-slate-500 mb-0.5">
                    <MapPin className="w-3.5 h-3.5 text-orange-600" />
                    <span>{t.labels.walkTime}</span>
                  </div>
                  <div className="font-bold text-slate-900">
                    {walkMeters} m ({walkMins} min)
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {t.labels.confidence}: {selectedLane.trustScore}%
                  </div>
                </div>
              </div>

              {/* Capacity Counts (2W-first) */}
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg border-2 border-orange-200 bg-orange-50/40 p-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Bike className="w-4 h-4 text-orange-600" />
                    <span className="text-xs font-bold text-slate-800">
                      {t.labels.twoWheelers}
                    </span>
                  </div>
                  <span className="text-sm font-black text-slate-900">
                    {effective2W}/{selectedLane.cap2W}
                  </span>
                </div>

                <div className="rounded-lg border border-slate-200 p-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Car className="w-4 h-4 text-slate-600" />
                    <span className="text-xs font-medium text-slate-700">
                      {t.labels.fourWheelers}
                    </span>
                  </div>
                  <span className="text-sm font-extrabold text-slate-900">
                    {selectedLane.free4W}/{selectedLane.cap4W}
                  </span>
                </div>
              </div>

              {/* Senior/PwD + Prediction */}
              <div className="space-y-1.5 text-[11px]">
                {selectedLane.reservedSpots > 0 && (
                  <div className="flex items-center gap-1.5 bg-sky-50 border border-sky-200 text-sky-900 font-semibold px-2.5 py-1.5 rounded-lg">
                    <Accessibility className="w-3.5 h-3.5 text-sky-700 shrink-0" />
                    <span>
                      {selectedLane.reservedSpots} reserved spots for Senior Citizens &amp; PwD
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 text-slate-700 px-2.5 py-1.5 rounded-lg">
                  <CalendarClock className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                  <span>{selectedLane.prediction}</span>
                </div>
              </div>

              <div className="text-xs bg-orange-50/70 border border-orange-100 rounded-lg p-2 text-slate-700">
                <span className="font-semibold">{t.labels.legality}:</span>{' '}
                {selectedLane.legalityNote}
              </div>
            </div>

            {/* 1-Tap Crowd Actions */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => onUserAction(selectedLane.id, 'parked')}
                  disabled={selectedStatus === 'full'}
                  className="inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white text-xs font-bold py-2.5 px-3 rounded-lg transition cursor-pointer"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  {t.actions.iParked}
                </button>
                <button
                  onClick={() => onUserAction(selectedLane.id, 'left')}
                  className="inline-flex items-center justify-center gap-1.5 bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold py-2.5 px-3 rounded-lg transition cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  {t.actions.iLeft}
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`https://www.openstreetmap.org/directions?from=${userPos.lat}%2C${userPos.lng}&to=${selectedMid[0]}%2C${selectedMid[1]}#map=17/${selectedMid[0]}/${selectedMid[1]}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold py-2 px-3 rounded-lg transition"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  {t.actions.navigate}
                </a>
                <button
                  onClick={() => onUserAction(selectedLane.id, 'full')}
                  className="inline-flex items-center justify-center gap-1.5 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-semibold py-2 px-3 rounded-lg transition cursor-pointer"
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  {t.actions.reportIssue}
                </button>
              </div>
              {parkedLaneId === selectedLane.id && (
                <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-semibold bg-emerald-50 p-2 rounded-lg">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Marked parked here! Tap &ldquo;{t.actions.iLeft}&rdquo; when leaving.</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Quick Lane List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {visibleLanes.map((lane) => {
          const st = getLaneStatus(lane);
          const isSel = selectedLane?.id === lane.id;
          return (
            <button
              key={lane.id}
              onClick={() => {
                setSelectedLaneId(lane.id);
                const mid = lane.coords[Math.floor(lane.coords.length / 2)];
                mapInstanceRef.current?.flyTo(mid, 17, { duration: 0.5 });
              }}
              className={`text-left p-3 rounded-xl border transition cursor-pointer ${
                isSel
                  ? 'border-orange-500 bg-orange-50/40 ring-1 ring-orange-500'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-900 truncate">
                  {lane.name}
                </span>
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: STATUS_COLORS[st] }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-500 mt-1">
                <span>
                  2W: <strong className="text-slate-800">{lane.free2W}</strong> • 4W:{' '}
                  <strong className="text-slate-800">{lane.free4W}</strong>
                </span>
                <span>{lane.minutesAgo}m ago</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
