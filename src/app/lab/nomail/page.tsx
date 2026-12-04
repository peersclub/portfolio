import type { Metadata } from 'next';
import Link from 'next/link';
import InboxTriage from '@/components/Lab/NoMail/InboxTriage';
import PhoneFrame from '@/components/Lab/NoMail/PhoneFrame';
import PlaybookWalk from '@/components/Lab/NoMail/PlaybookWalk';
import { INSIGHT_ROWS } from '@/components/Lab/NoMail/sample';
import './nomail.css';

const ONE_LINE =
    'An email client that reads Gmail and hands back what you have to do: what is arriving, what is due, what renews.';

const WHY =
    'Most of what lands in an inbox isn’t a conversation. It is an order, a bill or a renewal, and the one thing you need from it is buried inside the email. I wanted the inbox to hand that thing back.';

const WHAT =
    'It reads Gmail without changing it and pulls out deliveries, bills, subscriptions with their yearly cost, renewals and invites. Each one comes with the action it needs: track, pay, manage or join. When an email doesn’t match a shape it knows, AI writes a new rule for that sender, so the next sync handles it without AI. It never sends, moves or deletes mail. It runs on my iPhone and isn’t public yet: its Google sign-in is still in testing mode.';

const LEAD =
    'Almost five months before Google announced an AI Inbox for Gmail that surfaces bills due and deliveries.';

const AFTER_NOTE =
    'The first version, with orders, bills and subscriptions, went in on 21 August 2025. I put it down and rebuilt it as NoMail in August 2026, so the date here is the first commit, not the rebuild.';

const GMAIL_SOURCE =
    'https://techcrunch.com/2026/01/08/gmail-debuts-a-personalized-ai-inbox-ai-overviews-in-search-and-more';

const DESCRIPTION = `${ONE_LINE} In build.`;

export const metadata: Metadata = {
    title: 'NoMail | Suresh Victor',
    description: DESCRIPTION,
    alternates: { canonical: '/lab/nomail' },
    openGraph: {
        title: 'NoMail | Suresh Victor',
        description: DESCRIPTION,
        type: 'website',
        url: '/lab/nomail',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'NoMail | Suresh Victor',
        description: DESCRIPTION,
    },
};

const STEPS = [
    {
        title: 'Read-only',
        body: 'Gmail is a backend, not a surface. Access is read-only.',
    },
    {
        title: 'Known shapes',
        body: 'Hand-written rules extract known shapes. A learned playbook handles shapes the app was taught before.',
    },
    {
        title: 'A new recipe',
        body: 'AI audits results, writes a daily brief, and for anything still unrecognised writes a new recipe. That recipe runs on the next sync without AI. Every AI step is optional: with no key, rules carry the load.',
    },
    {
        title: 'Corrections',
        body: 'Three layers sit in Settings. All of them are visible and reversible. None of them delete mail: AI audit, user corrections, link feedback.',
    },
    {
        title: 'The action',
        body: 'Track, pay, manage, or join opens the app you actually have, through a deep link. NoMail does not send, move, or delete mail.',
    },
];

