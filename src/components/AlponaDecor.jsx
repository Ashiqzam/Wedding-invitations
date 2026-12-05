import React from 'react';
import { motion } from 'framer-motion';

/**
 * Animated SVG Bengali Alpona / Royal Filigree Divider
 */
export function RoyalDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <motion.svg
        width="120"
        height="18"
        viewBox="0 0 120 18"
        fill="none"
        initial={{ opacity: 0, scaleX: 0.4 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      >
        <path
          d="M2 9H92C98 9 102 4 108 4C113 4 116 7 118 9C116 11 113 14 108 14C102 14 98 9 92 9"
          stroke="url(#goldLineL)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="goldLineL" x1="0" y1="9" x2="120" y2="9">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
            <stop offset="65%" stopColor="#D4AF37" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FFF0B8" stopOpacity="1" />
          </linearGradient>
        </defs>
      </motion.svg>

      <motion.svg
        width="26"
        height="26"
        viewBox="0 0 26 26"
        fill="none"
        initial={{ rotate: -45, scale: 0.5, opacity: 0 }}
        whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <path
          d="M13 2L16.2 9.8L24 13L16.2 16.2L13 24L9.8 16.2L2 13L9.8 9.8L13 2Z"
          stroke="#F5E1A4"
          strokeWidth="1.2"
          fill="rgba(212,175,55,0.22)"
        />
        <circle cx="13" cy="13" r="2.2" fill="#FFF1C1" />
      </motion.svg>

      <motion.svg
        width="120"
        height="18"
        viewBox="0 0 120 18"
        fill="none"
        initial={{ opacity: 0, scaleX: 0.4 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      >
        <path
          d="M118 9H28C22 9 18 4 12 4C7 4 4 7 2 9C4 11 7 14 12 14C18 14 22 9 28 9"
          stroke="url(#goldLineR)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="goldLineR" x1="120" y1="9" x2="0" y2="9">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
            <stop offset="65%" stopColor="#D4AF37" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FFF0B8" stopOpacity="1" />
          </linearGradient>
        </defs>
      </motion.svg>
    </div>
  );
}

/**
 * Ornate Royal Corner Filigree Accent for Luxury Frames
 */
export function RoyalCorners() {
  return (
    <>
      <span className="pointer-events-none absolute left-3 top-3 h-7 w-7 border-l-2 border-t-2 border-[#D4AF37]/60 rounded-tl-md" />
      <span className="pointer-events-none absolute right-3 top-3 h-7 w-7 border-r-2 border-t-2 border-[#D4AF37]/60 rounded-tr-md" />
      <span className="pointer-events-none absolute bottom-3 left-3 h-7 w-7 border-b-2 border-l-2 border-[#D4AF37]/60 rounded-bl-md" />
      <span className="pointer-events-none absolute bottom-3 right-3 h-7 w-7 border-b-2 border-r-2 border-[#D4AF37]/60 rounded-br-md" />
    </>
  );
}

/**
 * Animated Alpona Lotus Crest SVG (draws itself on mount)
 */
export function AlponaLotusCrest({ className = 'w-16 h-16' }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
      <motion.circle
        cx="50"
        cy="50"
        r="44"
        stroke="#D4AF37"
        strokeWidth="1.2"
        strokeDasharray="4 4"
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '50px 50px' }}
      />
      <motion.path
        d="M50 14C58 28 66 36 66 50C66 64 58 72 50 86C42 72 34 64 34 50C34 36 42 28 50 14Z"
        stroke="#F5E1A4"
        strokeWidth="1.4"
        fill="rgba(212,175,55,0.12)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: 'easeInOut' }}
      />
      <motion.path
        d="M14 50C28 42 36 34 50 34C64 34 72 42 86 50C72 58 64 66 50 66C36 66 28 58 14 50Z"
        stroke="#F5E1A4"
        strokeWidth="1.4"
        fill="rgba(212,175,55,0.08)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.6, delay: 0.25, ease: 'easeInOut' }}
      />
      <circle cx="50" cy="50" r="5" fill="#D4AF37" />
    </svg>
  );
}
