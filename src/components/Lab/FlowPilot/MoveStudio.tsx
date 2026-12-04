'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { SAMPLE_MOVES, moveById, type MoveId, type Pt } from './moves';
import { arcLengths, catmullRom, clamp01, easeInOutCubic, pingpong, pointAt, toSvgPath } from './path';

const DURATION = 4000;
const FRAMES = 120;

type Selection = MoveId | 'stroke';
type PlayMode = 'pingpong' | 'loop';

function MoveGlyph({ id }: { id: MoveId }) {
    const vertical = id === 'tilt-up';
    return (
        <svg className="fp-glyph" viewBox="0 0 36 36" aria-hidden="true">
            {vertical ? (
                <>
                    <line x1="18" y1="28" x2="18" y2="8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="18" cy="28" r="2.5" fill="currentColor" />
                </>
            ) : (
                <>
                    <line x1="7" y1="18" x2="29" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="7" cy="18" r="2.5" fill="currentColor" />
                </>
            )}
        </svg>
    );
}

function drawHead(ctx: CanvasRenderingContext2D, x: number, y: number, angle: number) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#FFB300';
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.roundRect(-16, -10, 32, 20, 4);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(8, 0, 4.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
}

export default function MoveStudio() {
    const helpId = useId();
    const liveId = useId();
    const finderRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const rangeRef = useRef<HTMLInputElement>(null);
    const trackRef = useRef<HTMLSpanElement>(null);
    const frameRef = useRef<HTMLSpanElement>(null);
    const paintRef = useRef<() => void>(() => {});
    const progressRef = useRef(0);
    const startedAtRef = useRef<number | null>(null);
    const cursorRef = useRef<Pt>({ x: 0.5, y: 0.5 });
    const draftRef = useRef<Pt[]>([]);
    const drawingRef = useRef(false);
    const pointsRef = useRef<Pt[]>(SAMPLE_MOVES[0].points);
    const playingRef = useRef(false);
    const reducedRef = useRef(false);
    const modeRef = useRef<PlayMode>('pingpong');
    const drawArmedRef = useRef(false);

    const [selected, setSelected] = useState<Selection>('tilt-up');
    const [stroke, setStroke] = useState<Pt[] | null>(null);
    const [draft, setDraft] = useState<Pt[]>([]);
    const [drawArmed, setDrawArmed] = useState(false);
    const [playing, setPlaying] = useState(false);
    const [mode, setMode] = useState<PlayMode>('pingpong');
    const [reduced, setReduced] = useState(false);
    const [live, setLive] = useState('');

    const committed: Pt[] =
        selected === 'stroke' && stroke ? stroke : moveById(selected === 'stroke' ? 'tilt-up' : selected).points;
    const visible = drawArmed && draft.length > 0 ? draft : committed;

    pointsRef.current = visible;
    playingRef.current = playing;
    reducedRef.current = reduced;
    modeRef.current = mode;
    drawArmedRef.current = drawArmed;
    draftRef.current = draft;

    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        const apply = () => {
            reducedRef.current = mq.matches;
            setReduced(mq.matches);
            if (mq.matches) setPlaying(false);
        };
        apply();
        mq.addEventListener('change', apply);
        return () => mq.removeEventListener('change', apply);
    }, []);

    useEffect(() => {
        const onSelect = (event: Event) => {
            const id = (event as CustomEvent<string>).detail;
            if (id !== 'tilt-up' && id !== 'room-sweep') return;
            choose(id);
            const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            document.getElementById('move')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
            document.getElementById(`fp-move-${id}`)?.focus({ preventScroll: true });
        };
        window.addEventListener('fp-select-move', onSelect);
        return () => window.removeEventListener('fp-select-move', onSelect);
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        let raf = 0;
        let stop = false;

        const draw = (now: number) => {
            if (stop) return;
            cancelAnimationFrame(raf);
            const w = canvas.clientWidth;
            const h = canvas.clientHeight;
            if (w < 2 || h < 2) {
                if (playingRef.current && !reducedRef.current && !stop) raf = requestAnimationFrame(draw);
                return;
            }
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const bw = Math.round(w * dpr);
            const bh = Math.round(h * dpr);
            if (canvas.width !== bw || canvas.height !== bh) {
                canvas.width = bw;
                canvas.height = bh;
            }
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, w, h);

            ctx.strokeStyle = '#2C2C2E';
            ctx.lineWidth = 1;
            ctx.beginPath();
            for (const t of [1 / 3, 2 / 3]) {
                ctx.moveTo(Math.round(w * t) + 0.5, 0);
                ctx.lineTo(Math.round(w * t) + 0.5, h);
                ctx.moveTo(0, Math.round(h * t) + 0.5);
                ctx.lineTo(w, Math.round(h * t) + 0.5);
            }
            ctx.stroke();

            const pts = pointsRef.current;
            if (pts.length >= 2) {
                ctx.strokeStyle = '#FFB300';
                ctx.lineWidth = 2.25;
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';
                ctx.beginPath();
                pts.forEach((p, i) => {
                    const x = p.x * w;
                    const y = p.y * h;
                    if (i === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                });
                ctx.stroke();
            }

            const isPlaying = playingRef.current && !reducedRef.current;
            if (isPlaying) {
                if (startedAtRef.current == null) {
                    startedAtRef.current = now - progressRef.current * DURATION;
                }
                const elapsed = now - startedAtRef.current;
                progressRef.current =
                    modeRef.current === 'loop' ? (elapsed % DURATION) / DURATION : pingpong(elapsed, DURATION);
            }

            const linear = progressRef.current;
            const eased = easeInOutCubic(linear);
            if (trackRef.current) trackRef.current.style.transform = `scaleX(${eased})`;
            if (frameRef.current) frameRef.current.textContent = `${Math.round(linear * FRAMES)} / ${FRAMES}`;
            if (rangeRef.current && document.activeElement !== rangeRef.current) {
                rangeRef.current.value = String(Math.round(linear * 1000));
            }

            const drawingNow = drawArmedRef.current && draftRef.current.length > 0;
            if (!drawingNow && pts.length >= 2) {
                const acc = arcLengths(pts);
                const total = acc[acc.length - 1] ?? 0;
                const head = pointAt(pts, acc, eased * total);
                ctx.fillStyle = '#FFB300';
                ctx.beginPath();
                ctx.arc(pts[0].x * w, pts[0].y * h, 4, 0, Math.PI * 2);
                ctx.fill();
                drawHead(ctx, head.x * w, head.y * h, head.angle);
            }

            if (drawArmedRef.current) {
                const c = cursorRef.current;
                ctx.strokeStyle = 'rgba(255, 179, 0, 0.9)';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.arc(c.x * w, c.y * h, 10, 0, Math.PI * 2);
                ctx.moveTo(c.x * w - 16, c.y * h);
                ctx.lineTo(c.x * w + 16, c.y * h);
                ctx.moveTo(c.x * w, c.y * h - 16);
                ctx.lineTo(c.x * w, c.y * h + 16);
                ctx.stroke();
            }

            if (isPlaying) raf = requestAnimationFrame(draw);
        };

        paintRef.current = () => {
            cancelAnimationFrame(raf);
            draw(performance.now());
        };
        finderRef.current?.setAttribute('data-ready', 'true');
        const ro = new ResizeObserver(() => {
            if (!playingRef.current) draw(performance.now());
        });
        ro.observe(canvas);
        draw(performance.now());

        return () => {
            stop = true;
            cancelAnimationFrame(raf);
            ro.disconnect();
        };
    }, [playing, reduced]);

    useEffect(() => {
        paintRef.current();
    }, [draft, stroke, selected, drawArmed, mode]);

    useEffect(() => {
        const el = finderRef.current;
        if (!el) return;
        const io = new IntersectionObserver(([entry]) => {
            if (!entry?.isIntersecting && playingRef.current) setPlaying(false);
        });
        io.observe(el);
        return () => io.disconnect();
    }, []);

    function choose(id: Selection) {
        setSelected(id);
        setDrawArmed(false);
        setDraft([]);
        draftRef.current = [];
        drawingRef.current = false;
        progressRef.current = 0;
        startedAtRef.current = null;
        setPlaying(false);
        if (id === 'stroke') setLive('Your sample stroke. Paused at the start.');
        else setLive(`${moveById(id).name}. Sample path, paused at the start.`);
    }

    function onPlay() {
        if (reducedRef.current) {
            const next = progressRef.current > 0.5 ? 0 : 1;
            progressRef.current = next;
            startedAtRef.current = null;
            setPlaying(false);
            setLive(next === 1 ? 'End of the sample path.' : 'Start of the sample path.');
            paintRef.current();
            return;
        }
        const next = !playingRef.current;
        if (next) {
            if (progressRef.current >= 0.999) progressRef.current = 0;
            startedAtRef.current = null;
            setLive('Playing the sample path.');
        } else {
            setLive('Paused.');
        }
        setPlaying(next);
    }

    function onMode(next: PlayMode) {
        modeRef.current = next;
        startedAtRef.current = null;
        setMode(next);
        setLive(next === 'loop' ? 'Looping playback.' : 'Ping-pong playback.');
    }

    function armDraw() {
        setPlaying(false);
        startedAtRef.current = null;
        setDrawArmed(true);
        setDraft([]);
        draftRef.current = [];
        cursorRef.current = { x: 0.5, y: 0.5 };
        setLive('Draw mode. Arrow keys move. Enter places a point. A pointer stroke commits when you lift.');
        requestAnimationFrame(() => finderRef.current?.focus());
    }

    function cancelDraw() {
        setDrawArmed(false);
        setDraft([]);
        draftRef.current = [];
        drawingRef.current = false;
        setLive('Draw cancelled.');
    }

    function commitStroke(raw: Pt[]) {
        if (raw.length < 2) {
            setLive('That stroke is too short. Draw a longer path.');
            return;
        }
        const spline = catmullRom(raw);
        setStroke(spline);
        setSelected('stroke');
        setDrawArmed(false);
        setDraft([]);
        draftRef.current = [];
        progressRef.current = 0;
        startedAtRef.current = null;
        setPlaying(false);
        setLive('Sample stroke ready. It is a spline, then eased along its length. Press play.');
    }

    function finishKeyboardStroke() {
        commitStroke(draftRef.current);
    }

    function localPoint(event: React.PointerEvent): Pt {
        const rect = finderRef.current?.getBoundingClientRect();
        if (!rect || rect.width === 0 || rect.height === 0) return { x: 0.5, y: 0.5 };
        return {
            x: clamp01((event.clientX - rect.left) / rect.width),
            y: clamp01((event.clientY - rect.top) / rect.height),
        };
    }

    function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
        if (!drawArmed) return;
        if (event.pointerType === 'mouse' && event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        drawingRef.current = true;
        setPlaying(false);
        const p = localPoint(event);
        cursorRef.current = p;
        draftRef.current = [p];
        setDraft([p]);
    }

    function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
        if (!drawArmed || !drawingRef.current) return;
        const p = localPoint(event);
        const last = draftRef.current[draftRef.current.length - 1];
        cursorRef.current = p;
        if (last && Math.hypot(last.x - p.x, last.y - p.y) < 0.01) return;
        if (draftRef.current.length >= 360) return;
        const next = [...draftRef.current, p];
        draftRef.current = next;
        setDraft(next);
    }

    function onPointerUp() {
        if (!drawingRef.current) return;
        drawingRef.current = false;
        commitStroke(draftRef.current);
    }

    function dropPoint() {
        const next = [...draftRef.current, { ...cursorRef.current }].slice(0, 360);
        draftRef.current = next;
        setDraft(next);
        setLive(
            next.length < 2
                ? 'First point placed. Add another, then finish the stroke.'
                : `${next.length} points placed. Finish the stroke when you are done.`,
        );
    }

    function undoPoint() {
        const next = draftRef.current.slice(0, -1);
        draftRef.current = next;
        setDraft(next);
        setLive(next.length === 0 ? 'Stroke cleared.' : `${next.length} points left.`);
    }

    function onFinderKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
        if (!drawArmed && (event.key === ' ' || event.key === 'Enter')) {
            event.preventDefault();
            onPlay();
            return;
        }
        if (!drawArmed) return;
        const step = event.shiftKey ? 0.06 : 0.03;
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            dropPoint();
            return;
        }
        if (event.key === 'Escape') {
            event.preventDefault();
            cancelDraw();
            return;
        }
        if (event.key === 'Backspace') {
            event.preventDefault();
            undoPoint();
            return;
        }
        let dx = 0;
        let dy = 0;
        if (event.key === 'ArrowLeft') dx = -step;
        else if (event.key === 'ArrowRight') dx = step;
        else if (event.key === 'ArrowUp') dy = -step;
        else if (event.key === 'ArrowDown') dy = step;
        else return;
        event.preventDefault();
        cursorRef.current = {
            x: clamp01(cursorRef.current.x + dx),
            y: clamp01(cursorRef.current.y + dy),
        };
        paintRef.current();
    }

    function onScrub(event: React.ChangeEvent<HTMLInputElement>) {
        progressRef.current = Number(event.target.value) / 1000;
        startedAtRef.current = null;
        if (playingRef.current) setPlaying(false);
        else paintRef.current();
    }

    function onCatalogKeyDown(event: React.KeyboardEvent) {
        const ids: Selection[] = [...SAMPLE_MOVES.map((m) => m.id), ...(stroke ? (['stroke'] as const) : [])];
        const index = Math.max(0, ids.indexOf(selected));
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp' && event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') {
            return;
        }
        event.preventDefault();
        const dir = event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1 : -1;
        const next = ids[(index + dir + ids.length) % ids.length];
        choose(next);
        requestAnimationFrame(() => document.getElementById(next === 'stroke' ? 'fp-move-stroke' : `fp-move-${next}`)?.focus());
    }

    const activeMove = selected === 'stroke' ? null : moveById(selected);
    const statusWord = drawArmed ? 'Draw' : playing ? 'Playing' : 'Paused';

    return (
        <div className="fp-studio">
            <div className="fp-catalog">
                <h3 id="fp-catalog-label">Cine Guide, a sample</h3>
                <p>
                    The catalogue has 21 moves, 52 variants and 6 categories. These two names are the ones in the Lab
                    text. This is not the full list.
                </p>
                <div
                    role="radiogroup"
                    aria-labelledby="fp-catalog-label"
                    className="fp-moves"
                    onKeyDown={onCatalogKeyDown}
                >
                    {SAMPLE_MOVES.map((move) => {
                        const on = selected === move.id;
                        return (
                            <button
                                key={move.id}
                                id={`fp-move-${move.id}`}
                                type="button"
                                role="radio"
                                aria-checked={on}
                                tabIndex={on ? 0 : -1}
                                className={on ? 'fp-move is-on' : 'fp-move'}
                                onClick={() => choose(move.id)}
                            >
                                <MoveGlyph id={move.id} />
                                <span>
                                    <strong>{move.name}</strong>
                                    <span className="fp-read">Sample reading. {move.reads}</span>
                                </span>
                            </button>
                        );
                    })}
                    {stroke && (
                        <button
                            id="fp-move-stroke"
                            type="button"
                            role="radio"
                            aria-checked={selected === 'stroke'}
                            tabIndex={selected === 'stroke' ? 0 : -1}
                            className={selected === 'stroke' ? 'fp-move is-on' : 'fp-move'}
                            onClick={() => choose('stroke')}
                        >
                            <span className="fp-glyph fp-glyph--stroke" aria-hidden="true" />
                            <span>
                                <strong>Your stroke</strong>
                                <span className="fp-read">The path you drew in the viewfinder.</span>
                            </span>
                        </button>
                    )}
                </div>
            </div>

            <div className="fp-stage-col">
                <div
                    ref={finderRef}
                    className={drawArmed ? 'fp-finder is-draw' : 'fp-finder'}
                    tabIndex={0}
                    role="group"
                    aria-label="Viewfinder. Space plays the sample. In draw mode, arrow keys move and Enter places a point."
                    aria-describedby={helpId}
                    onKeyDown={onFinderKeyDown}
                    onPointerDown={onPointerDown}
                    onPointerMove={onPointerMove}
                    onPointerUp={onPointerUp}
                    onPointerCancel={onPointerUp}
                >
                    <svg className="fp-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                        {visible.length >= 2 && (
                            <path d={toSvgPath(visible)} fill="none" stroke="#FFB300" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                        )}
                    </svg>
                    <canvas ref={canvasRef} aria-hidden="true" />
                    <div className="fp-finder-chrome">
                        <span className="fp-finder-tag">
                            <span className={`fp-pip${playing && !drawArmed ? ' is-on' : ''}`} aria-hidden="true" />
                            Sample
                        </span>
                        <span>{statusWord}</span>
                    </div>
                    <div className="fp-corners" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                        <span />
                    </div>
                </div>

                <div className="fp-ease" aria-hidden="true">
                    <span ref={trackRef} />
                </div>

                <div className="fp-readout">
                    <span>
                        Sample keyframe <span ref={frameRef}>0 / {FRAMES}</span>
                    </span>
                    <span className="fp-hz">30 Hz</span>
                </div>

                <label className="fp-scrub">
                    <span>Sample progress</span>
                    <input
                        ref={rangeRef}
                        type="range"
                        min={0}
                        max={1000}
                        defaultValue={0}
                        onChange={onScrub}
                        aria-valuemin={0}
                        aria-valuemax={1000}
                        aria-label="Sample progress along the path"
                    />
                </label>

                <div className="fp-controls">
                    <button type="button" className="fp-btn fp-btn--amber" aria-pressed={playing} onClick={onPlay}>
                        {playing ? 'Pause' : 'Play'}
                    </button>
                    <div role="radiogroup" aria-label="Playback" className="fp-seg">
                        <button type="button" role="radio" aria-checked={mode === 'pingpong'} className="fp-btn" onClick={() => onMode('pingpong')}>
                            Ping-pong
                        </button>
                        <button type="button" role="radio" aria-checked={mode === 'loop'} className="fp-btn" onClick={() => onMode('loop')}>
                            Loop
                        </button>
                    </div>
                    {drawArmed ? (
                        <>
                            <button type="button" className="fp-btn fp-btn--amber" onClick={finishKeyboardStroke}>
                                Finish stroke
                            </button>
                            <button type="button" className="fp-btn" onClick={cancelDraw}>
                                Cancel
                            </button>
                        </>
                    ) : (
                        <button type="button" className="fp-btn" aria-pressed={false} onClick={armDraw}>
                            Draw a stroke
                        </button>
                    )}
                </div>

                <p id={helpId} className="fp-note">
                    {activeMove
                        ? `Sample reading. ${activeMove.reads} `
                        : 'Your stroke, turned into a sample spline. '}
                    Simulation only. Nothing here talks to DockKit or a gimbal. With reduced motion, Play jumps between
                    the start and the end instead of travelling.
                </p>
                <ol className="fp-pipe" aria-label="Sample of the motion pipeline">
                    <li>Stroke</li>
                    <li>Spline</li>
                    <li>Arc length</li>
                    <li>Ease-in-out</li>
                    <li>30 Hz</li>
                </ol>
                <p className="fp-note">
                    A sample of the pipeline. In the app, a Dart planner turns the stroke into a spline, re-parameterizes
                    it by arc length, and emits eased 30 Hz keyframes. Swift plays those keyframes. This counter is a
                    sample clock at that rate, over 4 seconds.
                </p>
                <p id={liveId} className="fp-sr" aria-live="polite">
                    {live}
                </p>
            </div>
        </div>
    );
}
