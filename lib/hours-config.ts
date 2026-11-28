/**
 * Centralized Seasonal Hours Configuration & Live Status Utility
 * Configured specifically for Kelly's Ice Cream (Mount Bethel, PA)
 * Uses Eastern Time ("America/New_York")
 */

export type Season = "spring" | "summer" | "fall" | "off-season";

export interface DaySchedule {
  dayName: string;
  shortDay: string;
  dayIndex: number; // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  isOpen: boolean;
  openTime?: string;
  closeTime?: string;
  openHourDec?: number; // e.g. 16.0 for 4:00 PM, 11.0 for 11:00 AM
  closeHourDec?: number; // e.g. 21.0 for 9:00 PM
  label: string;
}

export interface SeasonInfo {
  id: Season;
  name: string;
  monthsDescription: string;
  monthIndices: number[]; // 0-indexed month: 0=Jan, ..., 11=Dec
  summary: string;
  schedule: DaySchedule[];
}

export const SEASONAL_HOURS_DATA: Record<Season, SeasonInfo> = {
  spring: {
    id: "spring",
    name: "Spring Hours",
    monthsDescription: "April & May",
    monthIndices: [3, 4], // April, May
    summary: "Wednesday – Friday: 4:00 PM – 9:00 PM | Saturday & Sunday: 11:00 AM – 9:00 PM | Monday & Tuesday: Closed",
    schedule: [
      { dayName: "Sunday", shortDay: "Sun", dayIndex: 0, isOpen: true, openTime: "11:00 AM", closeTime: "9:00 PM", openHourDec: 11.0, closeHourDec: 21.0, label: "11:00 AM – 9:00 PM" },
      { dayName: "Monday", shortDay: "Mon", dayIndex: 1, isOpen: false, label: "Closed" },
      { dayName: "Tuesday", shortDay: "Tue", dayIndex: 2, isOpen: false, label: "Closed" },
      { dayName: "Wednesday", shortDay: "Wed", dayIndex: 3, isOpen: true, openTime: "4:00 PM", closeTime: "9:00 PM", openHourDec: 16.0, closeHourDec: 21.0, label: "4:00 PM – 9:00 PM" },
      { dayName: "Thursday", shortDay: "Thu", dayIndex: 4, isOpen: true, openTime: "4:00 PM", closeTime: "9:00 PM", openHourDec: 16.0, closeHourDec: 21.0, label: "4:00 PM – 9:00 PM" },
      { dayName: "Friday", shortDay: "Fri", dayIndex: 5, isOpen: true, openTime: "4:00 PM", closeTime: "9:00 PM", openHourDec: 16.0, closeHourDec: 21.0, label: "4:00 PM – 9:00 PM" },
      { dayName: "Saturday", shortDay: "Sat", dayIndex: 6, isOpen: true, openTime: "11:00 AM", closeTime: "9:00 PM", openHourDec: 11.0, closeHourDec: 21.0, label: "11:00 AM – 9:00 PM" },
    ],
  },
  summer: {
    id: "summer",
    name: "Summer Hours",
    monthsDescription: "June – August",
    monthIndices: [5, 6, 7], // June, July, August
    summary: "Every Day: 11:00 AM – 9:00 PM",
    schedule: [
      { dayName: "Sunday", shortDay: "Sun", dayIndex: 0, isOpen: true, openTime: "11:00 AM", closeTime: "9:00 PM", openHourDec: 11.0, closeHourDec: 21.0, label: "11:00 AM – 9:00 PM" },
      { dayName: "Monday", shortDay: "Mon", dayIndex: 1, isOpen: true, openTime: "11:00 AM", closeTime: "9:00 PM", openHourDec: 11.0, closeHourDec: 21.0, label: "11:00 AM – 9:00 PM" },
      { dayName: "Tuesday", shortDay: "Tue", dayIndex: 2, isOpen: true, openTime: "11:00 AM", closeTime: "9:00 PM", openHourDec: 11.0, closeHourDec: 21.0, label: "11:00 AM – 9:00 PM" },
      { dayName: "Wednesday", shortDay: "Wed", dayIndex: 3, isOpen: true, openTime: "11:00 AM", closeTime: "9:00 PM", openHourDec: 11.0, closeHourDec: 21.0, label: "11:00 AM – 9:00 PM" },
      { dayName: "Thursday", shortDay: "Thu", dayIndex: 4, isOpen: true, openTime: "11:00 AM", closeTime: "9:00 PM", openHourDec: 11.0, closeHourDec: 21.0, label: "11:00 AM – 9:00 PM" },
      { dayName: "Friday", shortDay: "Fri", dayIndex: 5, isOpen: true, openTime: "11:00 AM", closeTime: "9:00 PM", openHourDec: 11.0, closeHourDec: 21.0, label: "11:00 AM – 9:00 PM" },
      { dayName: "Saturday", shortDay: "Sat", dayIndex: 6, isOpen: true, openTime: "11:00 AM", closeTime: "9:00 PM", openHourDec: 11.0, closeHourDec: 21.0, label: "11:00 AM – 9:00 PM" },
    ],
  },
  fall: {
    id: "fall",
    name: "Fall Hours",
    monthsDescription: "September & October",
    monthIndices: [8, 9], // September, October
    summary: "Wednesday – Friday: 4:00 PM – 9:00 PM | Saturday & Sunday: 11:00 AM – 9:00 PM | Monday & Tuesday: Closed",
    schedule: [
      { dayName: "Sunday", shortDay: "Sun", dayIndex: 0, isOpen: true, openTime: "11:00 AM", closeTime: "9:00 PM", openHourDec: 11.0, closeHourDec: 21.0, label: "11:00 AM – 9:00 PM" },
      { dayName: "Monday", shortDay: "Mon", dayIndex: 1, isOpen: false, label: "Closed" },
      { dayName: "Tuesday", shortDay: "Tue", dayIndex: 2, isOpen: false, label: "Closed" },
      { dayName: "Wednesday", shortDay: "Wed", dayIndex: 3, isOpen: true, openTime: "4:00 PM", closeTime: "9:00 PM", openHourDec: 16.0, closeHourDec: 21.0, label: "4:00 PM – 9:00 PM" },
      { dayName: "Thursday", shortDay: "Thu", dayIndex: 4, isOpen: true, openTime: "4:00 PM", closeTime: "9:00 PM", openHourDec: 16.0, closeHourDec: 21.0, label: "4:00 PM – 9:00 PM" },
      { dayName: "Friday", shortDay: "Fri", dayIndex: 5, isOpen: true, openTime: "4:00 PM", closeTime: "9:00 PM", openHourDec: 16.0, closeHourDec: 21.0, label: "4:00 PM – 9:00 PM" },
      { dayName: "Saturday", shortDay: "Sat", dayIndex: 6, isOpen: true, openTime: "11:00 AM", closeTime: "9:00 PM", openHourDec: 11.0, closeHourDec: 21.0, label: "11:00 AM – 9:00 PM" },
    ],
  },
  "off-season": {
    id: "off-season",
    name: "Off-Season",
    monthsDescription: "November – March",
    monthIndices: [10, 11, 0, 1, 2], // November, December, January, February, March
    summary: "Closed for the Season – Reopening in April",
    schedule: [
      { dayName: "Sunday", shortDay: "Sun", dayIndex: 0, isOpen: false, label: "Closed for Season" },
      { dayName: "Monday", shortDay: "Mon", dayIndex: 1, isOpen: false, label: "Closed for Season" },
      { dayName: "Tuesday", shortDay: "Tue", dayIndex: 2, isOpen: false, label: "Closed for Season" },
      { dayName: "Wednesday", shortDay: "Wed", dayIndex: 3, isOpen: false, label: "Closed for Season" },
      { dayName: "Thursday", shortDay: "Thu", dayIndex: 4, isOpen: false, label: "Closed for Season" },
      { dayName: "Friday", shortDay: "Fri", dayIndex: 5, isOpen: false, label: "Closed for Season" },
      { dayName: "Saturday", shortDay: "Sat", dayIndex: 6, isOpen: false, label: "Closed for Season" },
    ],
  },
};