export default function NoMailPage() {
    return (
        <article className="nm-page">
            <div className="nm-wrap">
                <header className="nm-top">
                    <Link href="/lab" className="nm-back">
                        ← Lab
                    </Link>
                    <p className="nm-status">In build</p>
                </header>

                <div className="nm-title">
                    <h1>NoMail</h1>
                    <p className="nm-lede">{ONE_LINE}</p>
                    <p className="nm-meta">Started 21 August 2025. Solo project.</p>
                    <nav className="nm-toc" aria-label="On this page">
                        <a href="#why">Why</a>
                        <a href="#inbox">Sample inbox</a>
                        <a href="#playbook">Learned playbook</a>
                        <a href="#how">How it works</a>
                        <a href="#dates">Dates</a>
                    </nav>
                </div>

                <div className="nm-specimen">
                    <ul className="nm-rows" aria-label="What it pulls out of the inbox">
                        {INSIGHT_ROWS.map(row => (
                            <li key={row.name}>
                                {row.name}
                                <span>{row.action}</span>
                            </li>
                        ))}
                    </ul>
                    <figure className="nm-stage">
                        <PhoneFrame />
                        <figcaption>
                            Light glass frame of the four tabs. Sample data. Not a screenshot — there is no
                            public build.
                        </figcaption>
                    </figure>
                    <div className="nm-aside">
                        <p className="nm-aside-strong">Read-only. Never sends, moves, or deletes mail.</p>
                        <p className="nm-body">
                            It runs on my iPhone and isn’t public yet: its Google sign-in is still in testing
                            mode.
                        </p>
                    </div>
                </div>

                <section className="nm-section" id="why" aria-labelledby="nm-why">
                    <h2 id="nm-why">Why</h2>
                    <p className="nm-why">{WHY}</p>
                    <p className="nm-body">{WHAT}</p>
                </section>

                <section className="nm-section" id="inbox" aria-labelledby="nm-inbox">
                    <h2 id="nm-inbox">Sample inbox</h2>
                    <p className="nm-intro">
                        Five fictional messages. Keep one, mark the shape wrong, or open its action. Actions
                        stay on this page. Nothing here connects to a mailbox, and mail is not deleted.
                    </p>
                    <InboxTriage />
                </section>

                <section className="nm-section" id="playbook" aria-labelledby="nm-playbook">
                    <h2 id="nm-playbook">Learned playbook</h2>
                    <p className="nm-intro">
                        A walkthrough of a message that does not match a shape. A new sender rule is written,
                        and the next message is extracted without AI. Not a live model. No model is called
                        from this page.
                    </p>
                    <PlaybookWalk />
                </section>

                <section className="nm-section" id="how" aria-labelledby="nm-how">
                    <h2 id="nm-how">How it works</h2>
                    <ol className="nm-steps">
                        {STEPS.map((step, index) => (
                            <li key={step.title}>
                                <span className="nm-step-no">{String(index + 1).padStart(2, '0')}</span>
                                <div>
                                    <h3>{step.title}</h3>
                                    <p>{step.body}</p>
                                </div>
                            </li>
                        ))}
                    </ol>

                    <h3 className="nm-subhead">What comes back</h3>
                    <ul className="nm-returned">
                        {INSIGHT_ROWS.map(row => (
                            <li key={row.name}>
                                {row.name}
                                <span>{row.action}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="nm-also">Also pulled out: meetings, travel, refunds.</p>
                    <p className="nm-also">
                        Money, as of 5 August 2026: price-hike detection, a money-drift counter, yearly
                        subscription cost, and a pre-scan cost estimate. Alerts for renewals, bills, and
                        returns. More than one account. iPhone and iPad.
                    </p>
                    <dl className="nm-facts">
                        <div>
                            <dt>Tests</dt>
                            <dd>475 green, as of 5 August 2026</dd>
                        </div>
                        <div>
                            <dt>Tabs</dt>
                            <dd>Today · Money · Timeline · Settings</dd>
                        </div>
                        <div>
                            <dt>Status</dt>
                            <dd>In build</dd>
                        </div>
                    </dl>
                </section>

                <section className="nm-section" id="dates" aria-labelledby="nm-dates">
                    <h2 id="nm-dates">Dates</h2>
                    <p className="nm-intro">{LEAD}</p>
                    <ol className="nm-dates">
                        <li>
                            <time dateTime="2025-08-21">21 August 2025</time>
                            <p>
                                First commit. Orders, bills and subscriptions were already there, plus an AI
                                service.
                            </p>
                        </li>
                        <li>
                            <time dateTime="2026-01-08">8 January 2026</time>
                            <p>
                                Gmail AI Inbox was announced, with suggested to-dos, such as a bill due
                                tomorrow, and catch-up updates, such as an order delivered.
                            </p>
                            <a className="nm-source" href={GMAIL_SOURCE} target="_blank" rel="noopener noreferrer">
                                TechCrunch, 8 January 2026
                            </a>
                        </li>
                        <li>
                            <time dateTime="2026-08-01">1 August 2026</time>
                            <p>Renamed NoMail.</p>
                        </li>
                        <li>
                            <time dateTime="2026-08">August 2026</time>
                            <p>{AFTER_NOTE}</p>
                        </li>
                    </ol>
                    <p className="nm-body nm-follow">
                        Gmail already put packages arriving that day at the top of the inbox, and from July
                        2025 it had a page for unsubscribing from mailing lists. Shortwave and Superhuman
                        already summarised email with AI.
                    </p>
                    <p className="nm-body">
                        Flutter, iOS-first, with Provider. Gmail API, read-only. Claude via OpenRouter.
                        Self-learning extraction rules. Deep links through url_launcher.
                    </p>
                </section>

                <footer className="nm-end">
                    <p>Solo project. In build. No public site. Sign-in is still in testing mode.</p>
                    <Link href="/lab" className="nm-btn nm-btn-accent">
                        Back to Lab
                    </Link>
                </footer>
            </div>
        </article>
    );
}
