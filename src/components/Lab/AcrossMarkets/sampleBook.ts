/**
 * Sample positions for the portfolio desk.
 * Every figure is invented for the layout. Nothing here is a quote,
 * a position, or a result. The page labels the whole book
 * "Sample data — not a live book."
 */

export type Venue = 'NSE' | 'F&O' | 'MCX' | 'Crypto' | 'Global';
export type Currency = 'INR' | 'USDT' | 'USD';
export type BookMode = 'today' | 'overall';

export interface SampleEvent {
    kind: 'Expiry' | 'Exchange circular' | 'Bulk and block' | 'Official release';
    title: string;
    /** Sample percent move since the sample print. Not a live calculation. */
    moveSince: number;
}

export interface SampleUnderlying {
    name: string;
    today: number;
    overall: number;
}

export interface SamplePosition {
    id: string;
    name: string;
    detail: string;
    venue: Venue;
    currency: Currency;
    today: number;
    overall: number;
    delayed?: boolean;
    event: SampleEvent;
    underlying?: SampleUnderlying;
}

export const SAMPLE_SOURCE = 'Sample source — not a live feed.';

export const MODE_COPY: Record<BookMode, string> = {
    today: 'Today is the change since the previous close (or the day’s first price).',
    overall: 'Overall is unrealised P&L since average entry (or on margin when the exchange reports it).',
};

export const POSITIONS: SamplePosition[] = [
    {
        id: 'option',
        name: 'Index call',
        detail: 'Option, shown with its underlying',
        venue: 'F&O',
        currency: 'INR',
        today: 1250,
        overall: -4800,
        event: {
            kind: 'Expiry',
            title: 'Sample expiry pinned to this option.',
            moveSince: 0.4,
        },
        underlying: {
            name: 'Index',
            today: 86,
            overall: 1240,
        },
    },
    {
        id: 'equity',
        name: 'Cash equity',
        detail: 'Indian cash',
        venue: 'NSE',
        currency: 'INR',
        today: -320,
        overall: 1150,
        event: {
            kind: 'Bulk and block',
            title: 'Sample bulk print pinned to this line.',
            moveSince: -0.6,
        },
    },
    {
        id: 'commodity',
        name: 'Commodity future',
        detail: 'Commodity',
        venue: 'MCX',
        currency: 'INR',
        today: 890,
        overall: 210,
        event: {
            kind: 'Exchange circular',
            title: 'Sample circular pinned to this contract.',
            moveSince: 1.1,
        },
    },
    {
        id: 'crypto',
        name: 'Crypto coin',
        detail: 'Kept in USDT',
        venue: 'Crypto',
        currency: 'USDT',
        today: 18.4,
        overall: -42,
        delayed: true,
        event: {
            kind: 'Official release',
            title: 'Sample release pinned to this coin.',
            moveSince: 0.8,
        },
    },
    {
        id: 'global',
        name: 'Global share',
        detail: 'Kept in USD',
        venue: 'Global',
        currency: 'USD',
        today: -3.1,
        overall: 12.5,
        delayed: true,
        event: {
            kind: 'Official release',
            title: 'Sample release pinned to this share.',
            moveSince: -0.3,
        },
    },
];

export const VENUE_FILTERS: Array<{ value: 'all' | Venue; label: string }> = [
    { value: 'all', label: 'All' },
    { value: 'NSE', label: 'NSE' },
    { value: 'F&O', label: 'F&O' },
    { value: 'MCX', label: 'MCX' },
    { value: 'Crypto', label: 'Crypto' },
    { value: 'Global', label: 'Global' },
];

export const CURRENCIES: Currency[] = ['INR', 'USDT', 'USD'];

export function formatMoney(value: number, currency: Currency): string {
    const abs = Math.abs(value);
    const digits = currency === 'INR' ? 0 : 2;
    const body = new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
    }).format(abs);
    const sign = value < 0 ? '−' : value > 0 ? '+' : '';
    if (currency === 'INR') return `${sign}₹${body}`;
    if (currency === 'USD') return `${sign}$${body}`;
    return `${sign}${body} USDT`;
}

export function formatPct(value: number): string {
    const sign = value < 0 ? '−' : value > 0 ? '+' : '';
    return `${sign}${Math.abs(value).toFixed(1)}%`;
}

export function tone(value: number): 'up' | 'down' | 'flat' {
    if (value > 0) return 'up';
    if (value < 0) return 'down';
    return 'flat';
}

export function toneWord(value: number): string {
    if (value > 0) return 'up';
    if (value < 0) return 'down';
    return 'unchanged';
}
