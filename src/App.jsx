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
  Home,
} from 'lucide-react';
import { TRANSLATIONS } from './i18n/translations';
import { INITIAL_LANES } from './data/lanesData';
import LandingPage from './components/LandingPage';
import MapView from './components/MapView';
import MarshalView from './components/MarshalView';
import DashboardView from './components/DashboardView';
import WhatsAppMockup from './components/WhatsAppMockup';
import QRStickerView from './components/QRStickerView';
import BlueprintView from './components/BlueprintView';

export default function App() {
  const [lang, setLang] = useState('en');
  const [mode, setMode] = useState('landing'); // 'landing' | 'app'
  const [tab, setTab] = useState('map');
  const [selectedHub, setSelectedHub] = useState('sitabuldi');
  const [lanes, setLanes] = useState(INITIAL_LANES);
  const [parkedLaneId, setParkedLaneId] = useState(null);

  const t = TRANSLATIONS[lang];

  const handleOpenApp = (targetTab) => {
    setTab(targetTab);
    setMode('app');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
          <button
            onClick={() => {
              setMode('landing');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 rounded-xl"
            aria-label="GaliPark Home"
          >
            <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" aria-hidden="true">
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
                  <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                  Nagpur Pilot
                </span>
              </div>
              <p className="text-[11px] text-slate-600 font-medium mt-0.5">
                {t.subTagline}
              </p>
            </div>
          </button>

          <div className="flex items-center gap-2">
            {/* Mode Switcher */}
            <div className="flex items-center bg-slate-100 p-1 rounded-lg">
              <button
                onClick={() => setMode('landing')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold transition cursor-pointer ${
                  mode === 'landing'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Home className="w-3.5 h-3.5" aria-hidden="true" />
                Overview
              </button>
              <button
                onClick={() => setMode('app')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold transition cursor-pointer ${
                  mode === 'app'
                    ? 'bg-orange-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Map className="w-3.5 h-3.5" aria-hidden="true" />
                Live App
              </button>
            </div>

            {/* Language Toggle EN / HI / MR */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg" role="group" aria-label="Language switcher">
              <Globe className="w-3.5 h-3.5 text-slate-500 ml-1 mr-0.5 hidden sm:block" aria-hidden="true" />
              {[
                { code: 'en', label: 'EN' },
                { code: 'hi', label: 'हिं' },
                { code: 'mr', label: 'मरा' },
              ].map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={`px-2 sm:px-2.5 py-1 rounded-md text-xs font-bold transition cursor-pointer ${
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
        </div>

        {/* App Sub-Navigation (shown in Live App mode) */}
        {mode === 'app' && (
          <nav
            aria-label="Live App Sections"
            className="max-w-6xl mx-auto px-3 sm:px-6 flex gap-1 overflow-x-auto border-t border-slate-100"
          >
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
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      {/* SAMPLE DATA Banner in App Mode */}
      {mode === 'app' && (
        <div className="bg-amber-50 border-b border-amber-200 px-3 py-1.5 text-center text-[11px] font-semibold text-amber-900 print:hidden">
          {t.sampleBanner}
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 py-5 sm:py-8">
        {mode === 'landing' ? (
          <LandingPage lang={lang} onOpenApp={handleOpenApp} />
        ) : (
          <>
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
          </>
        )}
      </main>

      {/* Civic-Tech Footer */}
      <footer className="bg-white border-t border-slate-200 py-5 px-3 sm:px-6 text-xs text-slate-600 print:hidden">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div>
            <strong className="text-slate-900">GaliPark Nagpur</strong> —{' '}
            <em>&ldquo;Main road nahi, gali mein park karo.&rdquo;</em> • Team Kinetix: Sejal Soni &amp; Meghansh Jhedu.
          </div>
          <div className="text-[11px]">
            Map data &copy; OpenStreetMap contributors • India DPDP Act 2023 aligned.
          </div>
        </div>
      </footer>
    </div>
  );
}
