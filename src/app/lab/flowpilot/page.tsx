import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { formatDay, gapLabel, labProjects } from '@/data/lab';
import MoveStudio from '@/components/Lab/FlowPilot/MoveStudio';
import RigPicker from '@/components/Lab/FlowPilot/RigPicker';
import ShotPlanner from '@/components/Lab/FlowPilot/ShotPlanner';

function flowpilot() {
    const project = labProjects.find((item) => item.slug === 'flowpilot');
    if (!project?.shot || !project.started) throw new Error('FlowPilot is missing from lab data');
    return { ...project, started: project.started, shot: project.shot };
}

const fp = flowpilot();
if (!fp.shot) throw new Error('FlowPilot shot missing');
const shot = fp.shot;

const title = 'FlowPilot | Lab | Suresh Victor';
const description =
    'An iPhone in a motorized gimbal, turned into a camera robot that performs the move you ask for. In build. Not in the App Store.';

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: '/lab/flowpilot' },
    openGraph: {
        title,
        description,
        type: 'website',
        url: '/lab/flowpilot',
        siteName: 'Suresh Victor',
    },
    twitter: {
        card: 'summary_large_image',
        title,
        description,
    },
};

type TimelineRow =
    | { kind: 'note'; date: string; text: string }
    | { kind: 'market'; date: string; name: string; what: string; source: string };

const timeline: TimelineRow[] = [
    {
        kind: 'note',
        date: fp.started,
        text: `First commit. Same-day commits already included the AI shot planner. Status: ${fp.status}.`,
    },
    {
        kind: 'note',
        date: '2026-08-27',
        text: 'v1.47.0+76 was installed and launched on my iPhone. Hardware smoke on the rig is still owed for later builds.',
    },
    {
        kind: 'note',
        date: '2026-09-22',
        text: 'Latest snapshot: main at v1.55.0+86, 974 tests green, 1 skipped. v1.55 is a structure release, a layered layout, not a feature release.',
    },
    {
        kind: 'note',
        date: '2026-10-25',
        text: '215 commits, at the Lab research note.',
    },
];
for (const event of fp.after) {
    timeline.push({
        kind: 'market',
        date: event.date,
        name: event.name,
        what: event.what,
        source: event.source,
    });
}
timeline.sort((a, b) => a.date.localeCompare(b.date));

const HOW = [
    {
        name: 'Motion',
        text: 'Draw a path, or load a Cine Guide move. A Dart planner turns the stroke into a spline, re-parameterizes it by arc length, and emits eased 30 Hz keyframes.',
    },
    {
        name: 'Camera',
        text: 'The docked iPhone is also the camera: preview, zoom ramps, recording to Photos.',
    },
    {
        name: 'Remote',
        text: 'A second phone is a monitor and control surface over Wi-Fi. Home-screen widgets, Control Center controls, and an Apple Watch app can start and stop a take.',
    },
    {
        name: 'Knowledge',
        text: 'Cine Guide: 21 moves, 52 variants, 6 categories.',
    },
    {
        name: 'Direction',
        text: 'An AI shot planner turns a scene description into a shot list built only from that catalogue. It was smoke-tested via OpenRouter to Claude Sonnet 4.5.',
    },
];

