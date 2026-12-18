import React, { useState } from 'react';
import {
  FileText,
  ClipboardList,
  TrendingUp,
  ShieldAlert,
  Presentation,
  Printer,
  Copy,
  Check,
} from 'lucide-react';
import TrustCalculator from './TrustCalculator';

const KOBO_SCHEMA = `{
  "form_title": "GaliPark_Nagpur_Field_Survey_v1",
  "hubs": ["sitabuldi", "dharampeth", "sadar"],
  "fields": [
    { "name": "surveyor_id", "type": "text", "required": true },
    { "name": "day_type", "type": "select_one", "choices": ["weekday", "weekend"] },
    { "name": "weather", "type": "select_one", "choices": ["dry", "rain", "waterlogged"] },
    { "name": "lane_name", "type": "text", "hint": "Use 'Lane X (unnamed, to be surveyed)' if unknown" },
    { "name": "osm_way_id", "type": "text" },
    { "name": "gps_entry", "type": "geopoint", "required": true },
    { "name": "width_m", "type": "decimal" },
    { "name": "length_m", "type": "decimal" },
    { "name": "surface", "type": "select_one", "choices": ["asphalt", "concrete", "paver", "unpaved"] },
    { "name": "flow", "type": "select_one", "choices": ["one_way", "two_way"] },
    { "name": "ownership", "type": "select_one", "choices": ["public_nmc", "private", "society", "unclear"] },
    { "name": "lighting", "type": "select_one", "choices": ["good", "dim", "none"] },
    { "name": "cap_2w", "type": "integer" },
    { "name": "cap_4w", "type": "integer" },
    { "name": "walk_dist_m", "type": "integer" },
    { "name": "occupancy_30min_repeat", "type": "begin_repeat", "fields": ["slot_time", "count_2w", "count_4w", "kerb_control_count"] }
  ]
}`;

