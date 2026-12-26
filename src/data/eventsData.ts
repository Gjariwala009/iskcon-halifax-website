import type { FestivalEvent } from '../types';
import { SITE_INFO } from './siteData';

export const FESTIVAL_YEAR = 2027;

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export const MONTH_SHORT_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

export const WEEKDAY_SHORT_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

export const EVENTS_2027: FestivalEvent[] = [
  // January
  {
    id: 'lohri-2027',
    title: 'Lohri',
    date: '2027-01-13',
    category: 'festival',
    description:
      'Celebrate the warmth and harvest spirit of Lohri with joyful community gathering, devotional kirtan, and prasadam.',
  },
  {
    id: 'kirtan-fest-1-2027',
    title: 'Kirtan Fest',
    date: '2027-01-30',
    category: 'kirtan',
    description:
      'Kick off the year with an uplifting evening of congregational mantra meditation, mridanga, kartalas, and prasadam.',
  },

  // February
  {
    id: 'nityananda-trayodashi-2027',
    title: 'Nityananda Trayodashi',
    date: '2027-02-18',
    category: 'festival',
    description:
      'The auspicious appearance day of Lord Nityananda Prabhu, celebrated with abhisheka, kirtan, and spiritual discourse.',
  },
  {
    id: 'kirtan-fest-2-2027',
    title: 'Kirtan Fest',
    date: '2027-02-27',
    category: 'kirtan',
    description:
      'Gather with devotees and friends for soul-stirring kirtan, heartfelt chanting, and warm community fellowship.',
  },

  // March
  {
    id: 'gaura-purnima-2027',
    title: 'Gaura Purnima',
    date: '2027-03-22',
    category: 'festival',
    description:
      'The golden full-moon appearance day of Sri Chaitanya Mahaprabhu, marked by grand abhisheka, ecstatic kirtan, and a feast.',
  },
  {
    id: 'kirtan-fest-3-2027',
    title: 'Kirtan Fest',
    date: '2027-03-27',
    category: 'kirtan',
    description:
      'Immerse yourself in sacred sound vibration with community-led kirtans and sanctified vegetarian prasadam.',
  },

  // April
  {
    id: 'ram-navami-2027',
    title: 'Ram Navami',
    date: '2027-04-14',
    category: 'festival',
    description:
      'Celebrating the divine appearance of Lord Ramachandra with Ramayana readings, kirtan, and festive offerings.',
    highlight: true,
  },
  {
    id: 'kirtan-fest-4-2027',
    title: 'Kirtan Fest',
    date: '2027-04-24',
    category: 'kirtan',
    description:
      'An evening of joyful chanting, spiritual association, and peaceful meditation for the whole family.',
  },

  // May
  {
    id: 'narasimha-chaturdashi-2027',
    title: 'Narasimha Chaturdashi',
    date: '2027-05-19',
    category: 'festival',
    description:
      'Honoring the appearance day of Lord Narasimhadeva, protector of devotees, with prayers, abhisheka, and kirtan.',
    highlight: true,
  },
  {
    id: 'kirtan-fest-5-2027',
    title: 'Kirtan Fest',
    date: '2027-05-29',
    category: 'kirtan',
    description:
      'Join our monthly Kirtan Fest for uplifting melodies of the Hare Krishna maha-mantra and prasadam.',
  },

  // June
  {
    id: 'jagannatha-annakuta-2027',
    title: 'Jagannatha Annakuta Festival',
    date: '2027-06-05',
    category: 'festival',
    description:
      'A devotional festival offering an abundant feast of sanctified dishes to Lord Jagannath, Baladeva, and Subhadra Devi.',
  },
  {
    id: 'kirtan-fest-6-2027',
    title: 'Kirtan Fest',
    date: '2027-06-26',
    category: 'kirtan',
    description:
      'Continue the summer festival spirit with soulful kirtan, dancing, and community fellowship at the temple.',
  },

  // July
  {
    id: 'kirtan-fest-7-2027',
    title: 'Kirtan Fest',
    date: '2027-07-24',
    category: 'kirtan',
    description:
      'A vibrant midsummer evening of sacred mantra music, devotional chanting, and shared vegetarian prasadam.',
  },

  // August
  {
    id: 'ratha-yatra-2027',
    title: 'Ratha Yatra',
    date: '2027-08-14',
    category: 'festival',
    description:
      "Halifax's beloved Festival of Chariots, where Lord Jagannath rides in a majestic procession amid joyful kirtan and free prasadam.",
    highlight: true,
  },
  {
    id: 'balarama-purnima-2027',
    title: 'Balarama Purnima',
    date: '2027-08-16',
    category: 'festival',
    description:
      'The auspicious appearance day of Lord Balarama, celebrated with special worship, discourse, kirtan, and feast.',
  },
  {
    id: 'janmashtami-2027',
    title: 'Janmashtami',
    date: '2027-08-25',
    category: 'festival',
    description:
      'Our grand annual celebration of Lord Krishna’s appearance, filled with darshan, cultural performances, abhisheka, and midnight arati.',
    highlight: true,
  },
  {
    id: 'srila-prabhupada-appearance-2027',
    title: 'Srila Prabhupada Appearance Day',
    date: '2027-08-26',
    category: 'festival',
    description:
      'Vyasa Puja honoring His Divine Grace A.C. Bhaktivedanta Swami Prabhupada, Founder-Acharya of ISKCON, with offerings and feast.',
  },

  // September
  {
    id: 'radhashtami-2027',
    title: 'Radhashtami',
    date: '2027-09-07',
    category: 'festival',
    description:
      'The sacred appearance day of Srimati Radharani, celebrated with floral decorations, kirtan, glorifications, and prasadam.',
    highlight: true,
  },
  {
    id: 'kirtan-fest-8-2027',
    title: 'Kirtan Fest',
    date: '2027-09-25',
    category: 'kirtan',
    description:
      'Welcome autumn with an evening of resonant kirtan, devotional singing, and warm temple association.',
  },

  // October
  {
    id: 'dussehra-2027',
    title: 'Dussehra',
    date: '2027-10-09',
    category: 'festival',
    description:
      'Commemorating the victory of dharma and Lord Ramachandra’s triumph over adharma with kirtan and cultural program.',
    tentative: true,
  },
  {
    id: 'karva-chauth-2027',
    title: 'Karva Chauth Festival',
    date: '2027-10-17',
    endDate: '2027-10-18',
    category: 'festival',
    description:
      'A two-day community festival honoring tradition, prayer, family harmony, and festive prasadam.',
  },
  {
    id: 'diwali-2027',
    title: 'Diwali',
    date: '2027-10-29',
    category: 'festival',
    description:
      'The Festival of Lights celebrating Lord Rama’s return to Ayodhya with glowing lamps, Damodarastakam kirtan, and sweets.',
    note: 'May be extended as a 2-day festival',
  },
  {
    id: 'govardhan-puja-2027',
    title: 'Govardhan Puja',
    date: '2027-10-30',
    category: 'festival',
    description:
      'Celebrating Lord Krishna lifting Govardhan Hill with a grand Annakuta feast offering and joyous parikrama.',
    highlight: true,
  },

  // November
  {
    id: 'kirtan-fest-9-2027',
    title: 'Kirtan Fest',
    date: '2027-11-27',
    category: 'kirtan',
    description:
      'The final Kirtan Fest of 2027—come together for heartfelt chanting, reflection, and warm prasadam.',
  },

  // December
  {
    id: 'gita-jayanti-2027',
    title: 'Gita Jayanti',
    date: '2027-12-09',
    category: 'festival',
    description:
      'Celebrating the advent of the Bhagavad-Gita with verse recitations, enlightening discourses, and community celebration.',
  },
  {
    id: 'new-years-eve-2027',
    title: "New Year's Eve",
    date: '2027-12-31',
    category: 'festival',
    description:
      'Ring in the new year peacefully with ecstatic kirtan, gratitude, spiritual reflections, and festive prasadam.',
  },
];

