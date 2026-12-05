import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WEDDING_CONFIG } from './config/weddingConfig';
import { musicEngine } from './utils/musicEngine';
import { loadGuestRegistry } from './utils/guestRegistry';
import RoyalThreeScene from './components/RoyalThreeScene';
import AccessKeyLocker from './components/AccessKeyLocker';
import BrideVipSanctuary from './components/BrideVipSanctuary';
import WeddingStorybook from './components/WeddingStorybook';
import GuestKeyManager from './components/GuestKeyManager';
import MusicController from './components/MusicController';

export default function App() {
  // 'locker' | 'vip' | 'storybook' | 'admin'
  const [view, setView] = useState(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('admin') === '1') return 'admin';
    }
    return 'locker';
  });

  const [guestRegistry, setGuestRegistry] = useState({});
  const [registryLoaded, setRegistryLoaded] = useState(false);
  const [guest, setGuest] = useState(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [volume, setVolume] = useState(WEDDING_CONFIG.music.defaultVolume);

  useEffect(() => {
    let active = true;
    loadGuestRegistry().then((map) => {
      if (active) {
        setGuestRegistry(map);
        setRegistryLoaded(true);
      }
    });

    musicEngine.init(
      WEDDING_CONFIG.music.customAudioUrl,
      WEDDING_CONFIG.music.defaultVolume
    );

    return () => {
      active = false;
      musicEngine.pause();
    };
  }, []);

  const handleUnlock = async (guestProfile) => {
    setGuest(guestProfile);
    musicEngine.playUnlockChime();
    await musicEngine.play();
    setIsMusicPlaying(true);

    if (guestProfile.isBrideVIP) {
      setView('vip');
    } else {
      setView('storybook');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLock = () => {
    setView('locker');
    setGuest(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleMusic = () => {
    const playing = musicEngine.toggle();
    setIsMusicPlaying(playing);
  };

  const handleVolumeChange = (val) => {
    setVolume(val);
    musicEngine.setVolume(val);
  };

  return (
    <div className="relative min-h-screen bg-[#120408] text-[#FAF3E0]">
      {/* Persistent Interactive 3D Three.js Lantern & Stardust Universe */}
      <RoyalThreeScene mood={view === 'vip' ? 'vip' : 'royal'} />

      {/* Subtle Ambient Radial Vignette */}
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top,rgba(130,18,45,0.28),transparent_65%),radial-gradient(ellipse_at_bottom,rgba(18,4,8,0.92),transparent_75%)]"
        aria-hidden="true"
      />

      <AnimatePresence mode="wait">
        {view === 'locker' && (
          <motion.main
            key="locker"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="relative z-10"
          >
            <AccessKeyLocker
              guestRegistry={guestRegistry}
              registryLoaded={registryLoaded}
              onUnlock={handleUnlock}
              onOpenAdmin={() => setView('admin')}
            />
          </motion.main>
        )}

        {view === 'admin' && (
          <motion.main
            key="admin"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="relative z-10"
          >
            <GuestKeyManager
              guestRegistry={guestRegistry}
              onRegistryUpdated={setGuestRegistry}
              onBackToLocker={() => setView('locker')}
            />
          </motion.main>
        )}

        {view === 'vip' && guest && (
          <motion.main
            key="vip"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10"
          >
            <BrideVipSanctuary
              onEnterStorybook={() => {
                setView('storybook');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onLock={handleLock}
            />
          </motion.main>
        )}

        {view === 'storybook' && guest && (
          <motion.main
            key="storybook"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10"
          >
            <WeddingStorybook
              guest={guest}
              onLock={handleLock}
              onOpenVipSanctuary={() => {
                setView('vip');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </motion.main>
        )}
      </AnimatePresence>

      {/* Floating Royal Background Music Controller */}
      {view !== 'admin' && (
        <MusicController
          isPlaying={isMusicPlaying}
          onToggle={handleToggleMusic}
          volume={volume}
          onVolumeChange={handleVolumeChange}
          hasMobileBottomNav={view === 'storybook'}
        />
      )}
    </div>
  );
}
