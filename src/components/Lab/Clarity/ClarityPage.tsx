import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { labProjects, formatDay, gapLabel } from '@/data/lab';
import DecisionGraph from './DecisionGraph';
import DriftBoard from './DriftBoard';

const clarity = labProjects.find(p => p.slug === 'clarity');
const siteUrl = clarity?.url;
const credit = clarity?.credit;
const shot = clarity?.shot;

if (!clarity || !siteUrl || !credit || !shot || !clarity.started) {
    throw new Error('Clarity is missing from the Lab data');
}

const page = { project: { ...clarity, started: clarity.started }, siteUrl, credit, shot };
const APP_URL = 'https://clarity-ai-product.vercel.app';

const toc = [
    ['drift', 'Drift'],
    ['work', 'What'],
    ['how', 'How'],
    ['investigate', 'Investigate'],
    ['after', 'After'],
] as const;

const steps = [
    {
        n: '01',
        title: 'Connect',
        body: 'Connect work tools and build a semantic and causal graph of decisions, reasoning, and outcomes.',
    },
    {
        n: '02',
        title: 'Morning memo',
        body: 'A daily briefing on where execution has drifted.',
    },
    {
        n: '03',
        title: 'Investigate',
        body: 'An AI co-pilot that traces a drift signal back to its cause.',
    },
] as const;

