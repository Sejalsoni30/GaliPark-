import React from 'react';

export default function GaliParkLogo({ className = 'w-10 h-10' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="gpGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
      </defs>

      {/* Rounded Nagpur-Orange Pin Badge */}
      <rect width="64" height="64" rx="16" fill="url(#gpGrad)" />

      {/* Subtle Map-Pin Silhouette */}
      <path
        d="M32 10C21.5 10 13 18.5 13 29c0 12.2 19 26 19 26s19-13.8 19-26c0-10.5-8.5-19-19-19z"
        fill="#FFFFFF"
        fillOpacity="0.14"
      />

      {/* Stylized Lane-Turn Arrow + P */}
      <path
        d="M22 44V26c0-4.4 3.6-8 8-8h9c4.4 0 8 3.6 8 8s-3.6 8-8 8H28"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Side-Lane Turn Arrowhead */}
      <path
        d="M33 29l-5 5 5 5"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Verified Emerald Dot */}
      <circle cx="49" cy="15" r="7" fill="#16A34A" stroke="#FFFFFF" strokeWidth="2.5" />
    </svg>
  );
}
