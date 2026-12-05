import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  Heart,
  Crown,
  Lock,
  ExternalLink,
  CheckCircle2,
  Send,
  Compass,
  Shirt,
  Ticket,
  Download,
  Phone,
  ChevronRight,
  Users,
  BookOpen,
  Home,
} from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { CHARACTER_ASSETS } from '../assets/characters';
import TiltCard3D from './TiltCard3D';
import CharacterGuideBubble from './CharacterGuideBubble';
import { AlponaLotusCrest, RoyalCorners, RoyalDivider } from './AlponaDecor';

const CHAPTER_NAV = [
  { id: 'welcome', label: 'Welcome', shortLabel: 'Home', icon: Home },
  { id: 'story', label: 'Our Story', shortLabel: 'Story', icon: BookOpen },
  { id: 'ceremonies', label: 'Ceremonies', shortLabel: 'Events', icon: Calendar },
  { id: 'venue-tour', label: 'Venues', shortLabel: 'Venues', icon: MapPin },
  { id: 'golden-pass', label: 'Your Pass', shortLabel: 'Pass', icon: Ticket },
  { id: 'rsvp', label: 'RSVP', shortLabel: 'RSVP', icon: Heart },
];

function useCountdown(targetISO) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const update = () => {
      const diff = Math.max(0, new Date(targetISO).getTime() - Date.now());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [targetISO]);

  return timeLeft;
}

