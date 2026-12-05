import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';

export default function MusicController({
  isPlaying,
  onToggle,
  volume,
  onVolumeChange,
  hasMobileBottomNav = false,
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.6 }}
      className={`fixed right-3.5 sm:right-5 z-50 flex items-center gap-2 transition-all ${
        hasMobileBottomNav ? 'bottom-[4.75rem] md:bottom-5' : 'bottom-4 sm:bottom-5'
      }`}
    >
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, x: 16, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 16, scale: 0.92 }}
            className="royal-glass flex items-center gap-2.5 sm:gap-3 rounded-full px-3.5 sm:px-4 py-2 text-xs"
          >
            <div className="hidden sm:block max-w-[155px] truncate">
              <p className="font-semibold text-[#F5E1A4] truncate">
                {WEDDING_CONFIG.music.trackTitle}
              </p>
              <p className="text-[10px] text-[#FAF3E0]/65 truncate">
                {isPlaying ? 'Now Playing' : 'Paused'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onVolumeChange(volume > 0 ? 0 : 0.45)}
              className="text-[#F5E1A4] hover:text-white transition-colors cursor-pointer"
              aria-label="Mute or unmute music"
            >
              {volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
              className="w-16 sm:w-20 accent-[#D4AF37] cursor-pointer"
              aria-label="Music volume"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Floating Gold Medallion Audio Button */}
      <div className="royal-glass-gold flex items-center gap-1.5 sm:gap-2 rounded-full p-1.5 pr-3 shadow-2xl">
        <button
          type="button"
          onClick={onToggle}
          className="relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#F5E1A4] via-[#D4AF37] to-[#8C6516] text-[#1A050A] shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
        >
          {isPlaying ? (
            <Pause className="h-4 w-4 fill-current" />
          ) : (
            <Play className="h-4 w-4 fill-current ml-0.5" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="flex items-center gap-1.5 sm:gap-2 text-left cursor-pointer"
          aria-label="Toggle music settings"
        >
          {isPlaying ? (
            <div className="flex h-3.5 sm:h-4 items-end gap-[2px]">
              <span className="eq-bar w-[2px] sm:w-[2.5px] h-full rounded-full bg-[#F5E1A4]" style={{ animationDelay: '0s' }} />
              <span className="eq-bar w-[2px] sm:w-[2.5px] h-full rounded-full bg-[#D4AF37]" style={{ animationDelay: '0.2s' }} />
              <span className="eq-bar w-[2px] sm:w-[2.5px] h-full rounded-full bg-[#F5E1A4]" style={{ animationDelay: '0.4s' }} />
              <span className="eq-bar w-[2px] sm:w-[2.5px] h-full rounded-full bg-[#D4AF37]" style={{ animationDelay: '0.15s' }} />
            </div>
          ) : (
            <Music className="h-4 w-4 text-[#F5E1A4]" />
          )}
          <span className="text-[10px] sm:text-[11px] font-medium tracking-wider uppercase text-[#F5E1A4]">
            {isPlaying ? 'Music' : 'Play'}
          </span>
        </button>
      </div>
    </motion.div>
  );
}