function Out({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
    return (
        <a className={className} href={href} target="_blank" rel="noopener noreferrer">
            {children}
            <span className="cl-sr"> (opens in a new tab)</span>
        </a>
    );
}

export default function ClarityPage() {
    return (
        <>
            <div className="cl-top">
                <header className="cl-mast">
                    <div className="cl-wrap cl-mast-row">
                        <Link href="/lab" className="cl-back">
                            Back to Lab
                        </Link>
                        <p className="cl-word">Clarity</p>
                        <p className="cl-mast-links">
                            <span className="cl-live">Live</span>
                            <Out href={page.siteUrl}>needclarity.ai</Out>
                        </p>
                    </div>
                </header>

                <nav className="cl-local" aria-label="On this page">
                    <div className="cl-wrap">
                        <ul className="cl-toc">
                            {toc.map(([id, label]) => (
                                <li key={id}>
                                    <a href={`#${id}`}>{label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </nav>

                <div className="cl-hero">
                    <div className="cl-wrap">
                        <p className="cl-kicker">Early warning</p>
                        <h1>{page.project.oneLine}</h1>
                        <dl className="cl-meta">
                            <div>
                                <dt>Started</dt>
                                <dd>
                                    {formatDay(page.project.started)}
                                    <span>First commit</span>
                                </dd>
                            </div>
                            <div>
                                <dt>Status</dt>
                                <dd>{page.project.status}</dd>
                            </div>
                            <div>
                                <dt>Credit</dt>
                                <dd>{page.credit}</dd>
                            </div>
                            <div>
                                <dt>Public site</dt>
                                <dd>
                                    <Out href={page.siteUrl}>needclarity.ai</Out>
                                </dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </div>

            <section className="cl-section" id="drift" aria-labelledby="drift-title">
                <div className="cl-wrap">
                    <p className="cl-kicker">01 — Sample</p>
                    <h2 id="drift-title">From the decision to the memo</h2>
                    <p className="cl-lede">
                        Step through the sample. The decision stays. Later events move off it, and the last day is the morning memo.
                    </p>
                    <DriftBoard />
                </div>
            </section>

            <section className="cl-section" id="work" aria-labelledby="work-title">
                <div className="cl-wrap cl-work">
                    <div>
                        <p className="cl-kicker">02</p>
                        <h2 id="work-title">What it does</h2>
                        <p>{page.project.what}</p>
                        <h3>Why we built it</h3>
                        <p>{page.project.why}</p>
                        <p className="cl-credit">{page.credit}</p>
                    </div>
                    <figure className="cl-shot">
                        <Image
                            src={page.shot.src}
                            alt={page.shot.alt}
                            width={page.shot.w}
                            height={page.shot.h}
                            sizes="(max-width: 800px) 100vw, 1120px"
                        />
                        <figcaption>
                            <Out href={page.siteUrl}>{page.shot.caption}</Out>
                        </figcaption>
                    </figure>
                </div>
            </section>

            <section className="cl-section" id="how" aria-labelledby="how-title">
                <div className="cl-wrap">
                    <p className="cl-kicker">03</p>
                    <h2 id="how-title">How it works</h2>
                    <ol className="cl-steps">
                        {steps.map(step => (
                            <li key={step.n}>
                                <span className="cl-num">{step.n}</span>
                                <div>
                                    <h3>{step.title}</h3>
                                    <p>{step.body}</p>
                                </div>
                            </li>
                        ))}
                    </ol>

                    <h3 className="cl-subhead">Also documented in the product</h3>
                    <p className="cl-note">
                        Dashboard, organization health scoring, a timeline of org events, and a decision log of strategic decisions, the reasoning, and what came of them. Lenses for People, Projects, Money, and Company, plus a knowledge base. Six themes; Midnight is the default, and it is the theme of this page.
                    </p>
                    <p className="cl-note">
                        The public note names Slack and Gmail. Also documented in the product: Linear, GitHub, HubSpot, Gong, Notion, and Jira.
                    </p>
                    <p className="cl-note">
                        Clarity Mobile is a Flutter thin client on TestFlight, v1.1.0+7 as of 10 Aug 2026. It is an iOS companion to the live API. Android was not built, and it is not an App Store product.
                    </p>

                    <h3 className="cl-subhead">Stack named on the Lab</h3>
                    <ul className="cl-stack">
                        {page.project.stack.map(item => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                    <p className="cl-note">
                        Also documented in the product: Next.js 16, React 19, Prisma, Redis, NextAuth, Casbin, and Vercel.
                    </p>
                </div>
            </section>

            <section className="cl-section" id="investigate" aria-labelledby="investigate-title">
                <div className="cl-wrap">
                    <p className="cl-kicker">04 — Sample</p>
                    <h2 id="investigate-title">Trace a signal back</h2>
                    <p className="cl-lede">
                        A small sample graph of the same story. Choose a node. The drifted outcome and the morning memo open the investigate trace.
                    </p>
                    <DecisionGraph />
                </div>
            </section>

            <section className="cl-section" id="after" aria-labelledby="after-title">
                <div className="cl-wrap">
                    <p className="cl-kicker">05</p>
                    <h2 id="after-title">Who came after</h2>
                    <p className="cl-pull">{page.project.lead}</p>
                    <ol className="cl-runs">
                        {page.project.after.map(event => (
                            <li key={event.name} className={event.key ? 'is-key' : undefined}>
                                <span className="cl-run-gap">{gapLabel(page.project.started, event.date)}</span>
                                <div>
                                    <p className="cl-run-name">
                                        <Out href={event.source}>{event.name}</Out>
                                        {event.key && <span className="cl-key">Key later event</span>}
                                    </p>
                                    <p className="cl-run-what">{event.what}</p>
                                    <p className="cl-run-date">{formatDay(event.date)}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                    <div className="cl-before">
                        <h3>Already there before me.</h3>
                        <p>{page.project.before}</p>
                    </div>
                    <p className="cl-note">Start dates are first commits in each repository. Every later launch links to its source.</p>
                </div>
            </section>

            <footer className="cl-close">
                <div className="cl-wrap">
                    <p className="cl-kicker">The product</p>
                    <h2>Open the product</h2>
                    <div className="cl-actions">
                        <Out className="cl-btn cl-btn-primary" href={page.siteUrl}>
                            needclarity.ai
                        </Out>
                        <Out className="cl-btn" href={APP_URL}>
                            Product app
                        </Out>
                    </div>
                    <p className="cl-note">
                        The Lab links to needclarity.ai. The app is at clarity-ai-product.vercel.app.
                    </p>
                    <p className="cl-return">
                        <Link href="/lab">Back to the Lab</Link>
                    </p>
                </div>
            </footer>
        </>
    );
}