export default function WeddingStorybook({ guest, onLock, onOpenVipSanctuary }) {
  const { couple, events, storyChapters, venueGuide, rsvp } = WEDDING_CONFIG;
  const countdown = useCountdown(couple.weddingDateISO);

  // Filter ceremonies strictly to what this individual guest's pass key unlocks
  const invitedEvents = useMemo(() => {
    const allowed = guest?.invitedEvents || events.map((e) => e.id);
    const filtered = events.filter((ev) => allowed.includes(ev.id));
    return filtered.length > 0 ? filtered : events;
  }, [guest, events]);

  const [activeNavId, setActiveNavId] = useState('welcome');
  const [activeVenueId, setActiveVenueId] = useState(invitedEvents[0]?.id || events[0].id);
  const activeVenueEvent =
    invitedEvents.find((e) => e.id === activeVenueId) || invitedEvents[0];

  // Interactive Floating 3D Couple Tour Guide state (closed by default on mobile phones for clean reading, open on desktop)
  const [tourStep, setTourStep] = useState(0);
  const [tourOpen, setTourOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  // RSVP & Live Blessings Wall state
  const [blessings, setBlessings] = useState(() => {
    try {
      const saved = localStorage.getItem('ashiq_deepa_wedding_blessings_v1');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return rsvp.initialBlessings;
  });

  const [rsvpName, setRsvpName] = useState(guest?.displayGreetingName || guest?.guestName || '');
  const [rsvpAttendance, setRsvpAttendance] = useState('attending');
  const [rsvpSeats, setRsvpSeats] = useState(guest?.seats || 2);
  const [rsvpMessage, setRsvpMessage] = useState('');
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  // Track active section smoothly for mobile bottom nav highlight
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 220;
      for (let i = CHAPTER_NAV.length - 1; i >= 0; i -= 1) {
        const sec = document.getElementById(CHAPTER_NAV[i].id);
        if (sec && sec.offsetTop <= scrollPos) {
          setActiveNavId(CHAPTER_NAV[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const tourStops = [
    {
      sectionId: 'story',
      speaker: 'groom',
      text: `Assalamu Alaikum ${guest.displayGreetingName}! Let us walk you through our blessed story.`,
      cta: 'Visit Our Story',
    },
    {
      sectionId: 'ceremonies',
      speaker: 'bride',
      text: `Let me show you the ${invitedEvents.length} royal celebration${invitedEvents.length > 1 ? 's' : ''} reserved for you${guest.withFamily ? ' & your family' : ''}!`,
      cta: 'See Ceremonies',
    },
    {
      sectionId: 'venue-tour',
      speaker: 'groom',
      text: 'Explore our royal venues, 22 January Nikah timing, and 1-tap Google Maps directions.',
      cta: 'Tour Venues',
    },
    {
      sectionId: 'golden-pass',
      speaker: 'bride',
      text: 'See your personalized 3D Golden Royal Pass with your individual name & reserved seats!',
      cta: 'View Your Pass',
    },
    {
      sectionId: 'rsvp',
      speaker: 'groom',
      text: 'Leave your heartfelt du’as on our Wishes Wall and confirm your family seats!',
      cta: 'Send Du’as & RSVP',
    },
  ];

  const currentTour = tourStops[tourStep % tourStops.length];

  const jumpToSection = (id) => {
    setActiveNavId(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleTourAdvance = () => {
    jumpToSection(currentTour.sectionId);
    setTourStep((s) => (s + 1) % tourStops.length);
    if (window.innerWidth < 768) {
      setTourOpen(false);
    }
  };

  // Download authentic .ics Calendar Invite with exact January 21/22/23 dates
  const handleDownloadCalendar = (ev) => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//MD Ashiquzzaman & Deepa Monalisa Royal Wedding//EN',
      'BEGIN:VEVENT',
      `SUMMARY:${couple.groomFullName} & ${couple.brideFullName} — ${ev.title}`,
      `LOCATION:${ev.venueName}, ${ev.venueAddress}`,
      `DESCRIPTION:Bismillahir Rahmanir Rahim. ${ev.date} | ${ev.time} | Dress Code: ${ev.dressCode}`,
      `DTSTART:${ev.icsStart || '20270122T130000Z'}`,
      `DTEND:${ev.icsEnd || '20270122T170000Z'}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Ashiquzzaman-Deepa-${ev.id}-22Jan.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleRsvpSubmit = (e) => {
    e.preventDefault();
    if (!rsvpName.trim()) return;

    if (rsvpMessage.trim()) {
      const newEntry = {
        id: `b-${Date.now()}`,
        author: rsvpName.trim(),
        relation: guest?.badge || 'Honored Guest',
        message: rsvpMessage.trim(),
      };
      const updated = [newEntry, ...blessings];
      setBlessings(updated);
      try {
        localStorage.setItem('ashiq_deepa_wedding_blessings_v1', JSON.stringify(updated));
      } catch {
        // ignore
      }
    }

    setRsvpSubmitted(true);
    confetti({
      particleCount: 85,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#D4AF37', '#FFF1C1', '#9E1B32', '#F59E0B'],
    });
  };

  const whatsappRsvpUrl = useMemo(() => {
    const statusText =
      rsvpAttendance === 'attending'
        ? `Insha'Allah Attending (${rsvpSeats} guest${rsvpSeats > 1 ? 's' : ''})`
        : 'Sending Warm Du’as From Afar';
    const text = `Assalamu Alaikum & Barakallahu Lakuma ${couple.groomFullName} & ${couple.brideFullName}!\n\nGuest: ${rsvpName || guest.displayGreetingName}\nPass Key: ${guest.keyCode}\nRSVP: ${statusText}\nDu'a / Message: ${rsvpMessage || 'May Allah bless your Nikah on 22 January with eternal love, peace, and barakah!'}`;
    return `https://wa.me/${rsvp.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }, [couple, guest, rsvp, rsvpAttendance, rsvpMessage, rsvpName, rsvpSeats]);

  return (
    <div className="relative z-10 min-h-screen pb-36 md:pb-28">
      {/* Sticky Luxury Top Header */}
      <header className="sticky top-0 z-40 border-b border-[#D4AF37]/20 bg-[#120408]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-3.5 py-2.5 sm:px-6 sm:py-3">
          <button
            type="button"
            onClick={() => jumpToSection('welcome')}
            className="flex items-center gap-2 sm:gap-2.5 cursor-pointer min-w-0"
          >
            <span className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-gradient-to-br from-[#5B0E1D] to-[#1A040A] font-[family-name:var(--font-script)] text-base sm:text-lg text-[#F5E1A4]">
              {couple.monogram}
            </span>
            <span className="truncate font-[family-name:var(--font-display)] text-xs sm:text-sm tracking-wider text-gold-gradient">
              {couple.groomFirstName} &amp; {couple.brideFirstName}
            </span>
          </button>

          {/* Desktop Navigation Pills */}
          <nav className="hidden md:flex items-center gap-1 rounded-full border border-[#D4AF37]/20 bg-[#1D060D]/70 p-1">
            {CHAPTER_NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpToSection(item.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wider uppercase transition-all cursor-pointer ${
                  activeNavId === item.id
                    ? 'bg-[#D4AF37]/25 text-[#FFF4CF]'
                    : 'text-[#FAF3E0]/80 hover:bg-[#D4AF37]/15 hover:text-[#FFF4CF]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {guest?.isBrideVIP && (
              <button
                type="button"
                onClick={onOpenVipSanctuary}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FF9EC6]/60 bg-[#6B0F2E]/80 px-2.5 sm:px-3.5 py-1.5 text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-[#FFD6E6] hover:bg-[#8C153D] transition-all cursor-pointer"
              >
                <Heart className="h-3.5 w-3.5 fill-[#FF85A2] text-[#FF85A2]" />
                <span>Secret Gift</span>
              </button>
            )}
            <button
              type="button"
              onClick={onLock}
              className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/30 bg-[#23060E]/85 px-2.5 sm:px-3 py-1.5 text-[10px] sm:text-[11px] font-medium tracking-wider uppercase text-[#F5E1A4]/90 hover:border-[#F5E1A4] transition-colors cursor-pointer"
              title="Lock & switch guest pass key"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>Lock</span>
            </button>
          </div>
        </div>
      </header>

      {/* ====================================================================
          CHAPTER 01: ROYAL MUSLIM WELCOME & INDIVIDUAL + FAMILY GREETING
      ==================================================================== */}
      <section id="welcome" className="mx-auto max-w-7xl px-4 pt-7 pb-12 sm:px-6 sm:pt-12 sm:pb-16">
        {/* Personalized Individual & Family Welcome Card */}
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-7 sm:mb-9 flex justify-center"
        >
          <div className="royal-glass-gold flex flex-col items-center gap-1.5 rounded-3xl sm:rounded-full px-5 py-3 sm:px-7 sm:py-2.5 text-center">
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm">
              <Crown className="h-4 w-4 text-[#F5E1A4] shrink-0" />
              <span className="text-[#FAF3E0]/85">Assalamu Alaikum,</span>
              <span className="font-bold text-[#FFF0B8]">{guest.displayGreetingName}</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 text-[10px] sm:text-[11px]">
              <span className="rounded-full bg-[#D4AF37]/20 px-2.5 py-0.5 font-semibold uppercase tracking-wider text-[#F5E1A4]">
                {guest.badge}
              </span>
              {guest.withFamily && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#F5E1A4]/35 bg-[#4A0C1D]/70 px-2.5 py-0.5 font-medium text-[#FFF4CF]">
                  <Users className="h-3 w-3 text-[#D4AF37]" />
                  Invited With Family • {guest.seats} Reserved Seats
                </span>
              )}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-10">
          {/* Left: Bismillah, Couple Names, Quranic Verse & Countdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:col-span-6 lg:text-left"
          >
            {/* Arabic Bismillah */}
            <div className="flex flex-col items-center lg:items-start">
              <p
                className="text-2xl sm:text-3xl text-[#FFF0B8] drop-shadow"
                style={{ fontFamily: "'Amiri', serif" }}
                dir="rtl"
              >
                {couple.bismillahArabic}
              </p>
              <div className="mt-2 flex items-center gap-2.5">
                <AlponaLotusCrest className="h-9 w-9 sm:h-11 sm:w-11 shrink-0" />
                <div className="text-left">
                  <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-[#D4AF37]">
                    {couple.bismillahEnglish}
                  </p>
                  <p className="font-[family-name:var(--font-serif)] text-sm sm:text-base italic text-[#FAF3E0]/75">
                    With the blessings of both our Muslim families
                  </p>
                </div>
              </div>
            </div>

            <h1 className="mt-5 sm:mt-6 font-[family-name:var(--font-display)] text-3xl sm:text-4xl xl:text-5xl font-bold leading-tight text-gold-gradient">
              {couple.groomFullName}
              <span className="my-1 block sm:my-0 sm:mx-2.5 sm:inline font-[family-name:var(--font-script)] text-4xl sm:text-5xl font-normal text-[#FFF1C1]">
                &amp;
              </span>
              {couple.brideFullName}
            </h1>

            <p className="mt-3 font-[family-name:var(--font-serif)] text-base sm:text-lg text-[#FAF3E0]/85">
              {couple.groomParents} <span className="text-[#D4AF37] mx-1">✦</span> {couple.brideParents}
            </p>

            {/* Quranic Verse Callout */}
            <blockquote className="mt-4 rounded-2xl border border-[#D4AF37]/25 bg-[#1B050B]/65 px-4 py-3.5 text-center lg:text-left">
              <p className="font-[family-name:var(--font-serif)] text-sm sm:text-base italic leading-relaxed text-[#F5E1A4]/90">
                {couple.quranVerse}
              </p>
              <footer className="mt-1 text-[10px] font-semibold tracking-[0.25em] uppercase text-[#D4AF37]">
                — {couple.quranReference}
              </footer>
            </blockquote>

            {/* Personal Note Addressed to This Specific Guest */}
            <div className="royal-glass mt-4 rounded-2xl p-4 sm:p-5 text-left">
              <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#D4AF37]">
                Personal Message For {guest.displayGreetingName}
              </p>
              <p className="mt-1.5 font-[family-name:var(--font-serif)] text-base sm:text-lg italic leading-relaxed text-[#FFF8E7]">
                &ldquo;{guest.personalNote}&rdquo;
              </p>
            </div>

            {/* Highlighted 22 January Date & City Strip */}
            <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs sm:text-sm">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#F5E1A4]/50 bg-[#3B0A17]/80 px-4 py-2 font-semibold text-[#FFF0B8]">
                <Calendar className="h-4 w-4 text-[#D4AF37]" />
                Nikah: {couple.nikahDateHighlight}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#2A0812]/70 px-4 py-2 text-[#F5E1A4]">
                <MapPin className="h-4 w-4 text-[#D4AF37]" />
                {couple.city}
              </span>
            </div>

            {/* Live Royal Countdown to 22 January */}
            <div className="mt-5 grid grid-cols-4 gap-2 sm:gap-3">
              {[
                { label: 'Days', value: countdown.days },
                { label: 'Hours', value: countdown.hours },
                { label: 'Mins', value: countdown.minutes },
                { label: 'Secs', value: countdown.seconds },
              ].map((unit) => (
                <div key={unit.label} className="royal-glass rounded-xl sm:rounded-2xl py-3 text-center">
                  <p className="font-[family-name:var(--font-display)] text-xl sm:text-3xl font-bold text-[#FFF0B8]">
                    {String(unit.value).padStart(2, '0')}
                  </p>
                  <p className="mt-0.5 text-[9px] sm:text-[10px] tracking-[0.18em] uppercase text-[#D4AF37]">
                    {unit.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
              <motion.button
                type="button"
                onClick={() => jumpToSection('ceremonies')}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#A87E21] via-[#F2D57E] to-[#B08425] px-6 py-3.5 text-xs sm:text-sm font-bold tracking-[0.15em] uppercase text-[#1A050A] shadow-[0_10px_30px_rgba(212,175,55,0.4)] cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                <span>Explore 22 Jan Celebrations</span>
              </motion.button>
              <button
                type="button"
                onClick={() => jumpToSection('golden-pass')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#2A0812]/65 px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.15em] uppercase text-[#F5E1A4] hover:border-[#FFF0B8] hover:bg-[#3F0B1B] transition-all cursor-pointer"
              >
                <Ticket className="h-4 w-4" />
                <span>Your Golden Family Pass</span>
              </button>
            </div>
          </motion.div>

          {/* Right: 3D Pixar Couple Hero Centerpiece inside Ornate Arch */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15 }}
            className="lg:col-span-6"
          >
            <TiltCard3D maxTilt={7}>
              <div className="royal-glass-gold relative mx-auto max-w-sm sm:max-w-md lg:max-w-lg overflow-hidden rounded-t-[9rem] sm:rounded-t-[11rem] rounded-b-[1.8rem] sm:rounded-b-[2rem] p-2.5 sm:p-3">
                <div className="relative overflow-hidden rounded-t-[8.4rem] sm:rounded-t-[10.4rem] rounded-b-[1.4rem] sm:rounded-b-[1.5rem] border border-[#F5E1A4]/35">
                  <img
                    src={CHARACTER_ASSETS.coupleHeroWelcome}
                    alt={`${couple.groomFullName} and ${couple.brideFullName} 3D Royal Wedding Characters`}
                    className="h-auto w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#120408] via-[#120408]/65 to-transparent px-4 pb-4 sm:px-6 sm:pb-5 pt-16 sm:pt-20 text-center">
                    <p className="font-[family-name:var(--font-script)] text-2xl sm:text-4xl text-[#FFF0B8]">
                      Welcome to Our Royal Nikah
                    </p>
                    <p className="mt-1 text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-[#F5E1A4]/90">
                      22 January • {couple.hashtag}
                    </p>
                  </div>
                </div>
              </div>
            </TiltCard3D>
          </motion.div>
        </div>
      </section>

      <RoyalDivider className="my-6 sm:my-8" />

      {/* ====================================================================
          CHAPTER 02: OUR STORY — 3D CHARACTER GUIDED TIMELINE
      ==================================================================== */}
      <section id="story" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="text-center">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-[#D4AF37]">
            Guided By {couple.groomFirstName} &amp; {couple.brideFirstName}
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-4xl lg:text-5xl font-bold text-gold-gradient">
            Our Blessed Story
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl font-[family-name:var(--font-serif)] text-lg sm:text-xl italic text-[#FAF3E0]/80">
            Follow our 3D animated hosts as they share the journey leading to our 22 January Nikah.
          </p>
        </div>

        <div className="relative mt-10 sm:mt-14 space-y-8 sm:space-y-10">
          <div
            className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#D4AF37]/50 to-transparent lg:block"
            aria-hidden="true"
          />

          {storyChapters.map((chapter, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65 }}
                className="grid grid-cols-1 items-center gap-5 sm:gap-6 lg:grid-cols-12"
              >
                <div className={`lg:col-span-6 ${isEven ? 'lg:pr-8' : 'lg:order-2 lg:pl-8'}`}>
                  <div className="royal-glass relative rounded-2xl sm:rounded-3xl p-5 sm:p-8">
                    <RoyalCorners />
                    <span className="inline-block rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-3 py-1 text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F5E1A4]">
                      {chapter.year}
                    </span>
                    <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl sm:text-3xl text-[#FFF0B8]">
                      {chapter.title}
                    </h3>
                    <p className="mt-2.5 font-[family-name:var(--font-serif)] text-base sm:text-lg leading-relaxed text-[#FAF3E0]/85">
                      {chapter.description}
                    </p>
                  </div>
                </div>

                <div className={`lg:col-span-6 ${isEven ? 'lg:pl-8' : 'lg:order-1 lg:pr-8'}`}>
                  <CharacterGuideBubble
                    speaker={chapter.speaker}
                    message={chapter.speakerLine}
                    label={`${chapter.year} Narration`}
                    align={isEven ? 'left' : 'right'}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      <RoyalDivider className="my-6 sm:my-8" />

      {/* ====================================================================
          CHAPTER 03: MUSLIM WEDDING CEREMONIES (FILTERED BY PASS KEY)
      ==================================================================== */}
      <section id="ceremonies" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="text-center">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.26em] uppercase text-[#D4AF37]">
            Personally Reserved For {guest.displayGreetingName}
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-4xl lg:text-5xl font-bold text-gold-gradient">
            The Royal Celebrations
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl font-[family-name:var(--font-serif)] text-lg sm:text-xl italic text-[#FAF3E0]/80">
            Your individual access key unlocks {invitedEvents.length} royal celebration
            {invitedEvents.length > 1 ? 's' : ''} — we eagerly await your presence
            {guest.withFamily ? ' along with your beloved family' : ''}.
          </p>
        </div>

        <div className="mt-10 sm:mt-14 space-y-8 sm:space-y-12">
          {invitedEvents.map((ev, index) => (
            <motion.article
              key={ev.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7 }}
              className="royal-glass relative overflow-hidden rounded-[1.8rem] sm:rounded-[2.2rem] p-5 sm:p-8 lg:p-10"
            >
              <RoyalCorners />
              <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12">
                {/* 3D Animated Ceremony Scene */}
                <div className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <TiltCard3D maxTilt={6}>
                    <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#D4AF37]/40 shadow-2xl">
                      <img
                        src={ev.sceneImage}
                        alt={ev.title}
                        className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                      />
                      <div className="absolute left-3 top-3 sm:left-4 sm:top-4 rounded-full border border-[#F5E1A4]/50 bg-[#120408]/80 px-3 py-1 text-[10px] sm:text-xs font-bold tracking-[0.22em] uppercase text-[#FFF0B8] backdrop-blur-md">
                        Event {ev.chapterNumber}
                      </div>
                    </div>
                  </TiltCard3D>
                </div>

                {/* Ceremony Details & 3D Host Dialogue */}
                <div className={`space-y-4 sm:space-y-5 lg:col-span-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div>
                    <p className="text-xs sm:text-sm font-medium tracking-wide text-[#F5E1A4]/85">
                      {ev.bengaliSubtitle}
                    </p>
                    <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold text-gold-gradient">
                      {ev.title}
                    </h3>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-1 gap-2.5 sm:gap-3 sm:grid-cols-2">
                    <div className="flex items-start gap-3 rounded-2xl border border-[#D4AF37]/25 bg-[#19050B]/70 p-3.5">
                      <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                      <div>
                        <p className="text-[10px] tracking-[0.2em] uppercase text-[#D4AF37]">Date</p>
                        <p className="text-sm font-medium text-[#FFF6E0]">{ev.date}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 rounded-2xl border border-[#D4AF37]/25 bg-[#19050B]/70 p-3.5">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                      <div>
                        <p className="text-[10px] tracking-[0.2em] uppercase text-[#D4AF37]">Time</p>
                        <p className="text-sm font-medium text-[#FFF6E0]">{ev.time}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 rounded-2xl border border-[#D4AF37]/25 bg-[#19050B]/70 p-3.5 sm:col-span-2">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                      <div>
                        <p className="text-[10px] tracking-[0.2em] uppercase text-[#D4AF37]">Royal Venue</p>
                        <p className="text-sm font-semibold text-[#FFF6E0]">{ev.venueName}</p>
                        <p className="text-xs text-[#FAF3E0]/70">{ev.venueAddress}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 rounded-2xl border border-[#D4AF37]/25 bg-[#19050B]/70 p-3.5 sm:col-span-2">
                      <Shirt className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                      <div>
                        <p className="text-[10px] tracking-[0.2em] uppercase text-[#D4AF37]">Dress Palette</p>
                        <p className="text-sm font-medium text-[#FFF6E0]">{ev.dressCode}</p>
                      </div>
                    </div>
                  </div>

                  {/* Event Highlights */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {ev.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs text-[#F5E1A4]"
                      >
                        ✦ {hl}
                      </span>
                    ))}
                  </div>

                  {/* Character Host Quote */}
                  <CharacterGuideBubble
                    speaker={ev.guideSpeaker}
                    message={ev.guideMessage}
                    label="Host Invitation"
                  />

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 pt-1">
                    <a
                      href={ev.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#A87E21] via-[#E6C364] to-[#B08425] px-5 py-3 text-xs font-bold tracking-[0.15em] uppercase text-[#1A050A] shadow-lg hover:brightness-110 transition-all"
                    >
                      <Compass className="h-4 w-4" />
                      <span>Navigate Venue</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleDownloadCalendar(ev)}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#23060E]/80 px-5 py-3 text-xs font-semibold tracking-[0.15em] uppercase text-[#F5E1A4] hover:border-[#FFF0B8] transition-all cursor-pointer"
                    >
                      <Download className="h-4 w-4" />
                      <span>Save to Calendar</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <RoyalDivider className="my-6 sm:my-8" />

      {/* ====================================================================
          CHAPTER 04: INTERACTIVE ROYAL VENUE TOUR & HOSPITALITY
      ==================================================================== */}
      <section id="venue-tour" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="text-center">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-[#D4AF37]">
            3D Guided Destination Showcase
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-4xl lg:text-5xl font-bold text-gold-gradient">
            {venueGuide.headline}
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl font-[family-name:var(--font-serif)] text-lg sm:text-xl italic text-[#FAF3E0]/80">
            {venueGuide.subheadline}
          </p>
        </div>

        {invitedEvents.length > 1 && (
          <div className="mt-6 sm:mt-8 flex flex-wrap justify-center gap-2">
            {invitedEvents.map((ev) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => setActiveVenueId(ev.id)}
                className={`rounded-full px-4 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase transition-all cursor-pointer ${
                  activeVenueEvent.id === ev.id
                    ? 'bg-gradient-to-r from-[#A87E21] via-[#F2D57E] to-[#B08425] text-[#1A050A] shadow-lg'
                    : 'border border-[#D4AF37]/35 bg-[#23060E]/70 text-[#F5E1A4] hover:border-[#F5E1A4]'
                }`}
              >
                {ev.title}
              </button>
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={activeVenueEvent.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="royal-glass relative mt-6 sm:mt-8 overflow-hidden rounded-[1.8rem] sm:rounded-[2rem] p-5 sm:p-9"
          >
            <RoyalCorners />
            <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <TiltCard3D maxTilt={5}>
                  <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#D4AF37]/40">
                    <img
                      src={CHARACTER_ASSETS.couplePalaceVenue}
                      alt="Royal Palace Venue Guided by MD Ashiquzzaman & Deepa Monalisa"
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#120408] via-[#120408]/65 to-transparent p-4 sm:p-5 pt-12">
                      <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-[#F5E1A4]">
                        {activeVenueEvent.date} • {activeVenueEvent.time}
                      </p>
                      <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg sm:text-2xl text-[#FFF3CE]">
                        {activeVenueEvent.venueName}
                      </h3>
                    </div>
                  </div>
                </TiltCard3D>
              </div>

              <div className="space-y-4 lg:col-span-5">
                <div className="space-y-3">
                  <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#1A050C]/75 p-4">
                    <p className="text-[10px] tracking-[0.22em] uppercase text-[#D4AF37]">Address</p>
                    <p className="mt-1 text-base font-semibold text-[#FFF6E0]">
                      {activeVenueEvent.venueName}
                    </p>
                    <p className="text-xs sm:text-sm text-[#FAF3E0]/75">{activeVenueEvent.venueAddress}</p>
                  </div>

                  <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#1A050C]/75 p-4">
                    <p className="text-[10px] tracking-[0.22em] uppercase text-[#D4AF37]">
                      Valet &amp; Family Arrival
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-[#FAF3E0]/85">
                      {venueGuide.primaryVenue.parkingInfo}
                    </p>
                  </div>

                  <div className="flex items-center justify-between rounded-2xl border border-[#D4AF37]/25 bg-[#1A050C]/75 p-4">
                    <div>
                      <p className="text-[10px] tracking-[0.22em] uppercase text-[#D4AF37]">
                        {venueGuide.primaryVenue.hospitalityName}
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#FFF6E0]">
                        {venueGuide.primaryVenue.hospitalityPhone}
                      </p>
                    </div>
                    <Phone className="h-5 w-5 text-[#D4AF37]" />
                  </div>
                </div>

                <a
                  href={activeVenueEvent.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#A87E21] via-[#F2D57E] to-[#B08425] px-5 py-3.5 text-xs font-bold tracking-[0.16em] uppercase text-[#1A050A] shadow-lg hover:brightness-110 transition-all"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Open Directions in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      <RoyalDivider className="my-6 sm:my-8" />

      {/* ====================================================================
          CHAPTER 05: PERSONALIZED 3D GOLDEN ROYAL PASS (INDIVIDUAL + FAMILY)
      ==================================================================== */}
      <section id="golden-pass" className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="text-center">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-[#D4AF37]">
            Verified Individual Pass Key Credential
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-4xl font-bold text-gold-gradient">
            Your Personal Golden Royal Pass
          </h2>
          <p className="mt-2 font-[family-name:var(--font-serif)] text-base sm:text-lg italic text-[#FAF3E0]/80">
            Save or screenshot this golden pass to present at the royal welcome gate.
          </p>
        </div>

        <div className="mt-8 sm:mt-10">
          <TiltCard3D maxTilt={10}>
            <div className="relative overflow-hidden rounded-[1.8rem] sm:rounded-[2rem] border-2 border-[#F5E1A4]/65 bg-gradient-to-br from-[#470B19] via-[#26060F] to-[#140308] p-5 sm:p-10 shadow-[0_30px_80px_rgba(0,0,0,0.75)]">
              <RoyalCorners />
              <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#D4AF37]/20 blur-3xl" />

              <div className="flex flex-col justify-between gap-4 sm:gap-6 border-b border-[#D4AF37]/30 pb-5 sm:pb-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.28em] uppercase text-[#D4AF37]">
                    Official Nikah &amp; Wedding Pass • 22 January
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl sm:text-3xl text-gold-gradient">
                    {couple.groomFullName} &amp; {couple.brideFullName}
                  </h3>
                </div>
                <div className="self-start sm:self-auto rounded-2xl border border-[#F5E1A4]/45 bg-[#120408]/75 px-4 py-2 text-center">
                  <p className="text-[9px] tracking-[0.25em] uppercase text-[#D4AF37]">Pass Key</p>
                  <p className="font-mono text-sm sm:text-base font-bold tracking-[0.2em] text-[#FFF0B8]">
                    {guest.keyCode}
                  </p>
                </div>
              </div>

              <div className="mt-5 sm:mt-6 grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <p className="text-[10px] tracking-[0.25em] uppercase text-[#D4AF37]">
                    Cordially Inviting
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-serif)] text-2xl sm:text-3xl font-semibold text-[#FFF8E7]">
                    {guest.displayGreetingName}
                  </p>
                  <p className="mt-1 text-xs font-medium tracking-wider uppercase text-[#F5E1A4]/85">
                    {guest.badge}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.25em] uppercase text-[#D4AF37]">
                    Reserved Seats
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-display)] text-3xl font-bold text-[#FFF0B8]">
                    {String(guest.seats).padStart(2, '0')}
                  </p>
                  <p className="text-xs text-[#FAF3E0]/70">
                    {guest.withFamily ? 'Individual & Family' : 'Reserved Guest Seats'}
                  </p>
                </div>
              </div>

              <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-dashed border-[#D4AF37]/35 pt-5">
                <div className="flex flex-wrap gap-2">
                  {invitedEvents.map((ev) => (
                    <span
                      key={ev.id}
                      className="rounded-full border border-[#F5E1A4]/40 bg-[#D4AF37]/15 px-3 py-1 text-[11px] font-semibold text-[#FFF0B8]"
                    >
                      ✓ {ev.title}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#F5E1A4]/50 bg-[#D4AF37]/20 px-4 py-2 text-xs font-semibold tracking-wider uppercase text-[#FFF0B8] hover:bg-[#D4AF37]/35 transition-colors cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Print / Save PDF</span>
                </button>
              </div>
            </div>
          </TiltCard3D>
        </div>
      </section>

      <RoyalDivider className="my-6 sm:my-8" />

      {/* ====================================================================
          CHAPTER 06: DU'AS, WISHES WALL & STATIC RSVP
      ==================================================================== */}
      <section id="rsvp" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="text-center">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-[#D4AF37]">
            Confirm Your Royal Presence
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-4xl lg:text-5xl font-bold text-gold-gradient">
            RSVP &amp; Du&apos;as Wall
          </h2>
        </div>

        <div className="mt-9 sm:mt-12 grid grid-cols-1 gap-7 lg:grid-cols-12">
          {/* RSVP Form */}
          <div className="lg:col-span-6">
            <div className="royal-glass relative rounded-[1.8rem] sm:rounded-[2rem] p-5 sm:p-8">
              <RoyalCorners />

              {!rsvpSubmitted ? (
                <form onSubmit={handleRsvpSubmit} className="space-y-4">
                  <h3 className="font-[family-name:var(--font-display)] text-lg sm:text-xl text-[#FFF0B8]">
                    Confirm Seats &amp; Share Your Du&apos;a
                  </h3>

                  <div>
                    <label className="text-[11px] font-medium tracking-wider uppercase text-[#D4AF37]">
                      Your Name / Family Name
                    </label>
                    <input
                      type="text"
                      required
                      value={rsvpName}
                      onChange={(e) => setRsvpName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#D4AF37]/35 bg-[#120408]/75 px-4 py-3 text-base sm:text-sm text-[#FFF6E0] focus:border-[#F5E1A4] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                    <button
                      type="button"
                      onClick={() => setRsvpAttendance('attending')}
                      className={`rounded-xl border px-3 py-3 text-[11px] sm:text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                        rsvpAttendance === 'attending'
                          ? 'border-[#F5E1A4] bg-[#D4AF37]/25 text-[#FFF0B8]'
                          : 'border-[#D4AF37]/25 bg-[#150409]/60 text-[#FAF3E0]/70'
                      }`}
                    >
                      ✦ Insha&apos;Allah Attending
                    </button>
                    <button
                      type="button"
                      onClick={() => setRsvpAttendance('blessing')}
                      className={`rounded-xl border px-3 py-3 text-[11px] sm:text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                        rsvpAttendance === 'blessing'
                          ? 'border-[#F5E1A4] bg-[#D4AF37]/25 text-[#FFF0B8]'
                          : 'border-[#D4AF37]/25 bg-[#150409]/60 text-[#FAF3E0]/70'
                      }`}
                    >
                      ♡ Sending Du&apos;as
                    </button>
                  </div>

                  {rsvpAttendance === 'attending' && (
                    <div>
                      <label className="text-[11px] font-medium tracking-wider uppercase text-[#D4AF37]">
                        Total Family Guests Attending (Up to {guest.seats} Reserved)
                      </label>
                      <input
                        type="number"
                        min="1"
                        max={Math.max(8, guest.seats)}
                        value={rsvpSeats}
                        onChange={(e) => setRsvpSeats(parseInt(e.target.value, 10) || 1)}
                        className="mt-1.5 w-full rounded-xl border border-[#D4AF37]/35 bg-[#120408]/75 px-4 py-3 text-base sm:text-sm text-[#FFF6E0] focus:border-[#F5E1A4] focus:outline-none"
                      />
                    </div>
                  )}

                  <div>
                    <label className="text-[11px] font-medium tracking-wider uppercase text-[#D4AF37]">
                      Your Du&apos;a for {couple.groomFirstName} &amp; {couple.brideFirstName}
                    </label>
                    <textarea
                      rows={3}
                      value={rsvpMessage}
                      onChange={(e) => setRsvpMessage(e.target.value)}
                      placeholder="Write a warm prayer or blessing for the couple..."
                      className="mt-1.5 w-full rounded-xl border border-[#D4AF37]/35 bg-[#120408]/75 px-4 py-3 text-base sm:text-sm text-[#FFF6E0] placeholder:text-[#FAF3E0]/35 focus:border-[#F5E1A4] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#A87E21] via-[#F2D57E] to-[#B08425] px-6 py-3.5 text-xs sm:text-sm font-bold tracking-[0.15em] uppercase text-[#1A050A] shadow-lg hover:brightness-110 transition-all cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>Post Du&apos;a &amp; Confirm RSVP</span>
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-7 text-center space-y-4"
                >
                  <CheckCircle2 className="mx-auto h-12 w-12 sm:h-14 sm:w-14 text-[#F5E1A4]" />
                  <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl text-gold-gradient">
                    JazakAllah Khair, {rsvpName}!
                  </h3>
                  <p className="font-[family-name:var(--font-serif)] text-base sm:text-lg italic text-[#FAF3E0]/85">
                    Your du&apos;a has been added to our Wishes Wall. Tap below to send your instant family confirmation directly via WhatsApp!
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
                    <a
                      href={whatsappRsvpUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#A87E21] via-[#F2D57E] to-[#B08425] px-6 py-3 text-xs font-bold tracking-[0.15em] uppercase text-[#1A050A] shadow-lg"
                    >
                      <Send className="h-4 w-4" />
                      <span>Confirm via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setRsvpSubmitted(false)}
                      className="rounded-full border border-[#D4AF37]/40 px-5 py-3 text-xs uppercase tracking-wider text-[#F5E1A4] cursor-pointer"
                    >
                      Edit Response
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          {/* Live Royal Wishes & Du'as Wall */}
          <div className="space-y-3.5 lg:col-span-6">
            <h3 className="font-[family-name:var(--font-display)] text-lg sm:text-xl text-[#FFF0B8]">
              Heartfelt Du&apos;as &amp; Blessings
            </h3>
            <div className="space-y-3 max-h-[440px] overflow-y-auto pr-1">
              {blessings.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="royal-glass rounded-2xl p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold text-sm sm:text-base text-[#FFF0B8]">{item.author}</p>
                    <span className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2.5 py-0.5 text-[10px] tracking-wider uppercase text-[#F5E1A4]">
                      {item.relation}
                    </span>
                  </div>
                  <p className="mt-2 font-[family-name:var(--font-serif)] text-base sm:text-lg italic text-[#FAF3E0]/85">
                    &ldquo;{item.message}&rdquo;
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto mt-8 max-w-4xl px-4 text-center">
        <RoyalDivider className="mb-5" />
        <p className="font-[family-name:var(--font-script)] text-3xl sm:text-4xl text-gold-gradient">
          {couple.groomFullName} &amp; {couple.brideFullName}
        </p>
        <p className="mt-2 text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[#FAF3E0]/65">
          Barakallahu Lakuma • 22 January • {couple.hashtag}
        </p>
      </footer>

      {/* ====================================================================
          FLOATING INTERACTIVE 3D COUPLE TOUR GUIDE (Works on Mobile & Desktop!)
      ==================================================================== */}
      <div className="fixed bottom-[4.75rem] left-3.5 md:bottom-5 md:left-5 z-40 flex items-end gap-2 max-w-[calc(100vw-8rem)] sm:max-w-xs">
        <button
          type="button"
          onClick={() => setTourOpen((o) => !o)}
          className="relative h-12 w-12 sm:h-14 sm:w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#F5E1A4] bg-[#24060E] shadow-[0_0_25px_rgba(212,175,55,0.5)] transition-transform hover:scale-105 cursor-pointer"
          aria-label="Toggle 3D Couple Tour Guide"
        >
          <img
            src={
              currentTour.speaker === 'groom'
                ? CHARACTER_ASSETS.groomGuide
                : CHARACTER_ASSETS.brideGuide
            }
            alt="3D Couple Tour Guide"
            className="h-full w-full object-cover"
          />
          <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#120408] bg-[#4ADE80]" />
        </button>

        <AnimatePresence>
          {tourOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.92 }}
              className="royal-glass-gold rounded-2xl rounded-bl-sm p-3 sm:p-3.5 text-left"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#F5E1A4]">
                  {currentTour.speaker === 'groom' ? couple.groomFirstName : couple.brideFirstName} • Guide
                </span>
                <button
                  type="button"
                  onClick={() => setTourOpen(false)}
                  className="text-xs text-[#FAF3E0]/55 hover:text-white cursor-pointer px-1"
                  aria-label="Minimize guide"
                >
                  ✕
                </button>
              </div>
              <p className="mt-1 text-[11px] sm:text-xs leading-relaxed text-[#FFF6E0]/92">
                {currentTour.text}
              </p>
              <button
                type="button"
                onClick={handleTourAdvance}
                className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold tracking-wider uppercase text-[#F5E1A4] hover:text-white cursor-pointer"
              >
                <span>{currentTour.cta}</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ====================================================================
          MOBILE-FIRST BOTTOM QUICK NAVIGATION BAR (Phones Only `< md`)
      ==================================================================== */}
      <nav
        aria-label="Mobile section navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D4AF37]/30 bg-[#14040A]/92 px-2 pt-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-6 gap-1">
          {CHAPTER_NAV.map((item) => {
            const Icon = item.icon;
            const active = activeNavId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpToSection(item.id)}
                className={`flex flex-col items-center justify-center rounded-xl py-1.5 transition-all cursor-pointer ${
                  active
                    ? 'bg-[#D4AF37]/20 text-[#FFF0B8]'
                    : 'text-[#FAF3E0]/65 hover:text-[#F5E1A4]'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="mt-0.5 text-[9px] font-semibold tracking-wider uppercase">
                  {item.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
