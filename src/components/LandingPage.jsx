import React, { useState } from 'react';
import {
  MapPin,
  PlayCircle,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  MessageCircle,
  QrCode,
  PhoneCall,
  Store,
  BarChart3,
  Layers,
  Target,
  Users,
  Github,
  ArrowRight,
  Bike,
  Car,
  Pause,
  Play,
  Film,
} from 'lucide-react';
import { LANDING_COPY } from '../i18n/landingTranslations';
import HeroParkingBg from './HeroParkingBg';
import DemoVideoPlayer from './DemoVideoPlayer';

export default function LandingPage({ lang, onOpenApp }) {
  const [bgPaused, setBgPaused] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const c = LANDING_COPY[lang];

  return (
    <div className="space-y-12 sm:space-y-16 pb-12">
      {showVideo && (
        <DemoVideoPlayer
          onClose={() => setShowVideo(false)}
          onOpenApp={onOpenApp}
        />
      )}

      {/* 1. LIGHT, BRIGHT HERO SECTION WITH DAYLIGHT IMAGE + LIVE MOTION + DEMO VIDEO */}
      <section
        aria-label="Hero"
        className="relative overflow-hidden bg-white rounded-3xl p-6 sm:p-10 shadow-md border border-orange-200/80"
      >
        {/* Daylight Nagpur Gali Image Background */}
        <img
          src="/images/hero-nagpur-gali.jpg"
          alt="Bright daylight view of a Nagpur commercial street and neat side-lane two-wheeler parking"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-35 pointer-events-none"
        />

        {/* Animated Street-to-Gali Motion Canvas */}
        <HeroParkingBg paused={bgPaused} />

        {/* Light, High-Contrast Gradient Veil */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-orange-50/45 pointer-events-none"
        />

        <div className="relative z-10 flex justify-end mb-2">
          <button
            type="button"
            onClick={() => setBgPaused((p) => !p)}
            aria-label={bgPaused ? 'Play background animation' : 'Pause background animation'}
            className="inline-flex items-center gap-1 bg-white/90 hover:bg-white border border-slate-300 text-slate-800 text-[11px] font-bold px-3 py-1 rounded-full shadow-xs cursor-pointer"
          >
            {bgPaused ? <Play className="w-3 h-3 text-orange-600" aria-hidden="true" /> : <Pause className="w-3 h-3 text-orange-600" aria-hidden="true" />}
            {bgPaused ? 'Play Motion' : 'Live Street Motion'}
          </button>
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 bg-orange-100 border border-orange-300 text-orange-900 text-xs sm:text-sm font-extrabold px-3.5 py-1.5 rounded-full">
              <MapPin className="w-4 h-4 text-orange-600" aria-hidden="true" />
              {c.heroBadge}
            </span>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-slate-900">
              {c.heroTitle}
            </h2>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium">
              {c.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => onOpenApp('map')}
                className="inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 text-white text-base font-extrabold px-6 py-3.5 rounded-xl shadow-md transition cursor-pointer"
              >
                <MapPin className="w-5 h-5" aria-hidden="true" />
                {c.ctaFind}
              </button>

              <button
                onClick={() => setShowVideo(true)}
                className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 text-white text-base font-bold px-6 py-3.5 rounded-xl shadow-md transition cursor-pointer"
              >
                <PlayCircle className="w-5 h-5 text-orange-400" aria-hidden="true" />
                {c.ctaDemo}
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 font-semibold">
              {c.subBrandLine}
            </p>
          </div>

          {/* Interactive Video Preview Card */}
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() => setShowVideo(true)}
              className="group relative w-full rounded-2xl overflow-hidden border-2 border-white shadow-lg text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600"
              aria-label="Play 2-minute GaliPark demo video"
            >
              <img
                src="/images/hero-nagpur-gali.jpg"
                alt="Preview of GaliPark 2-minute Nagpur street parking walkthrough"
                className="w-full h-52 sm:h-60 object-cover group-hover:scale-105 transition duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/25 to-transparent flex flex-col justify-between p-4">
                <span className="self-start inline-flex items-center gap-1 bg-white/95 text-slate-900 text-[11px] font-extrabold px-2.5 py-1 rounded-full shadow-xs">
                  <Film className="w-3.5 h-3.5 text-orange-600" aria-hidden="true" />
                  2:30 Interactive Video
                </span>
                <div className="flex items-center gap-3 text-white">
                  <div className="w-11 h-11 rounded-full bg-orange-600 group-hover:bg-orange-500 flex items-center justify-center shadow-md shrink-0">
                    <Play className="w-5 h-5 fill-white ml-0.5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold">See How GaliPark Works</div>
                    <div className="text-xs text-slate-200">Sitabuldi → Modi No. 1 Walkthrough</div>
                  </div>
                </div>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* 2. THE PROBLEM SECTION */}
      <section id="problem" aria-labelledby="problem-heading" className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 id="problem-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {c.problemTitle}
          </h2>
          <p className="text-base text-slate-700 leading-relaxed">{c.problemDesc}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-red-50/80 border-2 border-red-200 rounded-2xl p-5 sm:p-6 space-y-3">
            <div className="flex items-center gap-2 text-red-800 font-extrabold text-lg">
              <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" aria-hidden="true" />
              {c.problemLeftTitle}
            </div>
            <ul className="space-y-2 text-sm sm:text-base text-slate-800">
              {c.problemLeftPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <span className="text-red-600 font-bold" aria-hidden="true">✕</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-emerald-50/80 border-2 border-emerald-200 rounded-2xl p-5 sm:p-6 space-y-3">
            <div className="flex items-center gap-2 text-emerald-900 font-extrabold text-lg">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
              {c.problemRightTitle}
            </div>
            <ul className="space-y-2 text-sm sm:text-base text-slate-800">
              {c.problemRightPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold" aria-hidden="true">✓</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS (FIND, CHECK, TRUST) */}
      <section id="how-it-works" aria-labelledby="how-heading" className="space-y-6">
        <h2 id="how-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          {c.howTitle}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {c.howSteps.map((item) => (
            <div
              key={item.step}
              className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs space-y-2.5"
            >
              <span className="inline-block bg-orange-100 text-orange-800 text-xs font-extrabold px-3 py-1 rounded-full">
                {item.step}
              </span>
              <h3 className="text-lg font-extrabold text-slate-900">{item.title}</h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. NO APP NEEDED */}
      <section
        id="no-app"
        aria-labelledby="no-app-heading"
        className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6"
      >
        <div className="max-w-3xl space-y-2">
          <h2 id="no-app-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {c.noAppTitle}
          </h2>
          <p className="text-base text-slate-700">{c.noAppDesc}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: MessageCircle, color: 'text-emerald-700 bg-emerald-100', tab: 'whatsapp' },
            { icon: QrCode, color: 'text-orange-700 bg-orange-100', tab: 'qr' },
            { icon: PhoneCall, color: 'text-sky-700 bg-sky-100', tab: 'map' },
          ].map((meta, idx) => {
            const Icon = meta.icon;
            const card = c.noAppCards[idx];
            return (
              <div key={card.title} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3 flex flex-col justify-between">
                <div className="space-y-2.5">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${meta.color}`}>
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900">{card.title}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{card.desc}</p>
                </div>
                <button
                  onClick={() => onOpenApp(meta.tab)}
                  className="inline-flex items-center gap-1 text-xs font-extrabold text-orange-700 hover:text-orange-800 pt-2 cursor-pointer"
                >
                  Open interactive preview <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. GALIPARK MARSHAL WITH DAYLIGHT SHOPKEEPER IMAGE */}
      <section id="marshal" aria-labelledby="marshal-heading" className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-800 text-xs font-extrabold px-3 py-1 rounded-full">
            <Store className="w-4 h-4" aria-hidden="true" />
            GaliPark Marshal
          </div>
          <h2 id="marshal-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {c.marshalTitle}
          </h2>
          <p className="text-base text-slate-700 leading-relaxed">{c.marshalDesc}</p>
          <div className="flex flex-wrap gap-2">
            {c.marshalRewards.map((r) => (
              <span
                key={r}
                className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold px-3 py-1.5 rounded-lg"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                {r}
              </span>
            ))}
          </div>
          <button
            onClick={() => onOpenApp('marshal')}
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold px-5 py-3 rounded-xl transition cursor-pointer"
          >
            Try Marshal 1-Tap Screen <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-3">
          <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white">
            <img
              src="/images/marshal-shopkeeper.jpg"
              alt="Local Nagpur shopkeeper acting as a GaliPark Marshal outside a clean side-lane storefront"
              className="w-full h-52 object-cover"
            />
          </div>

          <div className="bg-white border-2 border-slate-200 rounded-2xl p-4 shadow-sm space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-slate-900">
                Modi Number 1 • Sitabuldi (OSM #28462031)
              </span>
              <span className="bg-emerald-100 text-emerald-900 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                LIVE STATUS
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-700">
                  <Bike className="w-4 h-4 text-orange-600" aria-hidden="true" /> 2W Free
                </span>
                <span className="text-xl font-black text-slate-900">14</span>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-700">
                  <Car className="w-4 h-4 text-orange-600" aria-hidden="true" /> 4W Free
                </span>
                <span className="text-xl font-black text-slate-900">2</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" /> GaliPark Verified
              </span>
              <span>{c.marshalSampleNote}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FOR NMC AND TRAFFIC POLICE */}
      <section
        id="nmc"
        aria-labelledby="nmc-heading"
        className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 bg-orange-600 text-white text-xs font-extrabold px-3 py-1 rounded-full">
            <BarChart3 className="w-4 h-4" aria-hidden="true" />
            GaliPark Dashboard
          </div>
          <span className="bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-bold px-2.5 py-1 rounded-full">
            LIVE NAGPUR CONSOLE
          </span>
        </div>

        <h2 id="nmc-heading" className="text-2xl sm:text-3xl font-extrabold">
          {c.nmcTitle}
        </h2>
        <p className="text-base text-slate-200 max-w-3xl">{c.nmcDesc}</p>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
          {c.nmcPoints.map((pt) => (
            <li key={pt} className="bg-slate-800 border border-slate-700 rounded-xl p-4 text-slate-100">
              {pt}
            </li>
          ))}
        </ul>

        <button
          onClick={() => onOpenApp('dashboard')}
          className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-500 text-white text-sm font-extrabold px-5 py-3 rounded-xl transition cursor-pointer"
        >
          Open GaliPark Dashboard <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </section>

      {/* 7. PHASED ROLLOUT */}
      <section id="rollout" aria-labelledby="rollout-heading" className="space-y-6">
        <div className="flex items-center gap-2">
          <Layers className="w-6 h-6 text-orange-600" aria-hidden="true" />
          <h2 id="rollout-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {c.rolloutTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {c.phases.map((p) => (
            <div key={p.badge} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-2">
              <span className="inline-block bg-slate-100 text-slate-800 text-xs font-extrabold px-2.5 py-1 rounded-full">
                {p.badge}
              </span>
              <h3 className="text-lg font-extrabold text-slate-900">{p.title}</h3>
              <p className="text-sm text-slate-700 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. HOW WE MEASURE SUCCESS */}
      <section id="metrics" aria-labelledby="metrics-heading" className="space-y-5">
        <div className="max-w-3xl space-y-2">
          <div className="flex items-center gap-2">
            <Target className="w-6 h-6 text-orange-600" aria-hidden="true" />
            <h2 id="metrics-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {c.measureTitle}
            </h2>
          </div>
          <p className="text-base text-slate-700">{c.measureDesc}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {c.kpis.map((kpi) => (
            <div key={kpi} className="bg-white border border-slate-200 rounded-xl p-4 flex items-start gap-2.5 shadow-xs">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span className="text-sm font-semibold text-slate-800">{kpi}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 9. TEAM & GITHUB LINK */}
      <section
        id="team"
        aria-labelledby="team-heading"
        className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs flex flex-wrap items-center justify-between gap-6"
      >
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-orange-600" aria-hidden="true" />
            <h2 id="team-heading" className="text-2xl font-extrabold text-slate-900">
              {c.teamTitle}
            </h2>
          </div>
          <p className="text-sm text-slate-700">{c.teamDesc}</p>
          <div className="flex flex-wrap gap-3 pt-1">
            <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5">
              <div className="text-sm font-extrabold text-slate-900">Sejal Soni</div>
              <div className="text-xs text-slate-600">Team Kinetix</div>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5">
              <div className="text-sm font-extrabold text-slate-900">Meghansh Jhedu</div>
              <div className="text-xs text-slate-600">Team Kinetix</div>
            </div>
          </div>
        </div>

        <a
          href="https://github.com/Sejalsoni30/GaliPark-"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 text-white text-sm font-bold px-5 py-3.5 rounded-xl shadow-sm transition"
        >
          <Github className="w-5 h-5" aria-hidden="true" />
          {c.githubLabel}
        </a>
      </section>
    </div>
  );
}