/**
 * CONFIGURATION OVERRIDES:
 * Set seasonOverride to "spring" | "summer" | "fall" | "off-season" | null
 * When null, the system automatically uses the current calendar month in America/New_York.
 */
export const HOURS_CONFIG = {
  timezone: "America/New_York",
  seasonOverride: null as Season | null,
  // When off-season, what month do we reopen?
  reopeningMessage: "Closed for the Season – Reopening in April",
  nextSeasonName: "Spring (April)",
};

/**
 * Get the current time in America/New_York timezone
 */
export function getEasternTimeParts(customDate?: Date) {
  const targetDate = customDate || new Date();
  
  // Format into New York timezone parts
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: HOURS_CONFIG.timezone,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    hour12: false,
    weekday: "short",
  });

  const parts = formatter.formatToParts(targetDate);
  const map: Record<string, string> = {};
  for (const part of parts) {
    map[part.type] = part.value;
  }

  const monthIndex = parseInt(map.month, 10) - 1; // 0-indexed month
  const hour = parseInt(map.hour, 10);
  const minute = parseInt(map.minute, 10);
  const hourDecimal = hour + minute / 60;

  // Day of week index (0 = Sunday, 1 = Monday, etc.)
  const weekdayShort = map.weekday;
  const dayIndexMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };
  const dayIndex = dayIndexMap[weekdayShort] ?? targetDate.getDay();

  return {
    monthIndex,
    dayIndex,
    hour,
    minute,
    hourDecimal,
    rawParts: map,
  };
}

/**
 * Determine the active season (taking override into account)
 */
export function getCurrentSeason(customDate?: Date): SeasonInfo {
  if (HOURS_CONFIG.seasonOverride) {
    return SEASONAL_HOURS_DATA[HOURS_CONFIG.seasonOverride];
  }

  const { monthIndex } = getEasternTimeParts(customDate);

  if (monthIndex === 3 || monthIndex === 4) {
    return SEASONAL_HOURS_DATA.spring;
  } else if (monthIndex >= 5 && monthIndex <= 7) {
    return SEASONAL_HOURS_DATA.summer;
  } else if (monthIndex === 8 || monthIndex === 9) {
    return SEASONAL_HOURS_DATA.fall;
  } else {
    return SEASONAL_HOURS_DATA["off-season"];
  }
}

