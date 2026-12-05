/**
 * ============================================================================
 *  ROYAL MUSLIM WEDDING INVITATION — MASTER CONFIGURATION FILE
 *  MD Ashiquzzaman & Deepa Monalisa — 22 January
 * ============================================================================
 *  NOTE: Individual Guest Pass Keys are stored in the dedicated backend file:
 *        -> `public/data/guests.json`
 *  You can edit `public/data/guests.json` directly OR open the built-in
 *  Guest Key Manager by adding `?admin=1` to your URL (default PIN: 2201).
 * ============================================================================
 */

import { CHARACTER_ASSETS } from '../assets/characters';

export const WEDDING_CONFIG = {
  // 1. COUPLE DETAILS
  couple: {
    groomFirstName: 'Ashiquzzaman',
    groomFullName: 'MD Ashiquzzaman',
    groomParents: 'Beloved Son of Mr. & Mrs. Ashiquzzaman Family',
    brideFirstName: 'Deepa',
    brideFullName: 'Deepa Monalisa',
    brideParents: 'Beloved Daughter of Mr. & Mrs. Monalisa Family',
    monogram: 'A & D',
    hashtag: '#AshiquzzamanWedsDeepa',
    bismillahArabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ',
    bismillahEnglish: 'In the Name of Allah, the Most Gracious, the Most Merciful',
    quranVerse:
      '“And among His signs is that He created for you spouses from among yourselves so that you may find tranquility in them, and He placed between you affection and mercy.”',
    quranReference: 'Surah Ar-Rum • 30:21',
    tagline: 'Two Souls United By The Blessings of Almighty Allah',
    weddingDateISO: '2027-01-22T19:00:00+06:00', // Main Wedding / Nikah Day: 22 January
    weddingDateDisplay: '21 – 23 January 2027',
    nikahDateHighlight: 'Friday, 22 January 2027',
    city: 'Dhaka, Bangladesh',
  },

  // 2. ACCESS KEY LOCKER & ADMIN MANAGER SETTINGS
  locker: {
    title: 'The Royal Nikah Seal',
    subtitle: 'Private Muslim Wedding Invitation',
    promptText: 'Enter your individual access key to unlock your personal & family invitation',
    // Set to false before sending to real guests to hide the sample demo key chips
    showDemoKeyHints: true,
    // Private Groom PIN to open the built-in Guest Key Manager (`?admin=1` or Admin button)
    adminPin: '2201',
  },

  // 3. BACKGROUND MUSIC SETTINGS
  // Tip: Drop any favorite halal/instrumental/wedding .mp3 file at `public/music/wedding-song.mp3`
  music: {
    customAudioUrl: './music/wedding-song.mp3',
    trackTitle: 'Eternal Royal Serenade',
    trackSubtitle: 'Romantic Wedding Instrumental',
    defaultVolume: 0.45,
  },

  // 4. FALLBACK GUEST REGISTRY (Primary live registry is loaded from `public/data/guests.json`)
  fallbackGuestKeys: {
    'MY-QUEEN': {
      guestName: 'Deepa Monalisa',
      withFamily: false,
      familyLabel: '',
      badge: 'My Forever Queen • Secret Gift',
      seats: 2,
      invitedEvents: ['holud', 'nikah', 'walima'],
      personalNote:
        'Assalamu Alaikum my love — every glowing lantern, every star, and every note of music in this world was built as a wedding gift for you, Deepa.',
      isBrideVIP: true,
    },
    'FOREVER-US': {
      guestName: 'Deepa Monalisa',
      withFamily: false,
      familyLabel: '',
      badge: 'My Forever Queen • Secret Gift',
      seats: 2,
      invitedEvents: ['holud', 'nikah', 'walima'],
      personalNote:
        'Assalamu Alaikum my love — every glowing lantern, every star, and every note of music in this world was built as a wedding gift for you, Deepa.',
      isBrideVIP: true,
    },
    'ROYAL-01': {
      guestName: 'Mr. & Mrs. Rahman',
      withFamily: true,
      familyLabel: '& Beloved Family',
      badge: 'Royal VIP Family',
      seats: 4,
      invitedEvents: ['holud', 'nikah', 'walima'],
      personalNote:
        'Assalamu Alaikum! Your du’as and blessings mean the world to us. We warmly invite you along with your entire family to grace every ceremony of our Nikah & celebrations.',
      isBrideVIP: false,
    },
    'FRIEND-24': {
      guestName: 'Tanvir Hasan',
      withFamily: true,
      familyLabel: '& Family',
      badge: 'Dear Friend & Inner Circle',
      seats: 2,
      invitedEvents: ['holud', 'nikah', 'walima'],
      personalNote:
        'Assalamu Alaikum brother! Our wedding celebration will never be complete without your energy, laughter, and warm presence alongside your family.',
      isBrideVIP: false,
    },
    'GUEST-99': {
      guestName: 'Mr. Kamrul Ahsan',
      withFamily: true,
      familyLabel: '& Family',
      badge: 'Grand Walima Honored Guest',
      seats: 2,
      invitedEvents: ['walima'],
      personalNote:
        'Assalamu Alaikum! We are deeply honored to invite you and your family to share in the joy and blessings of our Grand Walima Reception.',
      isBrideVIP: false,
    },
  },

  // 5. OUR STORY CHAPTERS (Guided by the 3D Animated Couple)
  storyChapters: [
    {
      id: 'first-spark',
      year: 'Chapter I',
      title: 'Written in Qadr (Destiny)',
      speaker: 'groom',
      speakerLine:
        '“Assalamu Alaikum! The moment Allah brought Deepa into my life, my heart knew it had found peace, warmth, and home.”',
      description:
        'What began as a blessed introduction quickly blossomed into heartfelt conversations, shared prayers, and quiet gratitude for a bond written in destiny.',
    },
    {
      id: 'growing-together',
      year: 'Chapter II',
      title: 'A Thousand Beautiful Moments',
      speaker: 'bride',
      speakerLine:
        '“In Ashiquzzaman’s kindness, sincerity, and gentle care, I discovered a companionship filled with barakah and laughter.”',
      description:
        'Through every season and every cherished conversation, our respect and affection grew deeper — turning everyday moments into lifelong memories.',
    },
    {
      id: 'family-blessing',
      year: 'Chapter III',
      title: 'United With Family Du’as',
      speaker: 'groom',
      speakerLine:
        '“With the heartfelt blessings and prayers of both our Muslim families, we joyfully prepare to enter the sacred covenant of Nikah.”',
      description:
        'Surrounded by parents, elders, and loved ones, two families came together in harmony to celebrate a union grounded in faith, love, and mercy.',
    },
    {
      id: 'nikah-day',
      year: 'Chapter IV • 22 January',
      title: 'Our Sacred Nikah & Forever',
      speaker: 'bride',
      speakerLine:
        '“We warmly invite you and your beloved family to join us on 22 January and shower our new journey with your du’as!”',
      description:
        'Beneath glowing golden lanterns and joyful Bengali hospitality, we welcome you to witness our Nikah and celebrate the beginning of our forever.',
    },
  ],

  // 6. MUSLIM WEDDING CEREMONIES (21 – 23 JANUARY)
  events: [
    {
      id: 'holud',
      chapterNumber: '01',
      title: 'Mehendi & Gaye Holud',
      bengaliSubtitle: 'মেহেদি ও গায়ে হলুদ সন্ধ্যা',
      date: 'Thursday, 21 January 2027',
      time: '6:30 PM – 10:30 PM',
      venueName: 'The Marigold Courtyard, Senakunja',
      venueAddress: 'Dhaka Cantonment, Dhaka 1206',
      mapUrl: 'https://maps.google.com/?q=Senakunja+Dhaka',
      dressCode: 'Turmeric Gold, Marigold & Festive Traditional',
      accent: 'amber',
      sceneImage: CHARACTER_ASSETS.coupleHoludDance,
      guideSpeaker: 'bride',
      guideMessage:
        '“Assalamu Alaikum! Join us with your family for a warm evening of artistic Mehendi, marigold traditions, and joyful family celebration.”',
      highlights: [
        'Artisanal Mehendi Ceremony',
        'Traditional Gaye Holud',
        'Family Melodies & Hospitality',
        'Traditional Bengali Feast & Sweets',
      ],
      icsStart: '20270121T123000Z',
      icsEnd: '20270121T163000Z',
    },
    {
      id: 'nikah',
      chapterNumber: '02',
      title: 'Sacred Akd / Nikah Ceremony',
      bengaliSubtitle: 'শুভ আকদ, নিকাহ ও বিবাহ • ২২ জানুয়ারি',
      date: 'Friday, 22 January 2027',
      time: '7:00 PM – 11:00 PM',
      venueName: 'Grand Ballroom, Radisson Blu Water Garden',
      venueAddress: 'Airport Road, Dhaka Cantonment, Dhaka',
      mapUrl: 'https://maps.google.com/?q=Radisson+Blu+Dhaka+Water+Garden',
      dressCode: 'Royal Crimson, Ivory Sherwani & Elegant Traditional',
      accent: 'crimson',
      sceneImage: CHARACTER_ASSETS.coupleHeroWelcome,
      guideSpeaker: 'groom',
      guideMessage:
        '“22 January is the most sacred day of our lives — our Akd & Nikah. Please join us with your entire family and bless our union with your du’as.”',
      highlights: [
        'Sacred Akd / Nikah & Du’a',
        'Royal Bor Jatra Welcome',
        'Family Blessings & Portraits',
        'Royal Mughlai & Kacchi Banquet',
      ],
      icsStart: '20270122T130000Z',
      icsEnd: '20270122T170000Z',
    },
    {
      id: 'walima',
      chapterNumber: '03',
      title: 'Grand Walima Reception',
      bengaliSubtitle: 'শুভ ওয়ালিমা ও বৌভাত সংবর্ধনা',
      date: 'Saturday, 23 January 2027',
      time: '7:30 PM – 11:30 PM',
      venueName: 'The Royal Pavilion, InterContinental Dhaka',
      venueAddress: '1 Minto Road, Shahbag, Dhaka 1000',
      mapUrl: 'https://maps.google.com/?q=InterContinental+Dhaka',
      dressCode: 'Regal Evening Attire • Champagne, Emerald & Gold',
      accent: 'gold',
      sceneImage: CHARACTER_ASSETS.couplePalaceVenue,
      guideSpeaker: 'bride',
      guideMessage:
        '“We are deeply honored to welcome you and your loved ones to our Sunnah Walima Banquet — celebrating gratitude, unity, and new beginnings.”',
      highlights: [
        'Sunnah Walima Feast',
        'Lantern-Lit Grand Arrival',
        'Warm Family & Friends Gathering',
        'Royal Dinner & Dessert Table',
      ],
      icsStart: '20270123T133000Z',
      icsEnd: '20270123T173000Z',
    },
  ],

  // 7. VENUE TOUR HIGHLIGHTS
  venueGuide: {
    headline: 'Your Royal Destination Guide',
    subheadline:
      'Allow MD Ashiquzzaman & Deepa Monalisa to guide you and your family to our celebration venues.',
    primaryVenue: {
      name: 'Grand Royal Heritage Venues, Dhaka',
      coordinates: '23.8103° N, 90.4125° E',
      parkingInfo: 'Complimentary royal valet parking and family drop-off available at every venue.',
      hospitalityPhone: '+880 1700-000000',
      hospitalityName: 'Family Hospitality Desk',
    },
  },

  // 8. SECRET BRIDE VIP SURPRISE SANCTUARY (Unlocked ONLY by Deepa's key: MY-QUEEN or FOREVER-US)
  brideVipSurprise: {
    eyebrow: 'A Secret World Built Only For Deepa Monalisa',
    headline: 'To My Future Wife, Deepa Monalisa',
    subheadline:
      'Before the world unlocks our 22 January Nikah invitation, I built this hidden starlight sanctuary exclusively as my gift to you.',
    letterGreeting: 'Assalamu Alaikum, My Dearest Deepa,',
    letterParagraphs: [
      'Alhamdulillah for the day Allah wrote our names together in Qadr. From the moment you came into my life, you filled every corner of my world with peace, warmth, and the brightest smile I have ever known.',
      'I wanted to gift you something truly ours before we tie the sacred knot on 22 January — a timeless starlight world surrounded by glowing lanterns, tulips, roses, and the gentle joy you love so dearly.',
      'As we step into our Nikah as husband and wife, I promise to always honor you, protect your peace, cherish your dreams, laugh with you endlessly, and make du’a for our happiness in this world and the hereafter.',
    ],
    letterSignoff: 'Forever & Always Yours,',
    starPromises: [
      {
        id: 1,
        title: 'Star of Sakina (Peace)',
        promise: 'I promise our home will always be a sanctuary of tranquility, mercy, and gentle love.',
        x: 18,
        y: 26,
      },
      {
        id: 2,
        title: 'Star of Du’a',
        promise: 'I promise to hold your hand in faith and always keep your happiness in every prayer.',
        x: 44,
        y: 16,
      },
      {
        id: 3,
        title: 'Star of Art & Tulips',
        promise: 'I promise to forever admire your creativity, your passions, and every dream you paint.',
        x: 74,
        y: 22,
      },
      {
        id: 4,
        title: 'Star of 22 January',
        promise: 'The day our two souls officially become one — the beginning of our grandest adventure.',
        x: 82,
        y: 56,
      },
      {
        id: 5,
        title: 'Star of Gentle Warmth',
        promise: 'I promise endless laughter, quiet tea evenings, and maybe even a tiny fluffy kitten.',
        x: 24,
        y: 66,
      },
      {
        id: 6,
        title: 'Star of Forever',
        promise: 'In this life and in Jannah, Insha’Allah, I would always choose you again, Deepa.',
        x: 56,
        y: 78,
      },
    ],
  },

  // 9. RSVP & BLESSINGS (100% Static via WhatsApp + Live Wishes Wall)
  rsvp: {
    whatsappNumber: '8801700000000', // Replace with MD Ashiquzzaman's WhatsApp number (no + sign)
    email: 'ashiquzzaman.deepa@example.com',
    initialBlessings: [
      {
        id: 'b1',
        author: 'Aunt Salma & Uncle Karim',
        relation: 'Family Elders',
        message:
          'Barakallahu Lakuma wa Baraka Alaikuma! May Allah bless Ashiquzzaman & Deepa with endless barakah, love, and harmony.',
      },
      {
        id: 'b2',
        author: 'Tanvir Hasan & Family',
        relation: 'Close Friend',
        message:
          'MashaAllah, what a breathtaking invitation! Counting down the days to 22 January — we will be there with the whole family!',
      },
      {
        id: 'b3',
        author: 'Nadia Rahman',
        relation: "Bride's Best Friend",
        message:
          'Deepa & Ashiquzzaman, you two are truly made for each other. Wishing you a lifetime of peace and joy, Insha’Allah!',
      },
    ],
  },
};
