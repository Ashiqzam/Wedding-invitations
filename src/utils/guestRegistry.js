import { WEDDING_CONFIG } from '../config/weddingConfig';

const LOCAL_CUSTOM_GUESTS_KEY = 'ashiq_deepa_custom_guests_v1';

/**
 * Loads the complete guest registry by merging:
 * 1. The backend JSON file at `public/data/guests.json` (served statically on GitHub Pages)
 * 2. Fallback defaults from `weddingConfig.js` (in case fetch fails offline)
 * 3. Any newly created preview guests added in the built-in Guest Key Manager (`?admin=1`)
 */
export async function loadGuestRegistry() {
  const registryMap = {};

  // 1. Seed with fallback entries from config
  Object.entries(WEDDING_CONFIG.fallbackGuestKeys || {}).forEach(([code, rec]) => {
    registryMap[code.toUpperCase()] = normalizeGuest(code, rec);
  });

  // 2. Fetch live backend JSON file (`public/data/guests.json`)
  try {
    const base = import.meta.env.BASE_URL || './';
    const res = await fetch(`${base}data/guests.json?v=${Date.now()}`, { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data?.guests)) {
        data.guests.forEach((entry) => {
          if (entry?.passKey) {
            const key = String(entry.passKey).trim().toUpperCase();
            registryMap[key] = normalizeGuest(key, entry);
          }
        });
      }
    }
  } catch {
    // Fallback already loaded gracefully
  }

  // 3. Merge any locally added guests from Admin Key Manager (for instant testing before GitHub push)
  try {
    const localRaw = localStorage.getItem(LOCAL_CUSTOM_GUESTS_KEY);
    if (localRaw) {
      const localList = JSON.parse(localRaw);
      if (Array.isArray(localList)) {
        localList.forEach((entry) => {
          if (entry?.passKey) {
            const key = String(entry.passKey).trim().toUpperCase();
            registryMap[key] = normalizeGuest(key, entry);
          }
        });
      }
    }
  } catch {
    // Ignore localStorage restrictions
  }

  return registryMap;
}

export function normalizeGuest(passKey, raw) {
  const key = String(passKey || raw.passKey || '').trim().toUpperCase();
  const withFamily = Boolean(raw.withFamily);
  const familyLabel = raw.familyLabel ?? (withFamily ? '& Beloved Family' : '');
  const guestName = String(raw.guestName || 'Honored Guest').trim();

  return {
    passKey: key,
    keyCode: key,
    guestName,
    withFamily,
    familyLabel,
    displayGreetingName: withFamily && familyLabel ? `${guestName} ${familyLabel}` : guestName,
    badge: raw.badge || (withFamily ? 'Honored Family Guest' : 'Honored Guest'),
    seats: Number(raw.seats) || (withFamily ? 4 : 2),
    invitedEvents:
      Array.isArray(raw.invitedEvents) && raw.invitedEvents.length > 0
        ? raw.invitedEvents
        : ['holud', 'nikah', 'walima'],
    personalNote:
      raw.personalNote ||
      'Assalamu Alaikum! With the blessings of Almighty Allah, we warmly invite you to grace our wedding celebration with your presence and du’as.',
    isBrideVIP: Boolean(raw.isBrideVIP),
  };
}

export function saveLocalCustomGuests(guestList) {
  try {
    localStorage.setItem(LOCAL_CUSTOM_GUESTS_KEY, JSON.stringify(guestList));
  } catch {
    // ignore
  }
}

export function clearLocalCustomGuests() {
  try {
    localStorage.removeItem(LOCAL_CUSTOM_GUESTS_KEY);
  } catch {
    // ignore
  }
}

export function buildGuestsJsonFileContent(guestList) {
  const cleanGuests = guestList.map((g) => ({
    passKey: g.passKey,
    guestName: g.guestName,
    withFamily: Boolean(g.withFamily),
    familyLabel: g.withFamily ? g.familyLabel || '& Beloved Family' : '',
    badge: g.badge,
    seats: Number(g.seats) || 2,
    invitedEvents: g.invitedEvents,
    personalNote: g.personalNote,
    isBrideVIP: Boolean(g.isBrideVIP),
  }));

  return JSON.stringify(
    {
      _instructions:
        'BACKEND GUEST ACCESS KEY REGISTRY — Add, edit, or remove individual guests here. Replace public/data/guests.json in your GitHub repository to publish live keys.',
      guests: cleanGuests,
    },
    null,
    2
  );
}
