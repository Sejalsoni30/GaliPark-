import React, { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, Volume2, X, MapPin, ShieldCheck, Store, BarChart3 } from 'lucide-react';

const SCENES = [
  {
    id: 0,
    time: '0:00 – 0:30',
    title: '1. Main Road Choked vs. Empty Side Lane',
    caption: 'Sitabuldi Main Road is packed with kerbside 2-wheelers, while Modi Number 1 just 120 m away has 14 free legal spots.',
    icon: MapPin,
    color: 'from-orange-500 to-amber-500',
    badge: 'Sitabuldi • Real OSM Geometry',
  },
  {
    id: 1,
    time: '0:30 – 1:10',
    title: '2. Zero-Install Discovery (QR & WhatsApp)',
    caption: 'Rider scans "Scan GaliPark" on a street pole or sends "Hi GaliPark" on WhatsApp—no app download, no login.',
    icon: ShieldCheck,
    color: 'from-emerald-500 to-teal-600',
    badge: 'GaliPark Verified • 4 min ago',
  },
  {
    id: 2,
    time: '1:10 – 1:50',
    title: '3. Shopkeeper Confirms in 10 Seconds',
    caption: 'A local Kirana shopkeeper (GaliPark Marshal) taps "Plenty Open" to keep their storefront clear and earn the Lane Partner badge.',
    icon: Store,
    color: 'from-sky-500 to-indigo-600',
    badge: 'GaliPark Marshal • Zero Sensors',
  },
  {
    id: 3,
    time: '1:50 – 2:30',
    title: '4. NMC & Traffic Police Console',
    caption: 'GaliPark Dashboard maps hourly kerb-pressure hotspots and lets NMC approve or revoke Verified lanes in one click.',
    icon: BarChart3,
    color: 'from-slate-700 to-slate-900',
    badge: 'GaliPark Dashboard • SAMPLE DATA',
  },
];

export default function DemoVideoPlayer({ onClose, onOpenApp }) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          setSceneIdx((s) => (s + 1) % SCENES.length);
          return 0;
        }
        return p + 2.5;
      });
    }, 150);
    return () => clearInterval(timer);
  }, [playing]);

  const scene = SCENES[sceneIdx];
  const Icon = scene.icon;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="GaliPark Demo Video"
    >
      <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200">
        {/* Video Viewport */}
        <div className={`relative bg-gradient-to-br ${scene.color} text-white p-6 sm:p-8 min-h-[270px] flex flex-col justify-between transition-colors duration-500`}>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 bg-black/25 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-bold">
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              {scene.badge}
            </span>
            <button
              onClick={onClose}
              aria-label="Close demo video"
              className="w-8 h-8 rounded-full bg-black/25 hover:bg-black/40 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="my-6 flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0 animate-pulse">
              <Icon className="w-7 h-7 text-white" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-white/80">
                Scene {sceneIdx + 1} of {SCENES.length} • {scene.time}
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold leading-snug">
                {scene.title}
              </h3>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                {scene.caption}
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1.5 bg-white/25 rounded-full overflow-hidden">
            <div
              className="h-full bg-white transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Video Controls */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 bg-slate-900 text-white text-xs font-bold px-3.5 py-2 rounded-lg cursor-pointer"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {playing ? 'Pause' : 'Play'}
            </button>
            <button
              onClick={() => {
                setSceneIdx(0);
                setProgress(0);
                setPlaying(true);
              }}
              className="inline-flex items-center gap-1 bg-white border border-slate-300 text-slate-700 text-xs font-bold px-3 py-2 rounded-lg cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restart
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            {SCENES.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => {
                  setSceneIdx(idx);
                  setProgress(0);
                }}
                className={`w-7 h-7 rounded-lg text-xs font-bold cursor-pointer ${
                  idx === sceneIdx
                    ? 'bg-orange-600 text-white'
                    : 'bg-white border border-slate-300 text-slate-700'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          <button
            onClick={() => {
              onClose();
              onOpenApp('map');
            }}
            className="bg-orange-600 hover:bg-orange-700 text-white text-xs font-extrabold px-4 py-2 rounded-lg cursor-pointer"
          >
            Try Live Map →
          </button>
        </div>
      </div>
    </div>
  );
}
