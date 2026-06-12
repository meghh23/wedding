'use client';

import { motion } from 'framer-motion';

export function CoupleIllustration() {
  return (
    <motion.svg
      viewBox="0 0 320 280"
      className="mx-auto h-auto w-48 sm:w-56 md:w-64"
      initial={{ opacity: 0, filter: 'blur(12px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      transition={{ duration: 2, delay: 1.2 }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d4af37" />
          <stop offset="50%" stopColor="#f5e6a3" />
          <stop offset="100%" stopColor="#d4af37" />
        </linearGradient>
        <radialGradient id="glowGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#d4af37" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="160" cy="140" r="120" fill="url(#glowGrad)" />

      {/* Arch */}
      <path
        d="M 60 200 Q 160 40 260 200"
        fill="none"
        stroke="url(#goldGrad)"
        strokeWidth="2"
        opacity="0.6"
      />

      {/* Bride silhouette */}
      <ellipse cx="120" cy="175" rx="28" ry="55" fill="#f5f1e8" opacity="0.15" />
      <circle cx="120" cy="115" r="18" fill="#f5f1e8" opacity="0.2" />
      <path d="M 95 130 Q 120 145 145 130" fill="none" stroke="#d4af37" strokeWidth="1.5" opacity="0.5" />

      {/* Groom silhouette */}
      <rect x="168" y="130" width="50" height="70" rx="8" fill="#f5f1e8" opacity="0.12" />
      <circle cx="193" cy="115" r="18" fill="#f5f1e8" opacity="0.2" />

      {/* Joined hands */}
      <circle cx="158" cy="165" r="8" fill="url(#goldGrad)" opacity="0.8" />

      {/* Rings */}
      <circle cx="158" cy="165" r="14" fill="none" stroke="url(#goldGrad)" strokeWidth="1.5" opacity="0.7" />
      <text x="160" y="240" textAnchor="middle" fill="#d4af37" fontSize="14" opacity="0.6" fontFamily="serif">
        ♥
      </text>
    </motion.svg>
  );
}
