import type { Metadata } from 'next';
import Link from 'next/link';
import Book from '@/components/Lab/AcrossMarkets/Book';
import MarketClock from '@/components/Lab/AcrossMarkets/MarketClock';

const TITLE = 'Across Markets — Know what moved your money, and why.';
const DESCRIPTION =
    'A read-only P&L tracker, built India-first. Connect a broker or exchange, or upload a screenshot, and see live P&L plus the market events beside your positions. In beta.';

export const metadata: Metadata = {
    title: 'Across Markets | Suresh Victor',
    description: DESCRIPTION,
    alternates: { canonical: '/lab/across-markets' },
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        type: 'website',
        url: '/lab/across-markets',
        siteName: 'Suresh Victor',
    },
    twitter: {
        card: 'summary_large_image',
        title: TITLE,
        description: DESCRIPTION,
    },
};

const PRODUCT = 'https://acrossmarkets.app';
const DEMO = 'https://demo.acrossmarkets.app';
const CLOCK = 'https://acrossmarkets.app/clock/';

export default function AcrossMarketsPage() {
    return (
        <article className="am-sheet">
            <header className="am-mast">
                <Link href="/lab" className="am-back">
                    <span aria-hidden="true">←</span> Lab
                </Link>
                <p className="am-brand">
                    <img
                        className="am-mark"
                        src="/lab/across-markets/brand-mark.svg"
                        alt=""
                        width={40}
                        height={40}
                    />
                    <span className="am-brand-name">Across</span>
                    <span className="am-brand-sub">Markets</span>
                </p>
                <p className="am-beta">In beta · Read-only</p>
            </header>

            <nav className="am-jump" aria-label="On this page">
                <a href="#book">The book</a>
                <a href="#clock">Clock</a>
                <a href="#how">How it works</a>
                <a href="#plans">Plans</a>
            </nav>

            <section className="am-hero">
                <div className="am-hero-grid">
                    <div>
                        <p className="am-kicker">India-first · one read-only book</p>
                        <h1>Know what moved your money, and why.</h1>
                        <p className="am-deck">All your positions in one place, with the events beside them.</p>
                        <div className="am-actions">
                            <Out href={PRODUCT} className="am-btn am-btn-primary">
                                Open Across
                            </Out>
                            <Out href={DEMO} className="am-btn am-btn-ghost">
                                Try the live demo
                            </Out>
                        </div>
                    </div>
                    <aside className="am-scatter" aria-labelledby="am-scatter-title">
                        <h2 id="am-scatter-title">Scattered, or in one place</h2>
                        <ul>
                            <li>
                                <span>A price in one account</span>
                                <em>Several apps</em>
                            </li>
                            <li>
                                <span>Events, looked up separately</span>
                                <em>Apart</em>
                            </li>
                            <li>
                                <span>Hours, converted into IST</span>
                                <em>In your head</em>
                            </li>
                        </ul>
                        <p className="am-scatter-one">
                            <span>One read-only book</span>
                            Events pinned on the positions they touch.
                        </p>
                    </aside>
                </div>
                <p className="am-problem">
                    A trading app shows a price in one account. People who hold Indian cash and F&amp;O, commodities,
                    crypto, and sometimes global stocks have to stitch several apps, look up events separately, and
                    convert hours into IST in their head. Across is built to look, not to touch: one read-only book,
                    with events pinned on the positions they touch.
                </p>
                <ul className="am-cover" aria-label="What the product covers">
                    <li>NSE/BSE</li>
                    <li>F&amp;O</li>
                    <li>MCX</li>
                    <li>Crypto</li>
                    <li>Global stocks</li>
                    <li>English, Hindi, Tamil</li>
                </ul>
            </section>

            <section className="am-section" id="book" aria-labelledby="am-book-title">
                <p className="am-kicker">The book</p>
                <h2 id="am-book-title">Every position. Each currency kept apart.</h2>
                <p className="am-lede">
                    Today or overall. Options sit with their underlying. A sample desk is below — the live book is on
                    Across, and this one never places an order.
                </p>
                <Book />
            </section>

            <section className="am-section" id="clock" aria-labelledby="am-clock-title">
                <p className="am-kicker">Indian time</p>
                <h2 id="am-clock-title">A market clock. No sign-in.</h2>
                <p className="am-lede">
                    Tokyo, Mumbai, London and New York, drawn on one Indian day. Drag the needle. The live clock is
                    on Across.
                </p>
                <MarketClock />
                <p className="am-after">
                    <Out href={CLOCK}>Open the live clock</Out>
                </p>
            </section>

            <section className="am-section" id="how" aria-labelledby="am-how-title">
                <p className="am-kicker">Your accounts in. One book out.</p>
                <h2 id="am-how-title">Built to look, not to touch.</h2>
                <p className="am-lede">
                    Users connect a broker or exchange, or upload a screenshot, and get live P&amp;L plus relevant
                    market events. It covers NSE/BSE, F&amp;O, MCX, crypto and global stocks, in English, Hindi and
                    Tamil.
                </p>
                <ol className="am-steps">
                    <li>
                        <span className="am-step-num">01</span>
                        <h3>You connect</h3>
                        <p>
                            Upstox or Zerodha (Kite), read-only. A view-only crypto key. Or a screenshot you confirm
                            before the rows are saved. A key that can trade or withdraw is turned away.
                        </p>
                    </li>
                    <li>
                        <span className="am-step-num">02</span>
                        <h3>One book</h3>
                        <p>
                            Every position from every source, today or overall, each currency kept apart. Delayed
                            prices are marked delayed. Nothing is converted at a guessed rate.
                        </p>
                    </li>
                    <li>
                        <span className="am-step-num">03</span>
                        <h3>Events beside it</h3>
                        <p>
                            Expiries, exchange circulars, bulk and block deals, official releases — pinned on the
                            positions they touch, with the move since.
                        </p>
                    </li>
                </ol>
                <ul className="am-rules">
                    <li>Never places orders.</li>
                    <li>Does not give investment advice.</li>
                    <li>Not registered with SEBI as an investment adviser or research analyst.</li>
                    <li>Options are shown next to their underlying — index, stock or commodity.</li>
                    <li>The iPhone app is in testing on TestFlight, by invite. It is not in the App Store.</li>
                    <li>The web app works in a phone browser.</li>
                </ul>
            </section>

            <section className="am-section" id="plans" aria-labelledby="am-plans-title">
                <p className="am-kicker">On the live product</p>
                <h2 id="am-plans-title">Plans</h2>
                <div className="am-plans">
                    <article className="am-plan">
                        <h3>Free</h3>
                        <p>One broker book and a 60-minute screenshot book.</p>
                    </article>
                    <article className="am-plan">
                        <h3>Pro</h3>
                        <p className="am-price">
                            <span className="am-num">₹299</span>
                            <span>a month</span>
                        </p>
                    </article>
                    <article className="am-plan">
                        <h3>Day pass</h3>
                        <p className="am-price">
                            <span className="am-num">₹49</span>
                        </p>
                    </article>
                </div>
                <dl className="am-status">
                    <div>
                        <dt>Status</dt>
                        <dd>Live at acrossmarkets.app. In beta. Read-only.</dd>
                    </div>
                    <div>
                        <dt>Name</dt>
                        <dd>Across, also Across Markets. Approved 25 Nov 2026. Formerly Global Market.</dd>
                    </div>
                    <div>
                        <dt>Product</dt>
                        <dd>Suresh Victor is product.</dd>
                    </div>
                </dl>
            </section>

            <footer className="am-colophon">
                <p className="am-legal">
                    Read-only. Never places orders. Does not give investment advice. Not registered with SEBI as an
                    investment adviser or research analyst. Other figures on this page, including any P&amp;L, are
                    labelled sample data and are not a live book. No single cause is claimed for a move after an
                    event. Information only, not a recommendation or a forecast.
                </p>
                <p className="am-foot-links">
                    <Out href={PRODUCT}>acrossmarkets.app</Out>
                    <Out href={DEMO}>Live demo</Out>
                    <Out href={CLOCK}>Clock</Out>
                    <Link href="/lab">Back to Lab</Link>
                </p>
                <p className="am-footnote">
                    Web app in Astro and TypeScript. iPhone app in Flutter. API in the server, with an engine package
                    and a contracts package. First-party product events in Postgres. The repository is still
                    peersclub/global-market.
                </p>
            </footer>
        </article>
    );
}

function Out({
    href,
    className,
    children,
}: {
    href: string;
    className?: string;
    children: React.ReactNode;
}) {
    return (
        <a className={className ?? 'am-textlink'} href={href} target="_blank" rel="noopener noreferrer">
            {children}
            <span className="am-sr"> (opens in a new tab)</span>
        </a>
    );
}
