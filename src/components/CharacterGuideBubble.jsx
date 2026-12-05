import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { CHARACTER_ASSETS } from '../assets/characters';

/**
 * CharacterGuideBubble
 * --------------------
 * Displays our 3D Pixar-style Groom or Bride character portrait floating inside
 * an ornate glowing royal medallion, paired with an animated narration speech card
 * so the couple actively hosts and guides guests through every section.
 */
export default function CharacterGuideBubble({
  speaker = 'groom',
  message,
  label,
  align = 'left',
}) {
  const isGroom = speaker === 'groom';
  const avatarSrc = isGroom
    ? CHARACTER_ASSETS.groomGuide
    : CHARACTER_ASSETS.brideGuide;
  const speakerName = isGroom
    ? WEDDING_CONFIG.couple.groomFirstName
    : WEDDING_CONFIG.couple.brideFirstName;
  const speakerRole = label || (isGroom ? 'Groom Guide' : 'Bride Guide');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65 }}
      className={`flex items-center gap-4 sm:gap-5 ${
        align === 'right' ? 'flex-row-reverse text-right' : 'flex-row text-left'
      }`}
    >
      {/* Animated 3D Character Medallion */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        className="relative shrink-0"
      >
        <div className="h-20 w-20 sm:h-24 sm:w-24 overflow-hidden rounded-full border-2 border-[#F5E1A4]/80 bg-[#260710] p-1 shadow-[0_0_28px_rgba(212,175,55,0.4)]">
          <img
            src={avatarSrc}
            alt={`${speakerName} 3D Character Guide`}
            className="h-full w-full rounded-full object-cover"
          />
        </div>
        <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#D4AF37]/60 bg-[#1B050B] px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase text-[#F5E1A4] shadow-md">
          {speakerName}
        </span>
      </motion.div>

      {/* Royal Dialogue Card */}
      <div className="royal-glass relative flex-1 rounded-2xl px-5 py-4">
        <div
          className={`flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#D4AF37] ${
            align === 'right' ? 'justify-end' : 'justify-start'
          }`}
        >
          <Sparkles className="h-3 w-3" />
          <span>{speakerRole}</span>
        </div>
        <p className="mt-1.5 font-[family-name:var(--font-serif)] text-base sm:text-lg italic leading-relaxed text-[#FFF6E0]">
          {message}
        </p>
      </div>
    </motion.div>
  );
}