export default function FlowPilotPage() {
    const runsOn = fp.what.slice(fp.what.lastIndexOf('It runs'));

    return (
        <>
            <header className="fp-hero">
                <p className="fp-kicker">
                    <Link href="/lab" className="fp-back">
                        Lab
                    </Link>
                    <span aria-hidden="true">·</span>
                    <span>{fp.status}</span>
                    <span aria-hidden="true">·</span>
                    <span>Not in the App Store</span>
                </p>
                <div className="fp-titleline">
                    <h1>FlowPilot</h1>
                    <svg className="fp-mark" viewBox="0 0 168 36" aria-hidden="true">
                        <line x1="6" y1="30" x2="6" y2="6" stroke="#FFB300" strokeWidth="2" strokeLinecap="round" />
                        <circle cx="6" cy="30" r="3" fill="#FFB300" />
                        <line x1="28" y1="18" x2="160" y2="18" stroke="#FFB300" strokeWidth="2" strokeLinecap="round" />
                        <circle cx="28" cy="18" r="3" fill="#FFB300" />
                    </svg>
                </div>
                <p className="fp-pitch">{fp.oneLine}</p>
                <p className="fp-lead">{fp.lead}</p>
            </header>

            <nav className="fp-sub" aria-label="On this page">
                <a href="#move">Move</a>
                <a href="#why">Why</a>
                <a href="#how">How</a>
                <a href="#planner">Planner</a>
                <a href="#rig">Rig</a>
                <a href="#screen">Screen</a>
                <a href="#dates">Dates</a>
            </nav>

            <section className="fp-section" id="move" aria-labelledby="fp-move-title">
                <h2 id="fp-move-title">Perform a move</h2>
                <p>
                    Draw a stroke, or pick a named move. Playback eases in and out, looping or ping-pong. It is a
                    simulation in the browser.
                </p>
                <MoveStudio />
            </section>

            <section className="fp-section" id="why" aria-labelledby="fp-why-title">
                <h2 id="fp-why-title">Why I built it</h2>
                <p className="fp-why">{fp.why}</p>
                <h3 className="fp-subhead">What it does</h3>
                <p>{fp.what}</p>
            </section>

            <section className="fp-section" id="how" aria-labelledby="fp-how-title">
                <h2 id="fp-how-title">How a take is made</h2>
                <ol className="fp-steps">
                    {HOW.map((step, index) => (
                        <li key={step.name}>
                            <span className="fp-idx">{String(index + 1).padStart(2, '0')}</span>
                            <div>
                                <h3>{step.name}</h3>
                                <p>{step.text}</p>
                            </div>
                        </li>
                    ))}
                </ol>
                <div className="fp-bet">
                    <p className="fp-bet-label">How the move is computed</p>
                    <p className="fp-white">
                        All motion planning happens in Dart. Swift is a dumb keyframe player for DockKit and
                        AVFoundation. No Insta360 SDK, no Bluetooth pairing code in the app, no cloud required for the
                        move itself. DockKit only works while physically docked, the app in the foreground, on
                        DockKit-certified hardware. The non-Pro Insta360 Flow is not certified.
                    </p>
                </div>
                <ul className="fp-stack" aria-label="Stack">
                    {fp.stack.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
            </section>

            <section className="fp-section" id="planner" aria-labelledby="fp-planner-title">
                <h2 id="fp-planner-title">A sample shot list</h2>
                <p>
                    The planner turns a description of the shoot into an ordered list built only from the catalogue.
                    The lists here are pre-written samples, using only the two public names above.
                </p>
                <ShotPlanner />
            </section>

            <section className="fp-section" id="rig" aria-labelledby="fp-rig-title">
                <h2 id="fp-rig-title">Start and stop, from across the room</h2>
                <p>
                    A second phone, home-screen widgets and an Apple Watch app start and stop a take from across the
                    room. Pick a role.
                </p>
                <div className="fp-follow">
                    <RigPicker />
                </div>
            </section>

            <section className="fp-section" id="screen" aria-labelledby="fp-screen-title">
                <h2 id="fp-screen-title">The Cine Guide</h2>
                <div className="fp-screengrid">
                    <figure>
                        <div className="fp-phone">
                            <Image
                                src={shot.src}
                                alt={shot.alt}
                                width={shot.w}
                                height={shot.h}
                                sizes="(max-width: 800px) 90vw, 400px"
                                style={{ width: '100%', height: 'auto' }}
                            />
                        </div>
                        <figcaption>{shot.caption}</figcaption>
                    </figure>
                    <div>
                        <p>
                            Five appearances: Cinema, the default and the one this page uses, plus Studio, Night shoot,
                            Daylight and Gallery. Video has no theme: controls over live video stay on-dark in every
                            appearance.
                        </p>
                        <ul className="fp-appearances" aria-label="Appearances">
                            <li className="is-here">
                                Cinema <small>This page</small>
                            </li>
                            <li>Studio</li>
                            <li>Night shoot</li>
                            <li>Daylight</li>
                            <li>Gallery</li>
                        </ul>
                        <p>
                            Also in the build, and not an App Store release: guided shoot and sessions, LiDAR distance
                            assist, templates, and a set-layout image.
                        </p>
                    </div>
                </div>
            </section>

            <section className="fp-section" id="dates" aria-labelledby="fp-dates-title">
                <h2 id="fp-dates-title">Dates, versions, who came after</h2>
                <dl className="fp-stats">
                    <div>
                        <dt>Moves</dt>
                        <dd>21</dd>
                    </div>
                    <div>
                        <dt>Variants</dt>
                        <dd>52</dd>
                    </div>
                    <div>
                        <dt>Categories</dt>
                        <dd>6</dd>
                    </div>
                    <div>
                        <dt>Tests green, 1 skipped · 22 Sep 2026</dt>
                        <dd className="is-ok">974</dd>
                    </div>
                    <div>
                        <dt>Snapshot that day. A structure release.</dt>
                        <dd className="is-long">v1.55.0+86</dd>
                    </div>
                    <div>
                        <dt>Commits at the 25 Oct 2026 Lab note</dt>
                        <dd>215</dd>
                    </div>
                </dl>

                <ol className="fp-time">
                    {timeline.map((row) =>
                        row.kind === 'market' ? (
                            <li key={row.date + row.name} className="is-market">
                                <time dateTime={row.date}>{formatDay(row.date)}</time>
                                <span className="fp-gap"> {gapLabel(fp.started, row.date)}</span>
                                <p>
                                    <a className="fp-ext" href={row.source} target="_blank" rel="noopener noreferrer">
                                        {row.name}
                                        <span className="fp-sr"> (opens in a new tab)</span>
                                    </a>{' '}
                                    {row.what}
                                </p>
                            </li>
                        ) : (
                            <li key={row.date + row.text}>
                                <time dateTime={row.date}>{formatDay(row.date)}</time>
                                <p>{row.text}</p>
                            </li>
                        ),
                    )}
                </ol>

                <p className="fp-before">
                    <strong>Already there before me.</strong> {fp.before}
                </p>

                <h3 className="fp-subhead">Still open</h3>
                <ul className="fp-open">
                    <li>Hardware smoke on the rig is still owed for builds after v1.47.0+76.</li>
                    <li>The two-phone Wi-Fi remote is built. A real-LAN check with two phones is still pending.</li>
                    <li>
                        Google sign-in and Drive backup exist in the code. As of 22 Sep 2026, several of those flows
                        were still untested on hardware.
                    </li>
                </ul>
            </section>

            <footer className="fp-close">
                <p className="fp-white">{runsOn}</p>
                <p>Solo build. Started {formatDay(fp.started)}.</p>
                <Link href="/lab" className="fp-backlink">
                    Back to the Lab
                </Link>
            </footer>
        </>
    );
}
