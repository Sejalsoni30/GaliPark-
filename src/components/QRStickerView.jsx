import React, { useState } from 'react';
import { Printer, QrCode, ShieldCheck } from 'lucide-react';

export default function QRStickerView({ lanes }) {
  const [selectedId, setSelectedId] = useState(lanes[0]?.id || '');
  const lane = lanes.find((l) => l.id === selectedId) || lanes[0];

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div className="flex items-center gap-2">
          <QrCode className="w-5 h-5 text-orange-600" />
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold"
          >
            {lanes.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name} ({l.hub})
              </option>
            ))}
          </select>
        </div>
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3.5 py-2 rounded-lg cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          Print Pole Sticker
        </button>
      </div>

      {/* Printable A5/Pole Sticker */}
      {lane && (
        <div className="bg-white border-4 border-orange-600 rounded-3xl p-6 shadow-md text-center space-y-4 max-w-md mx-auto">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-orange-600 text-white font-black flex items-center justify-center text-sm">
                G
              </div>
              <div className="text-left">
                <div className="text-base font-extrabold text-slate-900 leading-none">
                  GaliPark
                </div>
                <div className="text-[10px] font-semibold text-orange-600">
                  SCAN GALIPARK
                </div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full text-[11px] font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              GaliPark Verified
            </span>
          </div>

          <div className="space-y-1">
            <div className="text-lg font-extrabold text-slate-900">
              Main road nahi, gali mein park karo!
            </div>
            <div className="text-xs font-semibold text-slate-600">
              मेन रोड नहीं, गली में पार्क करो • मेन रोड नाही, गल्लीत पार्क करा
            </div>
          </div>

          {/* Crisp SVG QR Code Placeholder for Lane Entrance */}
          <div className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl p-4 inline-flex flex-col items-center">
            <svg
              viewBox="0 0 120 120"
              className="w-36 h-36 text-slate-900"
              aria-label="GaliPark Lane QR Code"
            >
              <rect width="120" height="120" fill="#ffffff" />
              {/* Finder patterns */}
              <rect x="8" y="8" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="6" />
              <rect x="16" y="16" width="12" height="12" fill="currentColor" />
              <rect x="84" y="8" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="6" />
              <rect x="92" y="16" width="12" height="12" fill="currentColor" />
              <rect x="8" y="84" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="6" />
              <rect x="16" y="92" width="12" height="12" fill="currentColor" />
              {/* Data modules */}
              <rect x="44" y="12" width="8" height="8" fill="currentColor" />
              <rect x="56" y="12" width="16" height="8" fill="currentColor" />
              <rect x="44" y="24" width="12" height="8" fill="currentColor" />
              <rect x="64" y="24" width="12" height="8" fill="currentColor" />
              <rect x="12" y="44" width="16" height="8" fill="currentColor" />
              <rect x="36" y="44" width="12" height="8" fill="currentColor" />
              <rect x="56" y="44" width="20" height="8" fill="currentColor" />
              <rect x="84" y="44" width="12" height="8" fill="currentColor" />
              <rect x="100" y="44" width="12" height="8" fill="currentColor" />
              <rect x="12" y="56" width="8" height="12" fill="currentColor" />
              <rect x="28" y="56" width="16" height="8" fill="currentColor" />
              <rect x="52" y="56" width="16" height="16" fill="#ea580c" />
              <rect x="76" y="56" width="12" height="8" fill="currentColor" />
              <rect x="96" y="56" width="16" height="12" fill="currentColor" />
              <rect x="44" y="76" width="24" height="8" fill="currentColor" />
              <rect x="76" y="76" width="16" height="8" fill="currentColor" />
              <rect x="44" y="92" width="12" height="16" fill="currentColor" />
              <rect x="64" y="92" width="20" height="8" fill="currentColor" />
              <rect x="92" y="92" width="20" height="16" fill="currentColor" />
            </svg>
            <span className="text-[11px] font-bold text-slate-700 mt-2">
              Scan to check free spots &amp; confirm &ldquo;I parked / I left&rdquo;
            </span>
          </div>

          <div className="bg-slate-900 text-white rounded-xl p-3 text-xs space-y-1">
            <div className="font-bold text-orange-400">
              {lane.name} • OSM #{lane.osmId}
            </div>
            <div>
              Legal Capacity: {lane.cap2W} Two-Wheelers • {lane.cap4W} Cars
            </div>
            <div className="text-[11px] text-slate-300">
              No App Needed • WhatsApp &ldquo;Hi GaliPark&rdquo; • SMS: PARK {lane.hub.toUpperCase()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