export interface LiveStatusResult {
  isOpen: boolean;
  isOffSeason: boolean;
  statusType: "open" | "closed_now" | "closed_today" | "closed_for_season";
  statusText: string; // e.g. "Open Today" / "Closed Today" / "Closed for the Season"
  badgeText: string; // e.g. "Open Today until 9 PM" / "Closed Today • Opens Wed at 4 PM" / "Closed for the Season – Reopening in April"
  todayHours: string; // e.g. "11:00 AM – 9:00 PM" / "4:00 PM – 9:00 PM" / "Closed"
  todaySchedule: DaySchedule;
  currentSeason: SeasonInfo;
  nextOpenDetail: string;
}

/**
 * Compute the live store status for Kelly's Ice Cream
 */
export function getLiveStoreStatus(customDate?: Date): LiveStatusResult {
  const season = getCurrentSeason(customDate);
  const { dayIndex, hourDecimal } = getEasternTimeParts(customDate);
  const todaySchedule = season.schedule.find((s) => s.dayIndex === dayIndex) || season.schedule[0];

  // 1. Off-season handling
  if (season.id === "off-season") {
    return {
      isOpen: false,
      isOffSeason: true,
      statusType: "closed_for_season",
      statusText: "Closed for the Season",
      badgeText: "Closed for the Season – Reopening in April",
      todayHours: "Closed for the Season",
      todaySchedule,
      currentSeason: season,
      nextOpenDetail: "Reopening in April for the Spring season!",
    };
  }

  // 2. Active season - Today is a closed day (e.g. Mon & Tue in Spring/Fall)
  if (!todaySchedule.isOpen || !todaySchedule.openHourDec || !todaySchedule.closeHourDec) {
    // Find next open day in the week
    let nextOpenDay: DaySchedule | undefined;
    for (let offset = 1; offset <= 7; offset++) {
      const checkDayIndex = (dayIndex + offset) % 7;
      const candidate = season.schedule.find((s) => s.dayIndex === checkDayIndex);
      if (candidate && candidate.isOpen) {
        nextOpenDay = candidate;
        break;
      }
    }

    const nextText = nextOpenDay
      ? `Opens ${nextOpenDay.shortDay} at ${nextOpenDay.openTime}`
      : "Opens soon";

    return {
      isOpen: false,
      isOffSeason: false,
      statusType: "closed_today",
      statusText: "Closed Today",
      badgeText: `Closed Today • ${nextText}`,
      todayHours: "Closed",
      todaySchedule,
      currentSeason: season,
      nextOpenDetail: nextText,
    };
  }

  const { openHourDec, closeHourDec, openTime, closeTime } = todaySchedule;

  // 3. Open today, but currently before opening time
  if (hourDecimal < openHourDec) {
    return {
      isOpen: false,
      isOffSeason: false,
      statusType: "closed_now",
      statusText: "Closed Now",
      badgeText: `Closed Now • Opens Today at ${openTime}`,
      todayHours: `${openTime} – ${closeTime}`,
      todaySchedule,
      currentSeason: season,
      nextOpenDetail: `Opens today at ${openTime}`,
    };
  }

  // 4. Currently OPEN!
  if (hourDecimal >= openHourDec && hourDecimal < closeHourDec) {
    return {
      isOpen: true,
      isOffSeason: false,
      statusType: "open",
      statusText: "Open Today",
      badgeText: `Open Today until ${closeTime?.replace(":00", "")}`,
      todayHours: `${openTime} – ${closeTime}`,
      todaySchedule,
      currentSeason: season,
      nextOpenDetail: `Open until ${closeTime}`,
    };
  }

  // 5. Past closing time for today
  // Look at tomorrow's schedule
  const tomorrowIndex = (dayIndex + 1) % 7;
  const tomorrowSchedule = season.schedule.find((s) => s.dayIndex === tomorrowIndex);

  let nextOpenText = "Opens tomorrow";
  if (tomorrowSchedule && tomorrowSchedule.isOpen) {
    nextOpenText = `Opens Tomorrow at ${tomorrowSchedule.openTime}`;
  } else {
    // Look ahead to next open day
    for (let offset = 2; offset <= 7; offset++) {
      const nextIdx = (dayIndex + offset) % 7;
      const cand = season.schedule.find((s) => s.dayIndex === nextIdx);
      if (cand && cand.isOpen) {
        nextOpenText = `Opens ${cand.shortDay} at ${cand.openTime}`;
        break;
      }
    }
  }

  return {
    isOpen: false,
    isOffSeason: false,
    statusType: "closed_now",
    statusText: "Closed for the Night",
    badgeText: `Closed for the Night • ${nextOpenText}`,
    todayHours: `${openTime} – ${closeTime}`,
    todaySchedule,
    currentSeason: season,
    nextOpenDetail: nextOpenText,
  };
}
