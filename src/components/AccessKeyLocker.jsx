import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  KeyRound,
  Lock,
  Sparkles,
  Heart,
  ChevronDown,
  ChevronUp,
  Unlock,
  ShieldCheck,
  Calendar,
} from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import RoyalVault3D from './RoyalVault3D';
import { RoyalCorners, RoyalDivider } from './AlponaDecor';

/**
 * AccessKeyLocker
 * ---------------
 * Page 1: Mobile-First Interactive 3D Royal Wedding Vault & Individual Access Key Gate.
 * - Reads individual guest keys dynamically from `public/data/guests.json` (`guestRegistry`)
 * - Welcomes every guest by their exact individual name & family
 * - Supports automatic URL query pre-fill (`?key=ROYAL-01`)
 * - Includes discreet Groom Guest Key Manager access button
 */
export default function AccessKeyLocker({
  guestRegistry,
  registryLoaded,
  onUnlock,
  onOpenAdmin,
}) {
  const [keyInput, setKeyInput] = useState('');
  const [typingPulse, setTypingPulse] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const [isError, setIsError] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [matchedGuest, setMatchedGuest] = useState(null);
  const [showHints, setShowHints] = useState(false);

  // Auto-fill key if shared via URL like ?key=ROYAL-01
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlKey = params.get('key');
    if (urlKey) {
      setKeyInput(urlKey.trim().toUpperCase());
    }
  }, []);

  const attemptUnlock = (rawKey) => {
    const normalized = (rawKey ?? keyInput).trim().toUpperCase();
    if (!normalized) {
      triggerError('Please enter your individual access key to unlock your invitation.');
      return;
    }

    const guestRecord = guestRegistry[normalized];
    if (!guestRecord) {
      triggerError(
        'This access key was not found in our guest registry. Please double-check your key and try again.'
      );
      return;
    }

    // Valid Key! Launch Unlock Sequence
    setIsError(false);
    setErrorMsg('');
    setMatchedGuest(guestRecord);
    setIsUnlocking(true);

    confetti({
      particleCount: guestRecord.isBrideVIP ? 120 : 80,
      spread: 75,
      origin: { y: 0.55 },
      colors: guestRecord.isBrideVIP
        ? ['#FFD700', '#FFF1C1', '#FF5C8D', '#D4AF37', '#FF9EC6']
        : ['#D4AF37', '#FFF1C1', '#9E1B32', '#F59E0B'],
    });

    window.setTimeout(() => {
      onUnlock(guestRecord);
    }, 1600);
  };

  const triggerError = (msg) => {
    setErrorMsg(msg);
    setIsError(true);
    window.setTimeout(() => setIsError(false), 700);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isUnlocking) attemptUnlock();
  };

  const handleQuickFill = (code) => {
    setKeyInput(code);
    setTypingPulse((p) => p + 1);
    setErrorMsg('');
  };

  return (
    <div className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden px-3.5 py-8 sm:px-6 sm:py-10">
      {/* Discreet Groom Admin Studio Button (Top Right) */}
      <button
        type="button"
        onClick={onOpenAdmin}
        className="fixed right-3.5 top-3.5 sm:right-5 sm:top-5 z-30 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/25 bg-[#18050B]/70 px-3 py-1.5 text-[10px] sm:text-[11px] font-medium tracking-wider uppercase text-[#F5E1A4]/75 backdrop-blur-md hover:border-[#F5E1A4] hover:text-[#FFF0B8] transition-colors cursor-pointer"
        title="Manage individual guest pass keys"
      >
        <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF37]" />
        <span>Key Manager</span>
      </button>

      {/* Ornate Parting Royal Palace Doors */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: isUnlocking ? '-100%' : '0%' }}
        transition={{ duration: 1.25, delay: 0.35, ease: [0.76, 0, 0.24, 1] }}
        className="pointer-events-none fixed inset-y-0 left-0 z-10 w-1/2 border-r border-[#D4AF37]/30 bg-gradient-to-r from-[#160409] via-[#260710] to-[#320A15] alpona-pattern"
      >
        <div className="absolute right-3 sm:right-4 top-1/2 h-40 sm:h-48 w-1 -translate-y-1/2 rounded-full bg-gradient-to-b from-transparent via-[#D4AF37]/70 to-transparent" />
      </motion.div>

      <motion.div
        initial={{ x: 0 }}
        animate={{ x: isUnlocking ? '100%' : '0%' }}
        transition={{ duration: 1.25, delay: 0.35, ease: [0.76, 0, 0.24, 1] }}
        className="pointer-events-none fixed inset-y-0 right-0 z-10 w-1/2 border-l border-[#D4AF37]/30 bg-gradient-to-l from-[#160409] via-[#260710] to-[#320A15] alpona-pattern"
      >
        <div className="absolute left-3 sm:left-4 top-1/2 h-40 sm:h-48 w-1 -translate-y-1/2 rounded-full bg-gradient-to-b from-transparent via-[#D4AF37]/70 to-transparent" />
      </motion.div>

      {/* Center Interactive Royal Seal Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{
          opacity: isUnlocking ? 0 : 1,
          scale: isUnlocking ? 1.1 : 1,
          y: isUnlocking ? -18 : 0,
        }}
        transition={{ duration: 0.85, ease: 'easeInOut' }}
        className="relative z-20 w-full max-w-md sm:max-w-lg"
      >
        <div className="royal-glass relative rounded-3xl px-5 py-7 sm:px-9 sm:py-9 text-center overflow-hidden">
          <RoyalCorners />

          {/* Soft Radial Golden Aura behind 3D Seal */}
          <div className="pointer-events-none absolute left-1/2 top-24 h-48 w-48 sm:h-56 sm:w-56 -translate-x-1/2 rounded-full bg-[#D4AF37]/15 blur-3xl" />

          {/* Authentic Bismillah Arabic Calligraphy */}
          <p
            className="text-lg sm:text-xl text-[#F5E1A4] tracking-wide"
            style={{ fontFamily: "'Amiri', serif" }}
            dir="rtl"
          >
            {WEDDING_CONFIG.couple.bismillahArabic}
          </p>

          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3.5 py-1 text-[10px] sm:text-[11px] font-medium tracking-[0.2em] uppercase text-[#F5E1A4]"
          >
            <Sparkles className="h-3 w-3 text-[#D4AF37]" />
            <span>{WEDDING_CONFIG.locker.subtitle}</span>
          </motion.div>

          {/* Interactive 3D Three.js Royal Vault Seal */}
          <div className="relative -my-3 sm:-my-2">
            <RoyalVault3D
              isUnlocking={isUnlocking}
              typingPulse={typingPulse}
              isError={isError}
            />
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <span className="font-[family-name:var(--font-script)] text-3xl text-[#FFF3CE] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                {WEDDING_CONFIG.couple.monogram}
              </span>
            </div>
          </div>

          {/* Couple Full Names */}
          <h1 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl md:text-3xl font-bold leading-snug text-gold-gradient">
            {WEDDING_CONFIG.couple.groomFullName}
            <span className="block sm:inline mx-1.5 font-[family-name:var(--font-script)] text-2xl sm:text-3xl font-normal text-[#FFF1C1]">
              &amp;
            </span>
            {WEDDING_CONFIG.couple.brideFullName}
          </h1>

          <div className="mt-2 inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium tracking-wider uppercase text-[#F5E1A4]/90">
            <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>{WEDDING_CONFIG.couple.nikahDateHighlight}</span>
          </div>

          <RoyalDivider className="my-4" />

          <p className="text-xs sm:text-sm text-[#FAF3E0]/80 leading-relaxed">
            {WEDDING_CONFIG.locker.promptText}
          </p>

          {/* Access Key Form */}
          <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
            <motion.div
              animate={isError ? { x: [-8, 8, -6, 6, 0] } : { x: 0 }}
              transition={{ duration: 0.4 }}
              className="relative"
            >
              <KeyRound className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D4AF37]" />
              <input
                type="text"
                value={keyInput}
                onChange={(e) => {
                  setKeyInput(e.target.value.toUpperCase());
                  setTypingPulse((p) => p + 1);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="ENTER PASS KEY (e.g. ROYAL-01)"
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                className="w-full rounded-2xl border border-[#D4AF37]/40 bg-[#120408]/85 py-3.5 pl-11 pr-4 text-center font-mono text-base tracking-[0.18em] text-[#FFF4CF] placeholder:text-[#FAF3E0]/35 placeholder:text-xs sm:placeholder:text-sm placeholder:tracking-[0.1em] focus:border-[#F5E1A4] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/35 transition-all"
              />
            </motion.div>

            <AnimatePresence>
              {errorMsg && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-xs text-[#FF8BA7] leading-relaxed"
                >
                  {errorMsg}
                </motion.p>
              )}
            </AnimatePresence>

            <motion.button
              type="submit"
              disabled={isUnlocking || !registryLoaded}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-gradient-to-r from-[#A87E21] via-[#E6C364] to-[#B08425] px-6 py-3.5 text-xs sm:text-sm font-bold tracking-[0.16em] uppercase text-[#1A050A] shadow-[0_10px_30px_rgba(212,175,55,0.35)] transition-all hover:shadow-[0_14px_38px_rgba(212,175,55,0.55)] cursor-pointer disabled:opacity-70"
            >
              {isUnlocking ? (
                <>
                  <Unlock className="h-4 w-4 animate-bounce" />
                  <span>Opening Your Invitation...</span>
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4 transition-transform group-hover:rotate-12" />
                  <span>Unlock Personal Invitation</span>
                </>
              )}
            </motion.button>
          </form>

          {/* Optional Demo Keys Helper (Controlled by showDemoKeyHints in weddingConfig.js) */}
          {WEDDING_CONFIG.locker.showDemoKeyHints && (
            <div className="mt-5 border-t border-[#D4AF37]/20 pt-3.5">
              <button
                type="button"
                onClick={() => setShowHints((s) => !s)}
                className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-wider uppercase text-[#F5E1A4]/75 hover:text-[#F5E1A4] transition-colors cursor-pointer"
              >
                <span>Preview Sample Pass Keys</span>
                {showHints ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </button>

              <AnimatePresence>
                {showHints && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                      {['ROYAL-01', 'FRIEND-24', 'FAMILY-22', 'GUEST-99'].map((code) => (
                        <button
                          key={code}
                          type="button"
                          onClick={() => handleQuickFill(code)}
                          className="rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2.5 py-1.5 font-mono text-[11px] tracking-widest text-[#F5E1A4] hover:border-[#F5E1A4] hover:bg-[#D4AF37]/20 transition-all cursor-pointer"
                        >
                          {code}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => handleQuickFill('MY-QUEEN')}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#FF8BA7]/50 bg-[#9E1B32]/45 px-3 py-1.5 font-mono text-[11px] tracking-widest text-[#FFD6E0] hover:border-[#FFD6E0] hover:bg-[#9E1B32]/70 transition-all cursor-pointer"
                      >
                        <Heart className="h-3 w-3 fill-[#FF8BA7] text-[#FF8BA7]" />
                        <span>MY-QUEEN (Deepa&apos;s Secret)</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </motion.div>

      {/* Brief Personalized Individual & Family Welcome Flash as Doors Part */}
      <AnimatePresence>
        {isUnlocking && matchedGuest && (
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
            className="pointer-events-none fixed inset-0 z-30 flex flex-col items-center justify-center px-5 text-center"
          >
            <p className="text-xs sm:text-sm tracking-[0.3em] uppercase text-[#F5E1A4]">
              {matchedGuest.isBrideVIP
                ? 'Secret Starlight Sanctuary Unlocked'
                : 'Assalamu Alaikum • Warmest Welcome'}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-4xl md:text-5xl font-bold text-gold-gradient drop-shadow-2xl">
              {matchedGuest.displayGreetingName}
            </h2>
            {matchedGuest.withFamily && (
              <p className="mt-2 font-[family-name:var(--font-serif)] text-lg sm:text-xl italic text-[#FFF4CF]/90">
                You &amp; your beloved family are cordially invited
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
