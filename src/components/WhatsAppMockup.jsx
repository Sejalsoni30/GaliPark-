import React, { useState } from 'react';
import { MessageCircle, PhoneCall, Send } from 'lucide-react';

export default function WhatsAppMockup({ lanes }) {
  const [step, setStep] = useState(0);
  const [hubChoice, setHubChoice] = useState('Sitabuldi');
  const [parked, setParked] = useState(false);

  const sampleLane =
    lanes.find((l) => l.hub === hubChoice.toLowerCase() && l.verified) || lanes[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 max-w-4xl mx-auto">
      {/* Interactive WhatsApp Bot Mockup */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
        <div className="bg-[#075E54] text-white px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-orange-500 flex items-center justify-center font-extrabold text-sm">
              GP
            </div>
            <div>
              <div className="text-sm font-bold flex items-center gap-1">
                GaliPark Nagpur
                <span className="text-[10px] bg-emerald-400/20 text-emerald-200 px-1.5 py-0.5 rounded">
                  Official
                </span>
              </div>
              <div className="text-[11px] text-emerald-100">
                No app install • EN / HI / MR
              </div>
            </div>
          </div>
          <button
            onClick={() => {
              setStep(0);
              setParked(false);
            }}
            className="text-[11px] bg-white/15 hover:bg-white/25 px-2.5 py-1 rounded cursor-pointer"
          >
            Reset Demo
          </button>
        </div>

        <div className="bg-[#ECE5DD] p-4 space-y-3 flex-1 min-h-[360px] text-xs">
          {/* User greeting */}
          <div className="flex justify-end">
            <div className="bg-[#DCF8C6] text-slate-900 rounded-xl rounded-tr-none px-3 py-2 max-w-[80%] shadow-sm">
              Hi GaliPark
              <div className="text-[10px] text-slate-500 text-right mt-0.5">18:12 ✓✓</div>
            </div>
          </div>

          {/* Bot reply 1 */}
          <div className="flex justify-start">
            <div className="bg-white text-slate-900 rounded-xl rounded-tl-none px-3 py-2.5 max-w-[88%] shadow-sm space-y-2">
              <p className="font-semibold">
                Namaskar! 🧡 Main road nahi, gali mein park karo.
              </p>
              <p>Where are you looking for parking right now?</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {['Sitabuldi', 'Dharampeth', 'Sadar'].map((h) => (
                  <button
                    key={h}
                    onClick={() => {
                      setHubChoice(h);
                      setStep(1);
                      setParked(false);
                    }}
                    className="bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 font-bold px-2.5 py-1 rounded-lg cursor-pointer"
                  >
                    📍 {h}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {step >= 1 && sampleLane && (
            <>
              <div className="flex justify-end">
                <div className="bg-[#DCF8C6] text-slate-900 rounded-xl rounded-tr-none px-3 py-2 shadow-sm">
                  📍 {hubChoice}
                </div>
              </div>

              <div className="flex justify-start">
                <div className="bg-white text-slate-900 rounded-xl rounded-tl-none px-3 py-2.5 max-w-[90%] shadow-sm space-y-1.5">
                  <div className="font-bold text-emerald-700">
                    ✅ GaliPark Verified — {sampleLane.name}
                  </div>
                  <div>
                    🏍️ <strong>{sampleLane.free2W}</strong> 2-wheeler spots • 🚗{' '}
                    <strong>{sampleLane.free4W}</strong> car spots
                  </div>
                  <div className="text-slate-600">
                    🕒 Confirmed <strong>{sampleLane.minutesAgo} min ago</strong> by{' '}
                    {sampleLane.source}
                  </div>
                  <div className="text-slate-600">
                    🚶 ~2 min walk to {sampleLane.landmark}
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1.5">
                    <button
                      onClick={() => setParked(true)}
                      className="bg-emerald-600 text-white font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                    >
                      👍 I parked here
                    </button>
                    <button
                      onClick={() => setStep(0)}
                      className="bg-slate-100 text-slate-700 font-semibold px-3 py-1.5 rounded-lg cursor-pointer"
                    >
                      🔄 Show another lane
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {parked && (
            <>
              <div className="flex justify-end">
                <div className="bg-[#DCF8C6] text-slate-900 rounded-xl rounded-tr-none px-3 py-2 shadow-sm">
                  👍 I parked here
                </div>
              </div>
              <div className="flex justify-start">
                <div className="bg-white text-slate-900 rounded-xl rounded-tl-none px-3 py-2 max-w-[85%] shadow-sm">
                  Thank you! 🙏 Reply <strong>&ldquo;LEFT&rdquo;</strong> when you leave so
                  the next Nagpur rider gets your spot.
                </div>
              </div>
            </>
          )}
        </div>

        <div className="bg-slate-100 px-3 py-2 flex items-center gap-2 text-xs text-slate-500">
          <MessageCircle className="w-4 h-4 text-[#075E54]" />
          <span className="flex-1">Tap buttons above to simulate WhatsApp flow</span>
          <Send className="w-4 h-4 text-slate-400" />
        </div>
      </div>

      {/* Basic-Phone SMS & Voice IVR Fallback */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center">
            <PhoneCall className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Basic-Phone SMS &amp; Voice (IVR) Flow
            </h3>
            <p className="text-xs text-slate-500">
              Zero-data fallback for feature-phone riders &amp; Marshals
            </p>
          </div>
        </div>

        <div className="space-y-3 text-xs">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1">
            <div className="font-bold text-slate-800">1. Missed-Call / Toll-Free Voice IVR</div>
            <p className="text-slate-600">
              Rider gives a missed call to <code className="bg-slate-200 px-1 rounded">1800-XXX-GALI</code> →
              Receives automated Marathi/Hindi/English voice call:
              <em>
                &ldquo;Sitabuldi ke liye 1 dabayein, Dharampeth ke liye 2...&rdquo;
              </em>
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1">
            <div className="font-bold text-slate-800">2. SMS Query (No Internet Needed)</div>
            <p className="text-slate-600">
              Send <code className="bg-slate-200 px-1 rounded">PARK SITABULDI</code> to{' '}
              <code className="bg-slate-200 px-1 rounded">56070</code> → Instant reply:
            </p>
            <div className="bg-white border border-slate-200 rounded-lg p-2 font-mono text-[11px] text-slate-800 mt-1">
              GaliPark Verified: {sampleLane?.name}. {sampleLane?.free2W} 2W free (conf{' '}
              {sampleLane?.minutesAgo}m ago). Reply PARKED or LEFT.
            </div>
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-xl p-3 space-y-1">
            <div className="font-bold text-orange-900">
              3. GaliPark Marshal SMS Check-in
            </div>
            <p className="text-orange-800">
              Shopkeepers without smartphones text{' '}
              <code className="bg-orange-100 px-1 rounded">GP LANE1 12 2</code> (12 two-wheelers,
              2 cars free) in 5 seconds.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
