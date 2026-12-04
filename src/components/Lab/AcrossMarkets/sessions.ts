/**
 * Sample cash-session windows for the portfolio clock.
 * Hours are the commonly published cash sessions, drawn in IST so the
 * strip can be scrubbed without calling Across. They are not the live clock.
 *
 * Tokyo: 09:00–11:30 and 12:30–15:00 JST (cash, with the lunch break).
 * Mumbai: 09:15–15:30 IST.
 * London: 08:00–16:30 local. New York: 09:30–16:00 local.
 * London and New York follow civil daylight saving for the date passed in.
 */

export interface SessionWindow {
    open: number;
    close: number;
}

export interface ClockCity {
    id: 'tokyo' | 'mumbai' | 'london' | 'newyork';
    name: string;
    /** Local clock label, HH:MM. */
    local: string;
    open: boolean;
    /** Session bands in IST minutes, split at midnight when a session wraps. */
    segments: Array<{ start: number; end: number }>;
}

const DAY = 1440;

function lastSunday(year: number, monthIndex: number): number {
    const last = new Date(Date.UTC(year, monthIndex + 1, 0));
    return last.getUTCDate() - last.getUTCDay();
}

function nthSunday(year: number, monthIndex: number, n: number): number {
    const firstDow = new Date(Date.UTC(year, monthIndex, 1)).getUTCDay();
    return 1 + ((7 - firstDow) % 7) + (n - 1) * 7;
}

/** BST: 01:00 UTC on the last Sunday of March, until 01:00 UTC on the last Sunday of October. */
export function isLondonBst(date: Date): boolean {
    const year = date.getUTCFullYear();
    const start = Date.UTC(year, 2, lastSunday(year, 2), 1, 0, 0);
    const end = Date.UTC(year, 9, lastSunday(year, 9), 1, 0, 0);
    const time = date.getTime();
    return time >= start && time < end;
}

/** EDT: 07:00 UTC on the second Sunday of March, until 06:00 UTC on the first Sunday of November. */
export function isNewYorkEdt(date: Date): boolean {
    const year = date.getUTCFullYear();
    const start = Date.UTC(year, 2, nthSunday(year, 2, 2), 7, 0, 0);
    const end = Date.UTC(year, 10, nthSunday(year, 10, 1), 6, 0, 0);
    const time = date.getTime();
    return time >= start && time < end;
}

export function formatHm(minute: number): string {
    const wrapped = ((minute % DAY) + DAY) % DAY;
    const hour = Math.floor(wrapped / 60);
    const min = wrapped % 60;
    return `${String(hour).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
}

/** Minute of day in Asia/Calcutta, 0–1439. */
export function istMinuteOfDay(date: Date): number {
    const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Calcutta',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23',
    }).formatToParts(date);
    const pick = (type: Intl.DateTimeFormatPartTypes) =>
        Number(parts.find((part) => part.type === type)?.value ?? '0');
    let hour = pick('hour');
    const minute = pick('minute');
    if (hour === 24) hour = 0;
    return hour * 60 + minute;
}

function offsetMinutes(id: ClockCity['id'], date: Date): number {
    if (id === 'tokyo') return 210;
    if (id === 'mumbai') return 0;
    if (id === 'london') return isLondonBst(date) ? -270 : -330;
    return isNewYorkEdt(date) ? -570 : -630;
}

const CITY_DEFS: Array<{
    id: ClockCity['id'];
    name: string;
    windows: SessionWindow[];
}> = [
    {
        id: 'tokyo',
        name: 'Tokyo',
        windows: [
            { open: 9 * 60, close: 11 * 60 + 30 },
            { open: 12 * 60 + 30, close: 15 * 60 },
        ],
    },
    {
        id: 'mumbai',
        name: 'Mumbai',
        windows: [{ open: 9 * 60 + 15, close: 15 * 60 + 30 }],
    },
    {
        id: 'london',
        name: 'London',
        windows: [{ open: 8 * 60, close: 16 * 60 + 30 }],
    },
    {
        id: 'newyork',
        name: 'New York',
        windows: [{ open: 9 * 60 + 30, close: 16 * 60 }],
    },
];

function istSegments(open: number, close: number, offset: number): Array<{ start: number; end: number }> {
    let start = open - offset;
    let end = close - offset;
    while (start < 0) {
        start += DAY;
        end += DAY;
    }
    while (start >= DAY) {
        start -= DAY;
        end -= DAY;
    }
    if (end <= DAY) return [{ start, end }];
    return [
        { start, end: DAY },
        { start: 0, end: end - DAY },
    ];
}

export function clockSnapshot(istMinute: number, date: Date): ClockCity[] {
    return CITY_DEFS.map((city) => {
        const offset = offsetMinutes(city.id, date);
        const local = ((istMinute + offset) % DAY + DAY) % DAY;
        const open = city.windows.some((window) => local >= window.open && local < window.close);
        const segments = city.windows.flatMap((window) => istSegments(window.open, window.close, offset));
        return {
            id: city.id,
            name: city.name,
            local: formatHm(local),
            open,
            segments,
        };
    });
}

export function clockValueText(istMinute: number, date: Date): string {
    const cities = clockSnapshot(istMinute, date)
        .map((city) => `${city.name} ${city.open ? 'open' : 'closed'}`)
        .join(', ');
    return `${formatHm(istMinute)} Indian Standard Time, Asia/Calcutta. ${cities}. Sample session windows, not the live clock.`;
}
