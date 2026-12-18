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
            className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-medium bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            {lanes.map((l) => (
              <option key={l.id} value={l.id}>
                [{t.hubs[l.hub]}] {l.name}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
            <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-2">
              <Bike className="w-4 h-4 text-orange-600" />
              {t.labels.spotsFree2W}
            </label>
            <input
              type="number"
              min="0"
              max={selected?.cap2W || 40}
              value={free2W}
              onChange={(e) => setFree2W(e.target.value)}
              className="w-full text-2xl font-extrabold text-slate-900 bg-white border border-slate-300 rounded-lg px-3 py-2 text-center"
            />
            <div className="text-[11px] text-slate-500 text-center mt-1">
              Max capacity: {selected?.cap2W}
            </div>
          </div>

          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
            <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-2">
              <Car className="w-4 h-4 text-orange-600" />
              {t.labels.spotsFree4W}
            </label>
            <input
              type="number"
              min="0"
              max={selected?.cap4W || 15}
              value={free4W}
              onChange={(e) => setFree4W(e.target.value)}
              className="w-full text-2xl font-extrabold text-slate-900 bg-white border border-slate-300 rounded-lg px-3 py-2 text-center"
            />
            <div className="text-[11px] text-slate-500 text-center mt-1">
              Max capacity: {selected?.cap4W}
            </div>
          </div>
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
                className={`px-3 py-2 rounded-lg text-xs font-semibold border text-left transition cursor-pointer ${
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
          className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl shadow-sm transition cursor-pointer"
        >
          <ShieldCheck className="w-4 h-4" />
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
