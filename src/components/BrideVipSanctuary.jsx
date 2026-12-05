import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Heart, ArrowRight, MailOpen, Star, Lock } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { CHARACTER_ASSETS } from '../assets/characters';
import TiltCard3D from './TiltCard3D';
import { RoyalCorners, RoyalDivider } from './AlponaDecor';

/**
 * BrideVipSanctuary
 * -----------------
 * Exclusive secret gift experience unlocked ONLY by Deepa Monalisa's secret keys
 * (`MY-QUEEN` or `FOREVER-US`).
 * Fully mobile-first responsive for phones, tablets, and desktops.
 */
export default function BrideVipSanctuary({ onEnterStorybook, onLock }) {
  const vip = WEDDING_CONFIG.brideVipSurprise;
  const { couple } = WEDDING_CONFIG;
  const [letterOpened, setLetterOpened] = useState(false);
  const [litStars, setLitStars] = useState([1]);
  const [activeStar, setActiveStar] = useState(vip.starPromises[0]);

  const handleOpenLetter = () => {
    setLetterOpened(true);
    confetti({
      particleCount: 75,
      spread: 65,
      origin: { y: 0.6 },
      colors: ['#FFD700', '#FF85A2', '#FFF1C1', '#F43F5E'],
    });
  };

  const handleSelectStar = (star) => {
    setActiveStar(star);
    if (!litStars.includes(star.id)) {
      const next = [...litStars, star.id];
      setLitStars(next);
      if (next.length === vip.starPromises.length) {
        confetti({
          particleCount: 150,
          spread: 110,
          origin: { y: 0.5 },
          colors: ['#FFD700', '#FFF1C1', '#FF5C8D', '#E879F9'],
        });
      }
    }
  };

  return (
    <div className="relative z-10 min-h-screen px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      {/* Subtle Top Bar */}
      <div className="mx-auto mb-6 sm:mb-8 flex max-w-6xl items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#FF9EC6]/40 bg-[#4A0E24]/75 px-3 sm:px-4 py-1.5 text-[10px] sm:text-xs font-medium tracking-[0.18em] sm:tracking-[0.22em] uppercase text-[#FFD6E6] backdrop-blur-md">
          <Heart className="h-3.5 w-3.5 fill-[#FF85A2] text-[#FF85A2] animate-pulse shrink-0" />
          <span className="truncate">Deepa&apos;s Secret Sanctuary</span>
        </div>

        <button
          type="button"
          onClick={onLock}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#D4AF37]/30 bg-[#18050B]/75 px-3 py-1.5 text-[11px] sm:text-xs text-[#F5E1A4]/85 hover:border-[#F5E1A4] hover:text-[#FFF4CF] transition-colors cursor-pointer"
        >
          <Lock className="h-3.5 w-3.5" />
          <span>Switch Key</span>
        </button>
      </div>

      <div className="mx-auto max-w-6xl space-y-10 sm:space-y-14 pb-24">
        {/* Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p
            className="text-lg sm:text-xl text-[#F5E1A4]"
            style={{ fontFamily: "'Amiri', serif" }}
            dir="rtl"
          >
            {couple.bismillahArabic}
          </p>
          <p className="mt-2 text-[11px] sm:text-sm font-medium tracking-[0.24em] sm:tracking-[0.3em] uppercase text-[#FFAFCC]">
            {vip.eyebrow}
          </p>
          <h1 className="mt-2.5 font-[family-name:var(--font-display)] text-2xl sm:text-4xl lg:text-5xl font-bold text-gold-gradient leading-tight">
            {vip.headline}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl font-[family-name:var(--font-serif)] text-lg sm:text-xl italic text-[#FAF3E0]/85">
            {vip.subheadline}
          </p>
          <RoyalDivider className="mt-5" />
        </motion.div>

        {/* Main 2-Column Showcase: 3D Pixar Starlight Portrait + Wax-Sealed Love Letter */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* 3D Starlight Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.15 }}
            className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            <TiltCard3D maxTilt={8}>
              <div className="royal-glass-gold relative overflow-hidden rounded-[1.8rem] sm:rounded-[2rem] p-2.5 sm:p-3">
                <RoyalCorners />
                <div className="relative overflow-hidden rounded-[1.4rem] sm:rounded-[1.5rem]">
                  <img
                    src={CHARACTER_ASSETS.coupleVipSecret}
                    alt="MD Ashiquzzaman and Deepa Monalisa 3D Starlight Fairytale Portrait"
                    className="h-auto w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#120408] via-[#120408]/45 to-transparent p-4 sm:p-5 pt-14 text-center">
                    <p className="font-[family-name:var(--font-script)] text-2xl sm:text-3xl text-[#FFF0B8]">
                      {couple.groomFirstName} &amp; {couple.brideFirstName}
                    </p>
                    <p className="text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#FFAFCC]/90">
                      Forever Begins • 22 January
                    </p>
                  </div>
                </div>
              </div>
            </TiltCard3D>
          </motion.div>

          {/* Interactive Wax-Sealed Love Letter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.28 }}
            className="lg:col-span-7"
          >
            <div className="royal-glass relative rounded-[1.8rem] sm:rounded-[2rem] p-6 sm:p-10 overflow-hidden">
              <RoyalCorners />

              <AnimatePresence mode="wait">
                {!letterOpened ? (
                  <motion.div
                    key="sealed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    className="flex flex-col items-center justify-center py-8 sm:py-10 text-center"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.07, 1], rotate: [0, 2, -2, 0] }}
                      transition={{ duration: 3.6, repeat: Infinity }}
                      className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border-2 border-[#F5E1A4]/70 bg-gradient-to-br from-[#B80F38] via-[#7A0926] to-[#3B0413] shadow-[0_0_45px_rgba(255,105,155,0.45)]"
                    >
                      <MailOpen className="h-9 w-9 sm:h-10 sm:w-10 text-[#FFF0B8]" />
                    </motion.div>
                    <h2 className="mt-5 sm:mt-6 font-[family-name:var(--font-display)] text-xl sm:text-3xl text-[#F5E1A4]">
                      A Sealed Letter From {couple.groomFullName}
                    </h2>
                    <p className="mt-2 max-w-md font-[family-name:var(--font-serif)] text-base sm:text-lg italic text-[#FAF3E0]/75">
                      Tap the royal crimson seal to open my personal wedding gift message for you, Deepa.
                    </p>
                    <motion.button
                      type="button"
                      onClick={handleOpenLetter}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      className="mt-6 sm:mt-7 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F7E4A8] to-[#C89B2B] px-6 sm:px-7 py-3.5 text-xs sm:text-sm font-bold tracking-[0.16em] uppercase text-[#1A050A] shadow-[0_12px_35px_rgba(212,175,55,0.4)] cursor-pointer"
                    >
                      <Sparkles className="h-4 w-4" />
                      <span>Break the Golden Seal</span>
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="opened"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65 }}
                    className="space-y-4 sm:space-y-5"
                  >
                    <div className="flex items-center justify-between border-b border-[#D4AF37]/25 pb-3.5">
                      <span className="font-[family-name:var(--font-script)] text-2xl sm:text-4xl text-[#F5E1A4]">
                        {vip.letterGreeting}
                      </span>
                      <Heart className="h-5 w-5 sm:h-6 sm:w-6 shrink-0 fill-[#FF7597] text-[#FF7597]" />
                    </div>

                    <div className="space-y-3.5 sm:space-y-4 font-[family-name:var(--font-serif)] text-base sm:text-xl leading-relaxed text-[#FAF3E0]/92">
                      {vip.letterParagraphs.map((para, idx) => (
                        <motion.p
                          key={idx}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.15 + idx * 0.18 }}
                        >
                          {para}
                        </motion.p>
                      ))}
                    </div>

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                      className="pt-3 text-right"
                    >
                      <p className="font-[family-name:var(--font-serif)] text-sm sm:text-base italic text-[#FFAFCC]">
                        {vip.letterSignoff}
                      </p>
                      <p className="mt-1 font-[family-name:var(--font-script)] text-3xl sm:text-4xl text-gold-gradient">
                        {couple.groomFullName}
                      </p>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Interactive Constellation of 6 Forever Promises */}
        <motion.section
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
          className="royal-glass relative overflow-hidden rounded-[1.8rem] sm:rounded-[2rem] p-5 sm:p-10"
        >
          <RoyalCorners />
          <div className="text-center">
            <p className="text-[11px] sm:text-xs tracking-[0.24em] uppercase text-[#FFAFCC]">
              Interactive Memory Sky • {litStars.length} of {vip.starPromises.length} Stars Lit
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-xl sm:text-3xl text-gold-gradient">
              Constellation of My Promises
            </h2>
            <p className="mt-1 font-[family-name:var(--font-serif)] text-base sm:text-lg italic text-[#FAF3E0]/75">
              Tap each glowing star in the night sky to reveal a promise I carry for our life together.
            </p>
          </div>

          {/* Interactive Star Canvas (Touch-Optimized for Phones) */}
          <div className="relative mt-6 sm:mt-8 h-64 sm:h-80 w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-[#D4AF37]/25 bg-gradient-to-b from-[#160514] via-[#22071A] to-[#13040B]">
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              {vip.starPromises.map((star, idx) => {
                if (idx === 0) return null;
                const prev = vip.starPromises[idx - 1];
                const bothLit = litStars.includes(star.id) && litStars.includes(prev.id);
                return (
                  <line
                    key={`${prev.id}-${star.id}`}
                    x1={prev.x}
                    y1={prev.y}
                    x2={star.x}
                    y2={star.y}
                    stroke={bothLit ? '#F5E1A4' : '#D4AF37'}
                    strokeOpacity={bothLit ? 0.75 : 0.22}
                    strokeWidth={bothLit ? 0.6 : 0.32}
                    strokeDasharray={bothLit ? 'none' : '1.5 1.5'}
                  />
                );
              })}
            </svg>

            {vip.starPromises.map((star) => {
              const isLit = litStars.includes(star.id);
              const isSelected = activeStar?.id === star.id;
              return (
                <motion.button
                  key={star.id}
                  type="button"
                  onClick={() => handleSelectStar(star)}
                  style={{ left: `${star.x}%`, top: `${star.y}%` }}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.92 }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none p-1"
                  aria-label={star.title}
                >
                  <span
                    className={`mx-auto flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border transition-all duration-300 ${
                      isSelected
                        ? 'border-[#FFF4CF] bg-[#D4AF37]/40 shadow-[0_0_28px_rgba(255,220,120,0.95)] scale-110'
                        : isLit
                        ? 'border-[#F5E1A4]/70 bg-[#D4AF37]/25 shadow-[0_0_18px_rgba(212,175,55,0.7)]'
                        : 'border-[#FFAFCC]/45 bg-[#3B0A22]/85 hover:border-[#F5E1A4]'
                    }`}
                  >
                    <Star
                      className={`h-4 w-4 sm:h-5 sm:w-5 ${
                        isLit ? 'fill-[#FFF0B8] text-[#FFF0B8]' : 'text-[#FFAFCC]/85'
                      }`}
                    />
                  </span>
                  <span className="mt-1 hidden sm:block whitespace-nowrap rounded-full bg-[#120408]/80 px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-[#F5E1A4]">
                    {star.title}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Mobile Quick Star Chips for effortless tapping */}
          <div className="mt-4 flex flex-wrap justify-center gap-1.5 sm:hidden">
            {vip.starPromises.map((star) => {
              const isSelected = activeStar?.id === star.id;
              return (
                <button
                  key={star.id}
                  type="button"
                  onClick={() => handleSelectStar(star)}
                  className={`rounded-full px-3 py-1 text-[10px] font-semibold tracking-wider transition-all ${
                    isSelected
                      ? 'bg-[#D4AF37] text-[#1A050A]'
                      : 'border border-[#D4AF37]/30 bg-[#1B0610]/80 text-[#F5E1A4]'
                  }`}
                >
                  ✦ {star.title}
                </button>
              );
            })}
          </div>

          {/* Selected Star Promise Reveal Card */}
          <AnimatePresence mode="wait">
            {activeStar && (
              <motion.div
                key={activeStar.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mt-5 sm:mt-6 rounded-2xl border border-[#D4AF37]/35 bg-[#1B0610]/85 px-5 py-4 sm:px-6 sm:py-5 text-center"
              >
                <p className="text-[11px] sm:text-xs font-semibold tracking-[0.24em] uppercase text-[#F5E1A4]">
                  ✦ {activeStar.title} ✦
                </p>
                <p className="mt-2 font-[family-name:var(--font-serif)] text-lg sm:text-2xl italic text-[#FFF8E7]">
                  &ldquo;{activeStar.promise}&rdquo;
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>

        {/* Enter Main Wedding Storybook CTA */}
        <div className="text-center">
          <motion.button
            type="button"
            onClick={onEnterStorybook}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#A87E21] via-[#F2D57E] to-[#B08425] px-7 sm:px-8 py-4 text-xs sm:text-base font-bold tracking-[0.15em] uppercase text-[#1A050A] shadow-[0_14px_45px_rgba(212,175,55,0.45)] cursor-pointer"
          >
            <span>Enter Our 22 January Wedding Invitation</span>
            <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
