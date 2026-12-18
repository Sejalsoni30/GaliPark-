import React, { useState } from 'react';
import { ShieldCheck, Calculator, CheckCircle2 } from 'lucide-react';

export default function TrustCalculator() {
  const [source, setSource] = useState('marshal');
  const [minutes, setMinutes] = useState(4);
  const [isPeak, setIsPeak] = useState(true);
  const [corrob, setCorrob] = useState(1);
  const [conflict, setConflict] = useState(false);

  const baseMap = {
    marshal: 95,
    repeat_rider: 75,
    anon_crowd: 55,
    prior: 40,
  };

  const B = baseMap[source];
  const lambda = isPeak ? 0.045 : 0.02;
  const cBonus = Math.min(15, corrob * 5);
  const pPenalty = conflict ? 25 : 0;
  const rawScore = B * Math.exp(-lambda * minutes) + cBonus - pPenalty;
  const trustScore = Math.max(0, Math.min(100, Math.round(rawScore)));

  const statusLabel =
    trustScore >= 75
      ? { text: 'High Trust — Show Green/Amber', cls: 'bg-emerald-100 text-emerald-800 border-emerald-200' }
      : trustScore >= 50
      ? { text: 'Moderate — Show Freshness Warning', cls: 'bg-amber-100 text-amber-800 border-amber-200' }
      : { text: 'Stale / Low — Prompt Marshal Re-Check', cls: 'bg-red-100 text-red-800 border-red-200' };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-5">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Interactive Availability &amp; Trust Engine Simulator
            </h3>
            <p className="text-xs text-slate-500">
              Test how GaliPark&apos;s time-decay confidence formula T(t) responds in real time
            </p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${statusLabel.cls}`}>
          {trustScore}% — {statusLabel.text}
        </span>
      </div>

      <div className="bg-slate-900 text-slate-100 rounded-xl p-3.5 font-mono text-xs overflow-x-auto">
        T(t) = clamp( B_source × e^(-λ × t) + C_corrob - P_conflict ) ={' '}
        <span className="text-orange-400 font-bold">
          {B} × e^(-{lambda} × {minutes}) + {cBonus} - {pPenalty} = {trustScore}%
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
          <label className="block font-bold text-slate-700 mb-1.5">Report Source (B)</label>
          <select
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white font-medium"
          >
            <option value="marshal">GaliPark Marshal (B=95)</option>
            <option value="repeat_rider">Verified Rider (B=75)</option>
            <option value="anon_crowd">Anonymous Crowd (B=55)</option>
            <option value="prior">Peak-Hour Prior (B=40)</option>
          </select>
        </div>

        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
          <label className="block font-bold text-slate-700 mb-1.5">
            Minutes Elapsed (t): <span className="text-orange-600">{minutes} min</span>
          </label>
          <input
            type="range"
            min="0"
            max="45"
            value={minutes}
            onChange={(e) => setMinutes(Number(e.target.value))}
            className="w-full accent-orange-600"
          />
        </div>

        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
          <label className="block font-bold text-slate-700 mb-1.5">
            Corroborations (+5 each): <span className="text-orange-600">{corrob}</span>
          </label>
          <input
            type="range"
            min="0"
            max="3"
            value={corrob}
            onChange={(e) => setCorrob(Number(e.target.value))}
            className="w-full accent-orange-600"
          />
        </div>

        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2">
          <label className="flex items-center gap-2 font-semibold text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={isPeak}
              onChange={(e) => setIsPeak(e.target.checked)}
              className="accent-orange-600"
            />
            Peak Hour (λ = 0.045)
          </label>
          <label className="flex items-center gap-2 font-semibold text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={conflict}
              onChange={(e) => setConflict(e.target.checked)}
              className="accent-red-600"
            />
            Conflicting &ldquo;Full&rdquo; Report (-25)
          </label>
        </div>
      </div>

      {/* 4-Rule GaliPark Verified Gate */}
      <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-900">
          <ShieldCheck className="w-4 h-4 text-emerald-700" />
          4 Mandatory Rules for the &ldquo;GaliPark Verified&rdquo; Badge
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-emerald-900">
          {[
            '1. Written NMC confirmation of public road (or signed private/society MoU)',
            '2. Nagpur Traffic Police clearance (no fire-lane / junction / no-parking conflict)',
            '3. Physical white-line demarcation or Scan GaliPark QR pole sticker installed',
            '4. Active GaliPark Marshal assigned keeping Trust Score ≥ 60% in peak hours',
          ].map((rule) => (
            <div key={rule} className="flex items-start gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
              <span>{rule}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
