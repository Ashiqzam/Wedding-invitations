import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  KeyRound,
  Plus,
  Trash2,
  Download,
  Copy,
  Check,
  Users,
  Sparkles,
  ArrowLeft,
  ShieldCheck,
  Share2,
  Heart,
  Wand2,
} from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import {
  buildGuestsJsonFileContent,
  normalizeGuest,
  saveLocalCustomGuests,
} from '../utils/guestRegistry';
import { RoyalCorners } from './AlponaDecor';

/**
 * GuestKeyManager
 * ---------------
 * Private Backend Guest Pass Key Studio for MD Ashiquzzaman (`?admin=1`, PIN: 2201).
 * Lets you:
 * - Add individual guests + toggle "With Family" + pick ceremonies + set custom pass keys
 * - Immediately test any new pass key live in your browser
 * - Copy 1-tap personalized WhatsApp invitation message + direct `?key=...` link
 * - Export/Download updated `guests.json` to drop directly into `public/data/guests.json` on GitHub!
 */
export default function GuestKeyManager({ guestRegistry, onRegistryUpdated, onBackToLocker }) {
  const [unlockedAdmin, setUnlockedAdmin] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const [guestsList, setGuestsList] = useState(() => Object.values(guestRegistry));
  const [copiedId, setCopiedId] = useState('');
  const [jsonCopied, setJsonCopied] = useState(false);

  // New Guest Form State
  const [guestName, setGuestName] = useState('');
  const [withFamily, setWithFamily] = useState(true);
  const [familyLabel, setFamilyLabel] = useState('& Beloved Family');
  const [passKey, setPassKey] = useState('');
  const [badge, setBadge] = useState('Honored Family Guest');
  const [seats, setSeats] = useState(4);
  const [invitedEvents, setInvitedEvents] = useState(['holud', 'nikah', 'walima']);
  const [personalNote, setPersonalNote] = useState(
    'Assalamu Alaikum! With the blessings of Almighty Allah, we warmly invite you along with your beloved family to grace our Nikah & wedding celebrations on 22 January.'
  );

  const baseSiteUrl = useMemo(() => {
    const { origin, pathname } = window.location;
    return `${origin}${pathname}`;
  }, []);

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (pinInput.trim() === WEDDING_CONFIG.locker.adminPin) {
      setUnlockedAdmin(true);
      setPinError('');
    } else {
      setPinError('Incorrect Groom Admin PIN. (Default PIN: 2201)');
    }
  };

  const generateKeyFromName = () => {
    const clean = guestName
      .replace(/[^a-zA-Z0-9\s]/g, '')
      .trim()
      .split(/\s+/)[0]
      ?.toUpperCase()
      .slice(0, 6);
    const prefix = clean && clean.length >= 3 ? clean : 'GUEST';
    const rand = Math.floor(10 + Math.random() * 89);
    setPassKey(`${prefix}-${rand}`);
  };

  const toggleEvent = (eventId) => {
    setInvitedEvents((prev) =>
      prev.includes(eventId)
        ? prev.length > 1
          ? prev.filter((id) => id !== eventId)
          : prev
        : [...prev, eventId]
    );
  };

  const syncList = (nextList) => {
    setGuestsList(nextList);
    saveLocalCustomGuests(nextList);
    const map = {};
    nextList.forEach((g) => {
      map[g.passKey] = g;
    });
    onRegistryUpdated(map);
  };

  const handleAddGuest = (e) => {
    e.preventDefault();
    if (!guestName.trim() || !passKey.trim()) return;

    const normalized = normalizeGuest(passKey, {
      passKey,
      guestName,
      withFamily,
      familyLabel: withFamily ? familyLabel : '',
      badge,
      seats,
      invitedEvents,
      personalNote,
      isBrideVIP: false,
    });

    const filtered = guestsList.filter((g) => g.passKey !== normalized.passKey);
    const nextList = [normalized, ...filtered];
    syncList(nextList);

    // Reset quick inputs for adding next guest smoothly
    setGuestName('');
    setPassKey('');
  };

  const handleDeleteGuest = (keyToDelete) => {
    if (keyToDelete === 'MY-QUEEN' || keyToDelete === 'FOREVER-US') return;
    const nextList = guestsList.filter((g) => g.passKey !== keyToDelete);
    syncList(nextList);
  };

  const handleDownloadJson = () => {
    const content = buildGuestsJsonFileContent(guestsList);
    const blob = new Blob([content], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'guests.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyJson = async () => {
    const content = buildGuestsJsonFileContent(guestsList);
    try {
      await navigator.clipboard.writeText(content);
      setJsonCopied(true);
      window.setTimeout(() => setJsonCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  const handleCopyWhatsAppInvite = async (g) => {
    const inviteLink = `${baseSiteUrl}?key=${encodeURIComponent(g.passKey)}`;
    const greeting = g.displayGreetingName;
    const message = `Assalamu Alaikum ${greeting},\n\nBismillahir Rahmanir Rahim.\nWith the blessings of Almighty Allah, you are warmly invited to the Royal Nikah & Wedding Celebration of *MD Ashiquzzaman & Deepa Monalisa* on *22 January*.\n\nOpen your personal animated invitation here:\n${inviteLink}\n\nYour Personal Access Key: *${g.passKey}*\nReserved Seats: ${g.seats}\n\nWe eagerly await your presence and heartfelt du'as!`;

    try {
      await navigator.clipboard.writeText(message);
      setCopiedId(g.passKey);
      window.setTimeout(() => setCopiedId(''), 2200);
    } catch {
      // ignore
    }
  };

  if (!unlockedAdmin) {
    return (
      <div className="relative z-20 flex min-h-screen items-center justify-center px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="royal-glass relative w-full max-w-md rounded-3xl p-7 sm:p-9 text-center"
        >
          <RoyalCorners />
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#F5E1A4]">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <h1 className="mt-4 font-[family-name:var(--font-display)] text-2xl text-gold-gradient">
            Guest Pass Key Manager
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-[#FAF3E0]/75">
            Enter your Groom Admin PIN to create individual guest &amp; family pass keys and export{' '}
            <code className="text-[#F5E1A4]">public/data/guests.json</code>.
          </p>

          <form onSubmit={handleAdminLogin} className="mt-6 space-y-4">
            <input
              type="password"
              inputMode="numeric"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Enter Admin PIN (default: 2201)"
              className="w-full rounded-2xl border border-[#D4AF37]/40 bg-[#120408]/80 px-4 py-3.5 text-center font-mono text-base tracking-[0.28em] text-[#FFF4CF] focus:border-[#F5E1A4] focus:outline-none"
            />
            {pinError && <p className="text-xs text-[#FF8BA7]">{pinError}</p>}
            <button
              type="submit"
              className="w-full rounded-2xl bg-gradient-to-r from-[#A87E21] via-[#F2D57E] to-[#B08425] py-3.5 text-xs font-bold tracking-[0.18em] uppercase text-[#1A050A] shadow-lg cursor-pointer"
            >
              Open Guest Registry Studio
            </button>
          </form>

          <button
            type="button"
            onClick={onBackToLocker}
            className="mt-5 inline-flex items-center gap-1.5 text-xs text-[#F5E1A4]/75 hover:text-[#FFF0B8] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Wedding Seal</span>
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative z-20 min-h-screen px-4 py-6 sm:px-6 lg:px-8 pb-24">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Top Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <button
              type="button"
              onClick={onBackToLocker}
              className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wider uppercase text-[#F5E1A4]/80 hover:text-white cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Return to Royal Seal</span>
            </button>
            <h1 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl text-gold-gradient">
              Backend Guest Pass Key Studio
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-[#FAF3E0]/75">
              Create individual pass keys for every guest &amp; family, then download{' '}
              <code className="rounded bg-[#D4AF37]/15 px-1.5 py-0.5 text-[#F5E1A4]">
                public/data/guests.json
              </code>{' '}
              and upload/push to GitHub!
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleCopyJson}
              className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/45 bg-[#24060F]/80 px-4 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#F5E1A4] hover:border-[#FFF0B8] cursor-pointer"
            >
              {jsonCopied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              <span>{jsonCopied ? 'JSON Copied!' : 'Copy guests.json'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadJson}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#A87E21] via-[#F2D57E] to-[#B08425] px-4 py-2.5 text-xs font-bold tracking-wider uppercase text-[#1A050A] shadow-lg cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>Download guests.json</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Add New Individual Guest Form */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleAddGuest}
              className="royal-glass relative space-y-4 rounded-3xl p-5 sm:p-7"
            >
              <RoyalCorners />
              <div className="flex items-center gap-2 text-[#FFF0B8]">
                <Plus className="h-5 w-5 text-[#D4AF37]" />
                <h2 className="font-[family-name:var(--font-display)] text-lg">
                  Add Individual Guest Key
                </h2>
              </div>

              <div>
                <label className="text-[11px] font-semibold tracking-wider uppercase text-[#D4AF37]">
                  Guest Individual Name *
                </label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. Mr. Tariqul Islam"
                  className="mt-1 w-full rounded-xl border border-[#D4AF37]/35 bg-[#120408]/80 px-3.5 py-2.5 text-base sm:text-sm text-[#FFF6E0] focus:border-[#F5E1A4] focus:outline-none"
                />
              </div>

              {/* With Family Toggle */}
              <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#19050B]/70 p-3.5 space-y-2.5">
                <label className="flex items-center justify-between gap-2 cursor-pointer">
                  <span className="flex items-center gap-2 text-xs font-semibold text-[#FFF0B8]">
                    <Users className="h-4 w-4 text-[#D4AF37]" />
                    Invite With Their Family?
                  </span>
                  <input
                    type="checkbox"
                    checked={withFamily}
                    onChange={(e) => setWithFamily(e.target.checked)}
                    className="h-4 w-4 accent-[#D4AF37]"
                  />
                </label>
                {withFamily && (
                  <input
                    type="text"
                    value={familyLabel}
                    onChange={(e) => setFamilyLabel(e.target.value)}
                    placeholder="& Beloved Family"
                    className="w-full rounded-lg border border-[#D4AF37]/30 bg-[#120408]/80 px-3 py-2 text-sm text-[#FFF6E0]"
                  />
                )}
              </div>

              {/* Pass Key + Auto Generator */}
              <div>
                <label className="text-[11px] font-semibold tracking-wider uppercase text-[#D4AF37]">
                  Unique Access Pass Key *
                </label>
                <div className="mt-1 flex gap-2">
                  <input
                    type="text"
                    required
                    value={passKey}
                    onChange={(e) => setPassKey(e.target.value.toUpperCase())}
                    placeholder="e.g. TARIQ-22"
                    className="flex-1 rounded-xl border border-[#D4AF37]/35 bg-[#120408]/80 px-3.5 py-2.5 font-mono text-base sm:text-sm tracking-widest text-[#FFF0B8] focus:border-[#F5E1A4] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={generateKeyFromName}
                    className="inline-flex items-center gap-1 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-3 text-xs font-semibold text-[#F5E1A4] hover:bg-[#D4AF37]/25 cursor-pointer"
                    title="Auto-generate pass key"
                  >
                    <Wand2 className="h-3.5 w-3.5" />
                    <span>Auto</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold tracking-wider uppercase text-[#D4AF37]">
                    Relation / VIP Badge
                  </label>
                  <input
                    type="text"
                    value={badge}
                    onChange={(e) => setBadge(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#D4AF37]/35 bg-[#120408]/80 px-3 py-2.5 text-sm text-[#FFF6E0]"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold tracking-wider uppercase text-[#D4AF37]">
                    Reserved Seats
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={seats}
                    onChange={(e) => setSeats(parseInt(e.target.value, 10) || 1)}
                    className="mt-1 w-full rounded-xl border border-[#D4AF37]/35 bg-[#120408]/80 px-3 py-2.5 text-sm text-[#FFF6E0]"
                  />
                </div>
              </div>

              {/* Event Checkboxes */}
              <div>
                <label className="text-[11px] font-semibold tracking-wider uppercase text-[#D4AF37]">
                  Invited Ceremonies
                </label>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  {[
                    { id: 'holud', label: 'Mehendi & Holud (21 Jan)' },
                    { id: 'nikah', label: 'Nikah Ceremony (22 Jan)' },
                    { id: 'walima', label: 'Grand Walima (23 Jan)' },
                  ].map((ev) => {
                    const checked = invitedEvents.includes(ev.id);
                    return (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => toggleEvent(ev.id)}
                        className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-all cursor-pointer ${
                          checked
                            ? 'border-[#F5E1A4] bg-[#D4AF37]/25 text-[#FFF0B8]'
                            : 'border-[#D4AF37]/25 bg-[#140409]/70 text-[#FAF3E0]/55'
                        }`}
                      >
                        {checked ? '✓ ' : '+ '}
                        {ev.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-[11px] font-semibold tracking-wider uppercase text-[#D4AF37]">
                  Personal Welcome Message
                </label>
                <textarea
                  rows={2}
                  value={personalNote}
                  onChange={(e) => setPersonalNote(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#D4AF37]/35 bg-[#120408]/80 px-3.5 py-2 text-sm text-[#FFF6E0]"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#A87E21] via-[#F2D57E] to-[#B08425] py-3.5 text-xs font-bold tracking-[0.16em] uppercase text-[#1A050A] shadow-lg cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                <span>Add Guest &amp; Activate Key</span>
              </button>
            </form>
          </div>

          {/* Right: Active Guest Registry List */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-[family-name:var(--font-display)] text-lg text-[#FFF0B8]">
                Registered Individual Pass Keys ({guestsList.length})
              </h2>
            </div>

            <div className="space-y-3">
              {guestsList.map((g) => (
                <div
                  key={g.passKey}
                  className="royal-glass rounded-2xl p-4 sm:p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-lg border border-[#F5E1A4]/45 bg-[#D4AF37]/15 px-2.5 py-1 font-mono text-xs font-bold tracking-widest text-[#FFF0B8]">
                        {g.isBrideVIP ? (
                          <Heart className="h-3 w-3 fill-[#FF85A2] text-[#FF85A2]" />
                        ) : (
                          <KeyRound className="h-3 w-3 text-[#D4AF37]" />
                        )}
                        {g.passKey}
                      </span>
                      <span className="rounded-full bg-[#3A0A18] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#F5E1A4]">
                        {g.seats} Seats
                      </span>
                      <span className="text-[11px] text-[#FAF3E0]/65">
                        {g.invitedEvents.join(' • ').toUpperCase()}
                      </span>
                    </div>

                    <p className="font-[family-name:var(--font-serif)] text-xl font-semibold text-[#FFF8E7]">
                      {g.displayGreetingName}
                    </p>
                    <p className="text-xs text-[#D4AF37]">{g.badge}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopyWhatsAppInvite(g)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-3 py-2 text-[11px] font-semibold text-[#FFF0B8] hover:bg-[#D4AF37]/30 transition-colors cursor-pointer"
                    >
                      {copiedId === g.passKey ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span>Invite Copied!</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="h-3.5 w-3.5" />
                          <span>Copy Invite</span>
                        </>
                      )}
                    </button>

                    {!g.isBrideVIP && (
                      <button
                        type="button"
                        onClick={() => handleDeleteGuest(g.passKey)}
                        className="rounded-xl border border-[#FF8BA7]/30 bg-[#3B0816]/70 p-2 text-[#FF8BA7] hover:bg-[#5E0E24] transition-colors cursor-pointer"
                        title="Remove guest"
                        aria-label={`Remove ${g.guestName}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
