import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, Store, Bike, Car } from 'lucide-react';

export default function MarshalView({ lanes, t, onMarshalUpdate }) {
  const [laneId, setLaneId] = useState(lanes[0]?.id || '');
  const selected = lanes.find((l) => l.id === laneId) || lanes[0];

  const [free2W, setFree2W] = useState(selected?.free2W ?? 8);
  const [free4W, setFree4W] = useState(selected?.free4W ?? 2);
  const [condition, setCondition] = useState(selected?.condition ?? 'clear');
  const [savedMsg, setSavedMsg] = useState(false);

  const handleLaneChange = (id) => {
    setLaneId(id);
    const l = lanes.find((x) => x.id === id);
    if (l) {
      setFree2W(l.free2W);
      setFree4W(l.free4W);
      setCondition(l.condition);
    }
    setSavedMsg(false);
  };

  const adjust2W = (delta) => {
    const max = selected?.cap2W || 40;
    setFree2W((prev) => Math.max(0, Math.min(max, Number(prev) + delta)));
    setSavedMsg(false);
  };

  const applyPreset = (preset) => {
    const max2 = selected?.cap2W || 30;
    const max4 = selected?.cap4W || 6;
    if (preset === 'open') {
      setFree2W(Math.round(max2 * 0.6));
      setFree4W(Math.round(max4 * 0.5));
    } else if (preset === 'few') {
      setFree2W(Math.max(2, Math.round(max2 * 0.15)));
      setFree4W(0);
    } else {
      setFree2W(0);
      setFree4W(0);
    }
    setSavedMsg(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onMarshalUpdate(laneId, {
      free2W: Number(free2W),
      free4W: Number(free4W),
      condition,
    });
    setSavedMsg(true);
  };

  return (
    <div className="max-w-xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-5">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center shrink-0">
          <Store className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900">{t.labels.marshalTitle}</h2>
          <p className="text-xs text-slate-500 mt-0.5">{t.labels.marshalSubtitle}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            {t.labels.selectLane}
          </label>
          <select
            value={laneId}
            onChange={(e) => handleLaneChange(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-3 text-sm font-bold bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            {lanes.map((l) => (
              <option key={l.id} value={l.id}>
                [{t.hubs[l.hub]}] {l.name}
              </option>
            ))}
          </select>
        </div>

        {/* Large 1-Tap Presets */}
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => applyPreset('open')}
            className="py-3 px-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border-2 border-emerald-300 text-emerald-900 text-xs font-extrabold cursor-pointer"
          >
            🟢 Plenty Open
          </button>
          <button
            type="button"
            onClick={() => applyPreset('few')}
            className="py-3 px-2 rounded-xl bg-amber-50 hover:bg-amber-100 border-2 border-amber-300 text-amber-900 text-xs font-extrabold cursor-pointer"
          >
            🟡 Few Left
          </button>
          <button
            type="button"
            onClick={() => applyPreset('full')}
            className="py-3 px-2 rounded-xl bg-red-50 hover:bg-red-100 border-2 border-red-300 text-red-900 text-xs font-extrabold cursor-pointer"
          >
            🔴 Full
          </button>
        </div>

        {/* 2-Wheeler First Large Tap Controls */}
        <div className="bg-orange-50/50 p-4 rounded-xl border-2 border-orange-200 space-y-2.5">
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-1.5 text-xs font-extrabold text-slate-800">
              <Bike className="w-4 h-4 text-orange-600" />
              {t.labels.spotsFree2W} (Max {selected?.cap2W})
            </label>
            <span className="text-2xl font-black text-slate-900">{free2W}</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[-5, -1, 1, 5].map((delta) => (
              <button
                type="button"
                key={delta}
                onClick={() => adjust2W(delta)}
                className="py-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-sm font-black text-slate-900 shadow-xs cursor-pointer"
              >
                {delta > 0 ? `+${delta}` : delta}
              </button>
            ))}
          </div>
        </div>

        {/* 4-Wheeler Compact Input */}
        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center justify-between">
          <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
            <Car className="w-4 h-4 text-slate-600" />
            {t.labels.spotsFree4W} (Max {selected?.cap4W})
          </label>
          <input
            type="number"
            min="0"
            max={selected?.cap4W || 15}
            value={free4W}
            onChange={(e) => setFree4W(e.target.value)}
            className="w-20 text-lg font-extrabold text-slate-900 bg-white border border-slate-300 rounded-lg px-2 py-1.5 text-center"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            {t.labels.laneCondition}
          </label>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(t.conditions).map(([key, label]) => (
              <button
                type="button"
                key={key}
                onClick={() => setCondition(key)}
                className={`px-3 py-2.5 rounded-lg text-xs font-semibold border text-left transition cursor-pointer ${
                  condition === key
                    ? 'bg-orange-600 text-white border-orange-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-base font-extrabold py-3.5 px-4 rounded-xl shadow-sm transition cursor-pointer"
        >
          <ShieldCheck className="w-5 h-5" />
          {t.labels.submitUpdate}
        </button>

        {savedMsg && (
          <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold p-3 rounded-xl">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{t.labels.updateSuccess}</span>
          </div>
        )}
      </form>
    </div>
  );
}
