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
  const [mouthFrame, setMouthFrame] = useState(0); // 0=closed smile, 1=half, 2=open, 3=wide
  const [blink, setBlink] = useState(false);

  const script = MARSHAL_SCRIPTS[lang] || MARSHAL_SCRIPTS.en;

  // Timeline progress
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          setLineIdx((idx) => (idx + 1) % script.lines.length);
          return 0;
        }
        return p + 2.5;
      });
    }, 150);
    return () => clearInterval(timer);
  }, [playing, script.lines.length]);

  // Lip-sync mouth cadence & natural eye blink when playing
  useEffect(() => {
    if (!playing) {
      setMouthFrame(0);
      return;
    }
    const mouthSeq = [1, 2, 3, 2, 1, 2, 0, 2, 3, 1];
    let step = 0;
    const mouthTimer = setInterval(() => {
      step = (step + 1) % mouthSeq.length;
      setMouthFrame(mouthSeq[step]);
    }, 135);

    const blinkTimer = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 140);
    }, 3200);

    return () => {
      clearInterval(mouthTimer);
      clearInterval(blinkTimer);
    };
  }, [playing]);

  // Spoken voiceover via Web SpeechSynthesis when unmuted & playing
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

  const mouthHeight = [2, 6, 10, 7][mouthFrame];

  return (
    <div className="relative rounded-2xl overflow-hidden border-2 border-orange-200 shadow-lg bg-slate-900">
      <div className="relative h-64 sm:h-72 overflow-hidden">
        {/* Moving Nagpur Street Video Background */}
        <img
          src="/images/hero-nagpur-gali.jpg"
          alt="Nagpur commercial street and side-lane parking background"
          className={`w-full h-full object-cover transition-transform duration-[8000ms] ease-linear ${
            playing ? 'scale-110 -translate-x-2' : 'scale-100'
          }`}
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/45"
        />

        {/* Animated Talking-Person Marshal Presenter */}
        <div className="absolute bottom-9 left-3 sm:left-5 flex items-end gap-3 pointer-events-none">
          <svg
            viewBox="0 0 140 165"
            className={`w-32 h-36 sm:w-36 sm:h-40 drop-shadow-xl transition-transform duration-500 ${
              playing ? 'translate-y-0' : 'translate-y-1'
            }`}
            aria-label="Animated GaliPark Marshal speaking"
          >
            {/* Torso / Crisp White Shirt with Nagpur Orange Collar & Marshal Badge */}
            <path d="M22 165 C22 122, 42 112, 70 112 C98 112, 118 122, 118 165 Z" fill="#F8FAFC" />
            <path d="M54 112 L70 132 L86 112" fill="none" stroke="#EA580C" strokeWidth="4" strokeLinejoin="round" />
            {/* GaliPark Marshal Orange Pocket Badge */}
            <rect x="82" y="132" width="22" height="12" rx="3" fill="#EA580C" />
            <text x="93" y="140.5" textAnchor="middle" fill="#FFFFFF" fontSize="6.5" fontWeight="800">
              GP
            </text>

            {/* Gesturing Hand Holding Smartphone */}
            <g className={playing ? 'origin-bottom animate-bounce' : ''}>
              <rect x="14" y="114" width="18" height="28" rx="3" fill="#0F172A" stroke="#CBD5E1" strokeWidth="1.5" />
              <rect x="16.5" y="118" width="13" height="19" rx="1.5" fill="#22C55E" />
              <circle cx="24" cy="142" r="7" fill="#D99B72" />
            </g>

            {/* Neck */}
            <rect x="59" y="96" width="22" height="20" rx="8" fill="#C98A63" />

            {/* Head (Gentle Nod when Speaking) */}
            <g
              style={{
                transformOrigin: '70px 80px',
                transform: playing && mouthFrame % 2 === 1 ? 'rotate(-1.5deg) translateY(-1px)' : 'rotate(0deg)',
                transition: 'transform 180ms ease-in-out',
              }}
            >
              {/* Ears */}
              <circle cx="39" cy="68" r="6.5" fill="#C98A63" />
              <circle cx="101" cy="68" r="6.5" fill="#C98A63" />

              {/* Face */}
              <rect x="42" y="34" width="56" height="68" rx="26" fill="#D99B72" />

              {/* Hair */}
              <path
                d="M40 58 C38 30, 55 20, 72 20 C90 20, 102 32, 100 58 C95 42, 85 38, 70 38 C55 38, 45 43, 40 58 Z"
                fill="#1E293B"
              />

              {/* Eyebrows */}
              <path d="M51 54 Q57 50 63 54" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M77 54 Q83 50 89 54" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />

              {/* Eyes (Blink naturally) */}
              {blink ? (
                <>
                  <line x1="52" y1="62" x2="62" y2="62" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="78" y1="62" x2="88" y2="62" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <circle cx="57" cy="62" r="3.6" fill="#0F172A" />
                  <circle cx="58" cy="61" r="1.2" fill="#FFFFFF" />
                  <circle cx="83" cy="62" r="3.6" fill="#0F172A" />
                  <circle cx="84" cy="61" r="1.2" fill="#FFFFFF" />
                </>
              )}

              {/* Nose */}
              <path d="M70 62 L67 74 L73 75" fill="none" stroke="#B5744E" strokeWidth="2" strokeLinecap="round" />

              {/* Friendly Mustache */}
              <path d="M57 80 Q70 76 83 80" fill="none" stroke="#334155" strokeWidth="2.6" strokeLinecap="round" />

              {/* Animated Talking Mouth (Lip-Sync) */}
              <rect
                x="60"
                y={83 - mouthHeight / 4}
                width="20"
                height={mouthHeight + 2}
                rx="6"
                fill="#7F1D1D"
              />
              {mouthHeight > 4 && (
                <rect x="63" y={83 - mouthHeight / 4} width="14" height="2.5" rx="1" fill="#FFFFFF" />
              )}
            </g>
          </svg>

          {/* Animated Sound Bars */}
          {playing && (
            <div className="flex items-end gap-1 mb-16 bg-slate-950/60 px-2 py-1.5 rounded-lg border border-white/15">
              {[10, 18, 14, 22, 12].map((h, idx) => (
                <span
                  key={idx}
                  className="w-1 bg-orange-400 rounded-full animate-pulse"
                  style={{
                    height: `${mouthFrame % 2 === 0 ? h : Math.max(6, 24 - h)}px`,
                    transition: 'height 120ms ease',
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Top Video Bar */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 bg-slate-950/75 backdrop-blur-xs text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
            <span className={`w-2 h-2 rounded-full ${playing ? 'bg-red-500 animate-pulse' : 'bg-slate-400'}`} />
            Marshal Video • {lineIdx + 1}/{script.lines.length}
          </span>

          <button
            type="button"
            onClick={() => {
              setMuted((m) => !m);
              if (!playing) setPlaying(true);
            }}
            aria-label={muted ? 'Unmute voiceover' : 'Mute voiceover'}
            className="inline-flex items-center gap-1 bg-orange-600 hover:bg-orange-500 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-sm cursor-pointer"
          >
            {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            {muted ? 'Hear Voice' : 'Voice On'}
          </button>
        </div>

        {/* Synchronized Speech Bubble / Captions */}
        <div className="absolute bottom-10 right-3 left-36 sm:left-44">
          <div className="bg-white/95 backdrop-blur-xs border border-orange-200 rounded-2xl rounded-bl-none px-3.5 py-2.5 text-slate-900 text-xs sm:text-sm font-bold leading-snug shadow-md">
            {script.lines[lineIdx]}
          </div>
        </div>

        {/* Bottom Video Player Bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-slate-950/90 px-3 py-2 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause Marshal video' : 'Play Marshal video'}
            className="text-white hover:text-orange-400 cursor-pointer"
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => {
              setLineIdx(0);
              setProgress(0);
              setPlaying(true);
            }}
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