export const DAMODAR_MONTH_2027 = {
  title: 'Damodar Month (Kartik Masa)',
  subtitle: 'Auspicious Month of Lamp Offerings & Damodar Aarti',
  startDate: '2027-10-15',
  endDate: '2027-11-14',
  description:
    'The most auspicious month in the Vaishnava calendar, dedicated to Lord Damodara. Devotees offer glowing ghee lamps daily and sing the Damodarastakam prayers throughout the month.',
  note: 'Expected dates (may shift by a day per local Vaishnava calendar).',
};

/** Check whether a YYYY-MM-DD date falls within Damodar Month 2027. */
export function isInDamodarMonth(isoDate: string): boolean {
  return isoDate >= DAMODAR_MONTH_2027.startDate && isoDate <= DAMODAR_MONTH_2027.endDate;
}

/** Check whether a given month index (0-11) in 2027 overlaps Damodar Month. */
export function monthHasDamodar(monthIndex: number): boolean {
  const monthStart = toIsoDate(FESTIVAL_YEAR, monthIndex, 1);
  const monthEnd = toIsoDate(FESTIVAL_YEAR, monthIndex, new Date(FESTIVAL_YEAR, monthIndex + 1, 0).getDate());
  return monthStart <= DAMODAR_MONTH_2027.endDate && monthEnd >= DAMODAR_MONTH_2027.startDate;
}

