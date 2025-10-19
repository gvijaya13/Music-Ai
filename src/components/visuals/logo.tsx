import React from 'react';

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Harmonic AI Logo"
    >
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: 'hsl(var(--accent))', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <g>
        <path d="M20,80 Q50,20 80,80" stroke="url(#logoGradient)" strokeWidth="8" fill="none" strokeLinecap="round" />
        <circle cx="50" cy="50" r="10" fill="url(#logoGradient)" />
      </g>
    </svg>
  );
}
