import React, { useEffect, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, RotateCcw } from 'lucide-react';

const MARSHAL_SCRIPTS = {
  en: {
    langCode: 'en-IN',
    lines: [
      '“Namaskar! Main road nahi, gali mein park karo.”',
      '“Right next to my shop in Sitabuldi, our side lane has 14 safe, empty two-wheeler spots.”',
      '“With GaliPark Marshal, I confirm free spots in 10 seconds—no sensors, no app install.”',
      '“Main-road traffic flows freely, and shoppers walk straight to our stores!”',
    ],
  },
  hi: {
    langCode: 'hi-IN',
    lines: [
      '“नमस्कार! मेन रोड नहीं, गली में पार्क करो।”',
      '“सीताबर्डी में मेरी दुकान के पास की गली में 14 सुरक्षित दोपहिया जगह खाली हैं।”',
      '“GaliPark मार्शल से मैं 10 सेकंड में खाली जगह कन्फर्म करता हूँ—बिना सेंसर और बिना ऐप के।”',
      '“मेन रोड का ट्रैफिक साफ रहता है और ग्राहक आसानी से दुकान तक आते हैं!”',
    ],
  },
  mr: {
    langCode: 'mr-IN',
    lines: [
      '“नमस्कार! मेन रोड नाही, गल्लीत पार्क करा.”',
      '“सीताबर्डीत माझ्या दुकानाजवळच्या गल्लीत 14 सुरक्षित दुचाकी जागा मोकळ्या आहेत.”',
      '“GaliPark मार्शलद्वारे मी 10 सेकंदांत जागा कन्फर्म करतो—सेन्सर आणि ॲपशिवाय.”',
      '“मुख्य रस्त्यावरील वाहतूक सुरळीत राहते आणि ग्राहक सहज दुकानापर्यंत येतात!”',
    ],
  },
};

export default function MarshalVideoCard({ lang = 'en' }) {
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [lineIdx, setLineIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  const script = MARSHAL_SCRIPTS[lang] || MARSHAL_SCRIPTS.en;

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          setLineIdx((idx) => (idx + 1) % script.lines.length);
          return 0;
        }
        return p + 3;
      });
    }, 150);
    return () => clearInterval(timer);
  }, [playing, script.lines.length]);

  // Speak current line via Web SpeechSynthesis when unmuted & playing
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    if (!playing || muted) return;

    const utter = new SpeechSynthesisUtterance(script.lines[lineIdx].replace(/[“”]/g, ''));
    utter.lang = script.langCode;
    utter.rate = 0.98;
    window.speechSynthesis.speak(utter);

    return () => {
      window.speechSynthesis.cancel();
    };
  }, [lineIdx, playing, muted, script]);

  const togglePlay = () => {
    setPlaying((p) => !p);
  };

  const toggleMute = () => {
    setMuted((m) => !m);
    if (!playing) setPlaying(true);
  };

  const handleRestart = () => {
    setLineIdx(0);
    setProgress(0);
    setPlaying(true);
  };

  return (
    <div className="relative rounded-2xl overflow-hidden border-2 border-orange-200 shadow-md bg-slate-900">
      {/* Animated Ken Burns Video Frame */}
      <div className="relative h-60 sm:h-64 overflow-hidden">
        <img
          src="/images/marshal-shopkeeper.jpg"
          alt="GaliPark Marshal shopkeeper explaining how side-lane parking clears main-road traffic"
          className={`w-full h-full object-cover transition-transform duration-[6000ms] ease-linear ${
            playing ? 'scale-110 translate-x-1' : 'scale-100'
          }`}
        />

        {/* Subtle Dark Gradient for Subtitle Legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-slate-950/40"
        />

        {/* Top Video Bar */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 bg-slate-950/75 backdrop-blur-xs text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
            <span className={`w-2 h-2 rounded-full ${playing ? 'bg-red-500 animate-pulse' : 'bg-slate-400'}`} />
            Marshal Story • {lineIdx + 1}/{script.lines.length}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Unmute voiceover' : 'Mute voiceover'}
              className="inline-flex items-center gap-1 bg-orange-600 hover:bg-orange-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm cursor-pointer"
            >
              {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              {muted ? 'Hear Voice' : 'Voice On'}
            </button>
          </div>
        </div>

        {/* Synchronized Spoken Captions */}
        <div className="absolute bottom-10 left-3 right-3">
          <div className="bg-slate-950/80 backdrop-blur-xs border border-white/15 rounded-xl px-3.5 py-2.5 text-white text-xs sm:text-sm font-semibold leading-snug shadow-sm">
            {script.lines[lineIdx]}
          </div>
        </div>

        {/* Bottom Video Controls & Progress */}
        <div className="absolute bottom-0 left-0 right-0 bg-slate-950/85 px-3 py-2 flex items-center gap-2.5">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? 'Pause Marshal video' : 'Play Marshal video'}
            className="text-white hover:text-orange-400 cursor-pointer"
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={handleRestart}
            aria-label="Restart Marshal video"
            className="text-slate-300 hover:text-white cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <div className="flex-1 h-1.5 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-orange-500 transition-all duration-150"
              style={{ width: `${((lineIdx + progress / 100) / script.lines.length) * 100}%` }}
            />
          </div>

          <span className="text-[10px] font-mono text-slate-300">
            0:{String(lineIdx * 5 + Math.floor(progress / 20)).padStart(2, '0')} / 0:20
          </span>
        </div>
      </div>
    </div>
  );
}