export default function BlueprintView() {
  const [section, setSection] = useState('overview');
  const [copied, setCopied] = useState(false);

  const handleCopySchema = () => {
    navigator.clipboard?.writeText(KOBO_SCHEMA);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sections = [
    { id: 'overview', label: 'Executive Summary & Pitch', icon: Presentation },
    { id: 'trust', label: 'Trust Engine', icon: FileText },
    { id: 'survey', label: 'Field Survey & KPIs', icon: ClipboardList },
    { id: 'rollout', label: 'Phased Rollout & Risks', icon: ShieldAlert },
  ];

  return (
    <div className="space-y-4">
      {/* Sub-navigation */}
      <div className="bg-white p-2 rounded-xl border border-slate-200 shadow-sm flex flex-wrap gap-1.5 print:hidden">
        {sections.map((s) => {
          const Icon = s.icon;
          return (
            <button
              key={s.id}
              onClick={() => setSection(s.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                section === s.id
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {s.label}
            </button>
          );
        })}
      </div>

      {/* 1. OVERVIEW & PITCH */}
      {section === 'overview' && (
        <div className="space-y-4">
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-6 space-y-3">
            <span className="inline-block bg-orange-600 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full">
              NMC &amp; NAGPUR TRAFFIC POLICE SUBMISSION
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold">
              GaliPark — &ldquo;Main road nahi, gali mein park karo.&rdquo;
            </h2>
            <p className="text-sm text-slate-200 max-w-3xl leading-relaxed">
              On Nagpur&apos;s commercial corridors—<strong>Sitabuldi Main Road</strong>,{' '}
              <strong>Dharampeth (Variety Sq – Law College Sq)</strong>, and{' '}
              <strong>Sadar</strong> [VERIFIED: NMC/Traffic Police reports]—main-road kerb parking
              narrows the carriageway and slows mixed traffic, while nearby side lanes (*galis*)
              hold unused capacity. GaliPark routes drivers into verified side lanes using zero
              street hardware in Phase 1.
            </p>
          </div>

          {/* 3 Failure Modes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              {
                title: '1. Can’t Find → Scan GaliPark',
                body: 'Weatherproof QR pole stickers at main-road junctions + 1-tap "Find parking near me" with walking distance in metres and minutes.',
              },
              {
                title: '2. Can’t Check → GaliPark Marshal',
                body: 'Shopkeepers & lane volunteers update free 2W/4W counts in 10 seconds via WhatsApp or 1-tap web, blended with driver "I parked / I left" pings.',
              },
              {
                title: '3. Don’t Trust → GaliPark Verified',
                body: 'Badge awarded only after NMC + Traffic Police legality sign-off and a fresh check-in (e.g. "Confirmed 4 min ago").',
              },
            ].map((c) => (
              <div key={c.title} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-1.5">
                <h3 className="text-sm font-bold text-orange-600">{c.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>

          {/* 5-Minute Pitch Outline */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900">
              5-Minute Pitch Deck Outline (7 Slides)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {[
                'Slide 1 (0:00): GaliPark — "Main road nahi, gali mein park karo."',
                'Slide 2 (0:30): Problem — Sitabuldi, Dharampeth & Sadar kerb bottlenecks.',
                'Slide 3 (1:15): Why Apps Fail & Zero-Install Solution (WhatsApp/QR/SMS/IVR).',
                'Slide 4 (2:00): Live Prototype Demo (OSM Map + Marshal + NMC Dashboard).',
                'Slide 5 (3:00): Time-Decay Trust Engine & 4-Rule GaliPark Verified Gate.',
                'Slide 6 (3:45): Phase 1–3 Rollout (₹1.5L–₹3L pilot) & 7 Success KPIs.',
                'Slide 7 (4:30): Ask to NMC & Traffic Police — 10-lane Sitabuldi pilot sign-off.',
              ].map((s) => (
                <div key={s} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 font-medium">
                  {s}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. TRUST ENGINE */}
      {section === 'trust' && <TrustCalculator />}

      {/* 3. FIELD SURVEY & KPIS */}
      {section === 'survey' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Field Survey Protocol &amp; Printable Data Collection Sheet
                </h3>
                <p className="text-xs text-slate-500">
                  Capture every 30 min across morning, afternoon &amp; evening peaks (weekday + weekend)
                </p>
              </div>
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 bg-slate-900 text-white text-xs font-bold px-3 py-2 rounded-lg cursor-pointer print:hidden"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Survey Sheet
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="font-bold text-slate-900">Lane Geometry &amp; Ownership</div>
                <ul className="list-disc pl-4 text-slate-600 space-y-1">
                  <li>Lane Name / OSM Way ID (or &ldquo;Lane X (unnamed, to be surveyed)&rdquo;)</li>
                  <li>Entry GPS point, Width (m), Length (m), Surface, 1-Way / 2-Way</li>
                  <li>Owner: Public NMC / Private / Housing Society / Unclear</li>
                  <li>Legality status, Signage, Lighting, Hawker footprint, Walk distance</li>
                  <li>Estimated Capacity: 2-Wheelers &amp; 4-Wheelers (keep 3.0 m fire clearance)</li>
                </ul>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">KoboToolbox / Google Form Schema</span>
                  <button
                    onClick={handleCopySchema}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-orange-600 hover:text-orange-700 cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied' : 'Copy JSON'}
                  </button>
                </div>
                <pre className="text-[10px] bg-slate-900 text-slate-100 p-2.5 rounded-lg overflow-x-auto max-h-40">
                  {KOBO_SCHEMA}
                </pre>
              </div>
            </div>
          </div>

          {/* 7 KPI Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
            <div className="px-5 py-3.5 border-b border-slate-100 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-orange-600" />
              <h3 className="text-sm font-bold text-slate-900">
                Success Metrics (KPIs) — Phase 1 Pilot Targets
              </h3>
            </div>
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">KPI</th>
                  <th className="px-4 py-2.5 font-semibold">Collection Method</th>
                  <th className="px-4 py-2.5 font-semibold">Pilot Target</th>
                  <th className="px-4 py-2.5 font-semibold">Freq</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="px-4 py-2.5 font-bold">Kerb vehicles on main road</td>
                  <td className="px-4 py-2.5">Manual 30-min before/after count</td>
                  <td className="px-4 py-2.5 font-semibold text-emerald-700">-20% to -30% [ESTIMATE]</td>
                  <td className="px-4 py-2.5">Weekly</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-bold">Avg parking search time</td>
                  <td className="px-4 py-2.5">Intercept survey + timestamp delta</td>
                  <td className="px-4 py-2.5 font-semibold text-emerald-700">-35% (&lt;3 min) [ASSUMPTION]</td>
                  <td className="px-4 py-2.5">Bi-weekly</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-bold">Side-lane utilisation rate</td>
                  <td className="px-4 py-2.5">Marshal logs + field spot-checks</td>
                  <td className="px-4 py-2.5 font-semibold text-emerald-700">+25 pp lift [ESTIMATE]</td>
                  <td className="px-4 py-2.5">Weekly</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-bold">Report accuracy</td>
                  <td className="px-4 py-2.5">Random audit within ±20% / ±3 spots</td>
                  <td className="px-4 py-2.5 font-semibold text-emerald-700">≥80% [ASSUMPTION]</td>
                  <td className="px-4 py-2.5">Weekly</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-bold">Repeat-user rate</td>
                  <td className="px-4 py-2.5">Hashed phone/session 30-day return</td>
                  <td className="px-4 py-2.5 font-semibold text-emerald-700">≥30% [ASSUMPTION]</td>
                  <td className="px-4 py-2.5">Monthly</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-bold">Main-road travel speed</td>
                  <td className="px-4 py-2.5">GPS probe runs (18:00–20:00)</td>
                  <td className="px-4 py-2.5 font-semibold text-emerald-700">+15% speed [ESTIMATE]</td>
                  <td className="px-4 py-2.5">Bi-weekly</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-bold">Violation / challan count</td>
                  <td className="px-4 py-2.5">Nagpur Traffic Police aggregated log</td>
                  <td className="px-4 py-2.5 font-semibold text-emerald-700">-20% on main rd [ESTIMATE]</td>
                  <td className="px-4 py-2.5">Monthly</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4. ROLLOUT & RISKS */}
      {section === 'rollout' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              {
                phase: 'Phase 1: Pilot (Wks 1–8)',
                cost: '₹1.5L – ₹3.0L [ESTIMATE]',
                scope: '1 hub (Sitabuldi, ~10 lanes), ₹0 street hardware, WhatsApp/QR/SMS/IVR, 10–15 Marshals.',
                exit: 'Exit: ≥70% accuracy, ≥20% kerb drop, NMC sign-off.',
              },
              {
                phase: 'Phase 2: Scale (Mos 3–6)',
                cost: '₹6L – ₹12L [ESTIMATE]',
                scope: 'All 3 hubs (Sitabuldi, Dharampeth, Sadar; ~35 lanes), merchant MoUs, festival & monsoon playbooks.',
                exit: 'Exit: +30% side-lane use, -25% kerb violations.',
              },
              {
                phase: 'Phase 3: Smart IoT (Mos 7–12)',
                cost: '₹15L – ₹25L [ESTIMATE]',
                scope: 'Low-cost edge cameras/sensors at top 10 turnover lanes + NMC ICCC & Traffic Police API.',
                exit: 'Exit: 90%+ uptime & self-sustaining ops.',
              },
            ].map((p) => (
              <div key={p.phase} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-2">
                <div className="text-xs font-extrabold text-orange-600">{p.phase}</div>
                <div className="text-sm font-bold text-slate-900">{p.cost}</div>
                <p className="text-xs text-slate-600">{p.scope}</p>
                <div className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 p-2 rounded-lg">
                  {p.exit}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-2.5 text-xs">
            <h3 className="text-sm font-bold text-slate-900">
              Key Risks, Legal Safeguards &amp; DPDP Act 2023 Compliance
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-slate-700">
              <li className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <strong>Fake / Stale Reports:</strong> Mitigated via time-decay formula, Marshal priority, and 30-min rate limits.
              </li>
              <li className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <strong>Private-Lane Legality:</strong> Strict rule—no <em>GaliPark Verified</em> badge without written NMC &amp; Traffic Police clearance.
              </li>
              <li className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <strong>Resident / Shopkeeper Pushback:</strong> Gate-clearance buffers + merchant association onboarding.
              </li>
              <li className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <strong>India DPDP Act 2023:</strong> SHA-256 hashed phone IDs, no continuous GPS tracking, EN/HI/MR consent notice, 30-day log purge.
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
