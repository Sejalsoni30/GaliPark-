import React, { useState } from 'react';
import {
  Map,
  Store,
  BarChart3,
  MessageCircle,
  QrCode,
  ShieldCheck,
  Globe,
  BookOpen,
  Navigation,
} from 'lucide-react';
import { TRANSLATIONS } from './i18n/translations';
import { INITIAL_LANES } from './data/lanesData';
import MapView from './components/MapView';
import MarshalView from './components/MarshalView';
import DashboardView from './components/DashboardView';
import WhatsAppMockup from './components/WhatsAppMockup';
import QRStickerView from './components/QRStickerView';
import BlueprintView from './components/BlueprintView';

export default function App() {
  const [lang, setLang] = useState('en');
  const [tab, setTab] = useState('map');
  const [selectedHub, setSelectedHub] = useState('sitabuldi');
  const [lanes, setLanes] = useState(INITIAL_LANES);
  const [parkedLaneId, setParkedLaneId] = useState(null);

  const t = TRANSLATIONS[lang];

  const handleUserAction = (laneId, action) => {
    setLanes((prev) =>
      prev.map((lane) => {
        if (lane.id !== laneId) return lane;
        if (action === 'parked') {
          setParkedLaneId(laneId);
          return {
            ...lane,
            free2W: Math.max(0, lane.free2W - 1),
            minutesAgo: 0,
            trustScore: Math.min(99, lane.trustScore + 3),
            source: 'Crowd + Driver Check-in',
          };
        }
        if (action === 'left') {
          if (parkedLaneId === laneId) setParkedLaneId(null);
          return {
            ...lane,
            free2W: Math.min(lane.cap2W, lane.free2W + 1),
            minutesAgo: 0,
            trustScore: Math.min(99, lane.trustScore + 2),
            source: 'Driver Departure',
          };
        }
        if (action === 'full') {
          return {
            ...lane,
            free2W: 0,
            free4W: 0,
            minutesAgo: 0,
            source: 'Crowd Full Report',
          };
        }
        return lane;
      })
    );
  };

  const handleMarshalUpdate = (laneId, { free2W, free4W, condition }) => {
    setLanes((prev) =>
      prev.map((lane) =>
        lane.id === laneId
          ? {
              ...lane,
              free2W,
              free4W,
              condition,
              minutesAgo: 0,
              trustScore: 98,
              source: 'GaliPark Marshal (Verified)',
            }
          : lane
      )
    );
  };

  const handleToggleVerify = (laneId) => {
    setLanes((prev) =>
      prev.map((lane) =>
        lane.id === laneId
          ? {
              ...lane,
              verified: !lane.verified,
              legalityNote: !lane.verified
                ? 'Approved by NMC & Traffic Police (Demo Toggle).'
                : 'Pending NMC & Traffic Police verification.',
            }
          : lane
      )
    );
  };

  const navItems = [
    { id: 'map', label: t.nav.map, icon: Map },
    { id: 'marshal', label: t.nav.marshal, icon: Store },
    { id: 'dashboard', label: t.nav.dashboard, icon: BarChart3 },
    { id: 'whatsapp', label: t.nav.whatsapp, icon: MessageCircle },
    { id: 'qr', label: t.nav.qr, icon: QrCode },
    { id: 'blueprint', label: t.nav.blueprint, icon: BookOpen },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Top Brand Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs print:hidden">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            {/* Custom GaliPark SVG Logo */}
            <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-label="GaliPark Logo">
              <rect width="40" height="40" rx="11" fill="#EA580C" />
              <path
                d="M20 7C14.48 7 10 11.48 10 17c0 7.2 10 16 10 16s10-8.8 10-16c0-5.52-4.48-10-10-10z"
                fill="#FFFFFF"
                fillOpacity="0.18"
              />
              <text
                x="20"
                y="24"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="16"
                fontWeight="900"
                fontFamily="Inter, sans-serif"
              >
                GP
              </text>
            </svg>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight leading-none">
                  {t.brandName}
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full text-[10px] font-bold">
                  <ShieldCheck className="w-3 h-3" />
                  NMC &amp; Traffic Police Pilot
                </span>
              </div>
              <p className="text-[11px] text-slate-600 font-medium mt-0.5">
                {t.tagline}{' '}
                <span className="hidden md:inline text-orange-600 font-semibold">
                  • {t.subTagline}
                </span>
              </p>
            </div>
          </div>

          {/* Language Toggle EN / HI / MR */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
            <Globe className="w-3.5 h-3.5 text-slate-500 ml-1.5 mr-0.5" />
            {[
              { code: 'en', label: 'EN' },
              { code: 'hi', label: 'हिं' },
              { code: 'mr', label: 'मरा' },
            ].map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className={`px-2.5 py-1 rounded-md text-xs font-bold transition cursor-pointer ${
                  lang === l.code
                    ? 'bg-white text-orange-600 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-6xl mx-auto px-3 sm:px-6 flex gap-1 overflow-x-auto border-t border-slate-100">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-bold border-b-2 whitespace-nowrap transition cursor-pointer ${
                  active
                    ? 'border-orange-600 text-orange-600'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* SAMPLE DATA Banner */}
      <div className="bg-amber-50 border-b border-amber-200 px-3 py-1.5 text-center text-[11px] font-semibold text-amber-900 print:hidden">
        {t.sampleBanner}
      </div>

      {/* Quick Role Switcher Strip */}
      <div className="max-w-6xl w-full mx-auto px-3 sm:px-6 pt-3 print:hidden">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { id: 'map', title: 'Driver / Rider', sub: 'Find verified gali spots', icon: Navigation },
            { id: 'marshal', title: 'Shopkeeper (Marshal)', sub: '10-sec availability update', icon: Store },
            { id: 'dashboard', title: 'NMC & Traffic Police', sub: 'Hotspots & legality gate', icon: BarChart3 },
            { id: 'blueprint', title: 'Pilot Blueprint', sub: 'Trust formula, survey & pitch', icon: BookOpen },
          ].map((role) => {
            const Icon = role.icon;
            const active = tab === role.id;
            return (
              <button
                key={role.id}
                onClick={() => setTab(role.id)}
                className={`text-left p-2.5 rounded-xl border transition flex items-center gap-2.5 cursor-pointer ${
                  active
                    ? 'bg-orange-600 text-white border-orange-600 shadow-sm'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-orange-300'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-white' : 'text-orange-600'}`} />
                <div className="min-w-0">
                  <div className="text-xs font-bold truncate">{role.title}</div>
                  <div className={`text-[10px] truncate ${active ? 'text-orange-100' : 'text-slate-500'}`}>
                    {role.sub}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 py-4">
        {tab === 'map' && (
          <MapView
            lanes={lanes}
            selectedHub={selectedHub}
            setSelectedHub={setSelectedHub}
            t={t}
            onUserAction={handleUserAction}
            parkedLaneId={parkedLaneId}
          />
        )}
        {tab === 'marshal' && (
          <MarshalView
            lanes={lanes}
            t={t}
            onMarshalUpdate={handleMarshalUpdate}
          />
        )}
        {tab === 'dashboard' && (
          <DashboardView
            lanes={lanes}
            t={t}
            onToggleVerify={handleToggleVerify}
          />
        )}
        {tab === 'whatsapp' && <WhatsAppMockup lanes={lanes} />}
        {tab === 'qr' && <QRStickerView lanes={lanes} />}
        {tab === 'blueprint' && <BlueprintView />}
      </main>

      {/* Civic-Tech Footer */}
      <footer className="bg-white border-t border-slate-200 mt-6 py-4 px-3 sm:px-6 text-xs text-slate-500 print:hidden">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div>
            <strong className="text-slate-800">GaliPark Nagpur</strong> —{' '}
            <em>&ldquo;Main road nahi, gali mein park karo.&rdquo;</em> • Zero-hardware Phase 1 civic pilot.
          </div>
          <div className="text-[11px]">
            Map data &copy; OpenStreetMap contributors • Privacy: India DPDP Act 2023 aligned (hashed IDs, no tracking).
          </div>
        </div>
      </footer>
    </div>
  );
}
