/**
 * Fictional sample data for the NoMail page.
 * Nothing here is a real inbox, a real sender, or a published total.
 */

export type InsightKind = 'Arriving' | 'Due' | 'Renewing' | 'Subscriptions' | 'Invites';

export type ActionKind = 'Track' | 'Pay' | 'Manage' | 'Join';

export interface SampleMessage {
    id: string;
    kind: InsightKind;
    action: ActionKind;
    /** Correction the visitor can apply. Reversible. Does not delete mail. */
    correction: string;
    fromName: string;
    fromEmail: string;
    subject: string;
    snippet: string;
    title: string;
    detail: string;
    /** Caption rendered as text on ink, never as a fill. */
    caption?: 'due' | 'overdue';
}

export const INSIGHT_ROWS: { name: InsightKind; action: ActionKind }[] = [
    { name: 'Arriving', action: 'Track' },
    { name: 'Due', action: 'Pay' },
    { name: 'Renewing', action: 'Manage' },
    { name: 'Subscriptions', action: 'Manage' },
    { name: 'Invites', action: 'Join' },
];

export const SAMPLE_MESSAGES: SampleMessage[] = [
    {
        id: 'northwind',
        kind: 'Arriving',
        action: 'Track',
        correction: 'Not a package',
        fromName: 'Northwind Goods',
        fromEmail: 'dispatch@northwind.example',
        subject: 'Your parcel is out for delivery',
        snippet: 'Order NW-1842. A stoneware mug. The carrier window is this afternoon.',
        title: 'Northwind Goods',
        detail: 'Stoneware mug · order NW-1842',
    },
    {
        id: 'lumen',
        kind: 'Due',
        action: 'Pay',
        correction: 'Not a bill',
        fromName: 'Lumen Electric',
        fromEmail: 'statements@lumen-electric.example',
        subject: 'Your statement is ready',
        snippet: 'Account ending 4419. Amount due $64.20.',
        title: 'Lumen Electric',
        detail: '$64.20 · account ending 4419',
        caption: 'due',
    },
    {
        id: 'paperlane',
        kind: 'Renewing',
        action: 'Manage',
        correction: 'Not a renewal',
        fromName: 'Paperlane',
        fromEmail: 'billing@paperlane.example',
        subject: 'Paperlane Plus renews next month',
        snippet: 'The yearly plan renews unless you manage it.',
        title: 'Paperlane Plus',
        detail: 'Yearly plan · renewal ahead',
    },
    {
        id: 'cedar',
        kind: 'Subscriptions',
        action: 'Manage',
        correction: 'Not a subscription',
        fromName: 'Cedar Desk',
        fromEmail: 'receipts@cedardesk.example',
        subject: 'Your yearly plan',
        snippet: 'Cedar Desk Studio. $48 a year.',
        title: 'Cedar Desk Studio',
        detail: '$48 a year',
    },
    {
        id: 'harbor',
        kind: 'Invites',
        action: 'Join',
        correction: 'Not an invite',
        fromName: 'Mina Okonkwo',
        fromEmail: 'mina@harbor-rye.example',
        subject: 'Dinner at Harbor & Rye',
        snippet: 'Friday, 7:30 in the evening. Two people.',
        title: 'Harbor & Rye',
        detail: 'Friday · 7:30 · two people',
    },
];

export function actionNote(action: ActionKind): string {
    switch (action) {
        case 'Track':
            return 'Sample action. Track would open the carrier. The message stays in Gmail.';
        case 'Pay':
            return 'Sample action. Pay would open where this bill is paid. The message stays in Gmail.';
        case 'Manage':
            return 'Sample action. Manage would open the plan. The message stays in Gmail.';
        case 'Join':
            return 'Sample action. Join would open the invite. The message stays in Gmail.';
    }
}

/** Yearly amounts in cents, so the sample total cannot drift from the rows. */
export const SAMPLE_PLANS = [
    { id: 'paperlane', name: 'Paperlane Plus', cents: 14400 },
    { id: 'cedar', name: 'Cedar Desk Studio', cents: 4800 },
    { id: 'fieldnote', name: 'Fieldnote Archive', cents: 2400 },
] as const;

export const SAMPLE_PLAN_TOTAL_CENTS = SAMPLE_PLANS.reduce((sum, plan) => sum + plan.cents, 0);

export const SAMPLE_PRICE_HIKE = 'Sample price hike. Paperlane Plus rose from $96 a year to $144.';

export function usdFromCents(cents: number): string {
    const sign = cents < 0 ? '-' : '';
    const abs = Math.abs(cents);
    const whole = Math.floor(abs / 100);
    const frac = abs % 100;
    if (frac === 0) return `${sign}$${whole}`;
    return `${sign}$${whole}.${String(frac).padStart(2, '0')}`;
}

export interface SampleRule {
    id: string;
    sender: string;
    shape: string;
}

export const SAMPLE_RULES: SampleRule[] = [
    { id: 'northwind', sender: 'dispatch@northwind.example', shape: 'Arriving' },
    { id: 'lumen', sender: 'statements@lumen-electric.example', shape: 'Due' },
    { id: 'paperlane', sender: 'billing@paperlane.example', shape: 'Renewing' },
];

export const PLAYBOOK_SENDER = 'bookings@lantern-room.example';

export const TABS = [
    { id: 'today', label: 'Today' },
    { id: 'money', label: 'Money' },
    { id: 'timeline', label: 'Timeline' },
    { id: 'settings', label: 'Settings' },
] as const;

export type TabId = (typeof TABS)[number]['id'];