/** Return true if the reference date falls inside Damodar Month 2027. */
export function isCurrentlyDamodarMonth(referenceDate: Date = new Date()): boolean {
  const todayIso = toIsoDate(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );
  return isInDamodarMonth(todayIso);
}

/** Parse a YYYY-MM-DD string into a local Date at midnight (avoids UTC offset shifts). */
export function parseLocalDate(isoDate: string): Date {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day);
}

/** Return today's local calendar date at midnight. */
export function getLocalToday(referenceDate: Date = new Date()): Date {
  return new Date(referenceDate.getFullYear(), referenceDate.getMonth(), referenceDate.getDate());
}

/** Check whether an event is on a given local YYYY-MM-DD date (including multi-day spans). */
export function isEventOnDate(event: FestivalEvent, isoDate: string): boolean {
  const end = event.endDate ?? event.date;
  return isoDate >= event.date && isoDate <= end;
}

/** Format a local Date as YYYY-MM-DD. */
export function toIsoDate(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

/** Format event date range nicely, e.g. "January 13, 2027" or "October 17–18, 2027". */
export function formatEventDate(event: FestivalEvent): string {
  const start = parseLocalDate(event.date);
  const startMonth = MONTH_NAMES[start.getMonth()];
  const startDay = start.getDate();
  const startYear = start.getFullYear();

  if (!event.endDate || event.endDate === event.date) {
    return `${startMonth} ${startDay}, ${startYear}`;
  }

  const end = parseLocalDate(event.endDate);
  const endMonth = MONTH_NAMES[end.getMonth()];
  const endDay = end.getDate();
  const endYear = end.getFullYear();

  if (startYear === endYear && startMonth === endMonth) {
    return `${startMonth} ${startDay}–${endDay}, ${startYear}`;
  }
  if (startYear === endYear) {
    return `${startMonth} ${startDay} – ${endMonth} ${endDay}, ${startYear}`;
  }
  return `${startMonth} ${startDay}, ${startYear} – ${endMonth} ${endDay}, ${endYear}`;
}

/** Format the event's weekday(s), e.g. "Wednesday" or "Sun–Mon". */
export function formatEventWeekday(event: FestivalEvent): string {
  const fullDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const shortDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const start = parseLocalDate(event.date);

  if (!event.endDate || event.endDate === event.date) {
    return fullDays[start.getDay()];
  }

  const end = parseLocalDate(event.endDate);
  return `${shortDays[start.getDay()]}–${shortDays[end.getDay()]}`;
}

/** Days until event starts (0 if happening now, negative if past). */
export function getDaysUntilEvent(event: FestivalEvent, referenceDate: Date = new Date()): number {
  const today = getLocalToday(referenceDate);
  const start = parseLocalDate(event.date);
  const end = parseLocalDate(event.endDate ?? event.date);

  if (today >= start && today <= end) return 0;
  const diffMs = start.getTime() - today.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

export function getCountdownLabel(daysUntil: number): string {
  if (daysUntil === 0) return 'Happening Today';
  if (daysUntil === 1) return 'Tomorrow';
  if (daysUntil > 1) return `In ${daysUntil} days`;
  return 'Past Event';
}

export function getUpcomingEvents(limit?: number, referenceDate: Date = new Date()): FestivalEvent[] {
  const todayIso = toIsoDate(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );
  const upcoming = EVENTS_2027.filter((event) => (event.endDate ?? event.date) >= todayIso);
  return typeof limit === 'number' ? upcoming.slice(0, limit) : upcoming;
}

export function getNextUpcomingEvent(referenceDate: Date = new Date()): FestivalEvent | null {
  return getUpcomingEvents(1, referenceDate)[0] ?? null;
}

export function isEventPast(event: FestivalEvent, referenceDate: Date = new Date()): boolean {
  const todayIso = toIsoDate(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );
  return (event.endDate ?? event.date) < todayIso;
}

/** Build an all-day Google Calendar link for an event. */
export function getGoogleCalendarUrl(event: FestivalEvent): string {
  const formatCompact = (iso: string) => iso.replace(/-/g, '');
  const endInclusive = parseLocalDate(event.endDate ?? event.date);
  // Google Calendar all-day end date is exclusive
  endInclusive.setDate(endInclusive.getDate() + 1);
  const endExclusiveIso = toIsoDate(
    endInclusive.getFullYear(),
    endInclusive.getMonth(),
    endInclusive.getDate()
  );

  const detailsParts = [event.description];
  if (event.tentative) detailsParts.push('Note: Date is tentative.');
  if (event.note) detailsParts.push(`Note: ${event.note}`);

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${event.title} — ${SITE_INFO.name}`,
    dates: `${formatCompact(event.date)}/${formatCompact(endExclusiveIso)}`,
    details: detailsParts.join('\n\n'),
    location: SITE_INFO.address,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
