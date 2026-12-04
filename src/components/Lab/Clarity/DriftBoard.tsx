'use client';

import { useId, useRef, useState } from 'react';
import SampleMark from './SampleMark';
import { SAMPLE_ORG, driftLabel, driftSteps, driftTone, sampleDecision } from './sample';

const VB_W = 720;
const VB_H = 292;
const X0 = 72;
const X1 = 688;
const BASE = 78;
const LAST_DAY = driftSteps[driftSteps.length - 1].day;

function xOf(day: number): number {
    return X0 + (day / LAST_DAY) * (X1 - X0);
}

function yOf(drift: number): number {
    return BASE + drift * 46;
}

function toneColor(tone: ReturnType<typeof driftTone>): string {
    if (tone === 'on') return '#2BBB71';
    if (tone === 'off') return '#E89D00';
    return '#E62B34';
}

export default function DriftBoard() {
    const [index, setIndex] = useState(0);
    const baseId = useId();
    const readoutId = `${baseId}-readout`;
    const dayRefs = useRef<Array<HTMLButtonElement | null>>([]);
    const step = driftSteps[index];
    const shown = driftSteps.slice(0, index + 1);
    const tone = driftTone(step.drift);
    const fill = step.drift === 0 ? 'rgba(43, 187, 113, 0.14)' : tone === 'far' ? 'rgba(230, 43, 52, 0.16)' : 'rgba(232, 157, 0, 0.16)';

    const area = [
        `${xOf(shown[0].day)},${BASE}`,
        ...shown.map(s => `${xOf(s.day)},${yOf(s.drift)}`),
        `${xOf(shown[shown.length - 1].day)},${BASE}`,
    ].join(' ');

    const go = (next: number) => {
        setIndex(Math.min(driftSteps.length - 1, Math.max(0, next)));
    };

    const onListKey = (event: React.KeyboardEvent<HTMLOListElement>) => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft' && event.key !== 'ArrowDown' && event.key !== 'ArrowUp') {
            return;
        }
        event.preventDefault();
        const dir = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1;
        const next = Math.min(driftSteps.length - 1, Math.max(0, index + dir));
        setIndex(next);
        dayRefs.current[next]?.focus();
    };

    return (
        <div className="cl-board">
            <SampleMark />
            <div className="cl-board-top">
                <p className="cl-decision">
                    <span className="cl-kicker">What was decided</span>
                    <strong>{sampleDecision.title}</strong>
                    <span className="cl-decision-why">{sampleDecision.reason}</span>
                    <span className="cl-decision-meta">
                        {SAMPLE_ORG}
                        <span aria-hidden="true"> · </span>
                        {sampleDecision.recorded}
                    </span>
                </p>
                <p className={`cl-gapread cl-tone-${tone}`}>
                    <span className="cl-kicker">Sample gap</span>
                    <span className="cl-gapread-value">{driftLabel(step.drift)}</span>
                </p>
            </div>

            <div className="cl-chart" aria-hidden="true">
                <svg viewBox={`0 0 ${VB_W} ${VB_H}`} role="presentation">
                    <text x="16" y={BASE + 4} fill="#00A88B" fontSize="11" fontFamily="ui-monospace, monospace">
                        DECIDED
                    </text>
                    <line x1={X0} y1={BASE} x2={X1} y2={BASE} stroke="#00A88B" strokeWidth="1.5" />
                    {driftSteps.map(s => (
                        <g key={s.id}>
                            <line
                                x1={xOf(s.day)}
                                y1={BASE - 5}
                                x2={xOf(s.day)}
                                y2={BASE + 5}
                                stroke={s.day === step.day ? '#EBEFF5' : '#6E7278'}
                                strokeWidth="1"
                            />
                            <text
                                x={xOf(s.day)}
                                y={BASE - 14}
                                textAnchor="middle"
                                fill={s.day === step.day ? '#EBEFF5' : '#6E7278'}
                                fontSize="11"
                                fontFamily="ui-monospace, monospace"
                            >
                                {s.date.replace(' 2026', '')}
                            </text>
                        </g>
                    ))}
                    <polygon points={area} fill={fill} />
                    {shown.length > 1 && (
                        <polyline
                            points={shown.map(s => `${xOf(s.day)},${yOf(s.drift)}`).join(' ')}
                            fill="none"
                            stroke="#EBEFF5"
                            strokeWidth="1.5"
                        />
                    )}
                    <line
                        x1={xOf(step.day)}
                        y1={BASE}
                        x2={xOf(step.day)}
                        y2={yOf(step.drift)}
                        stroke={toneColor(tone)}
                        strokeDasharray="3 3"
                    />
                    <rect
                        x={xOf(step.day) - 6}
                        y={yOf(step.drift) - 6}
                        width="12"
                        height="12"
                        rx="1"
                        fill={toneColor(tone)}
                    />
                    <text x={X1} y={VB_H - 16} textAnchor="end" fill="#E89D00" fontSize="11" fontFamily="ui-monospace, monospace">
                        SAMPLE
                    </text>
                </svg>
            </div>

            <div className="cl-controls">
                <button type="button" onClick={() => go(index - 1)} disabled={index === 0}>
                    Previous day
                </button>
                <label className="cl-range-label">
                    <span className="cl-sr">Day in the sample</span>
                    <input
                        className="cl-range"
                        type="range"
                        min={0}
                        max={driftSteps.length - 1}
                        step={1}
                        value={index}
                        onChange={event => go(Number(event.target.value))}
                        aria-valuetext={`${step.date}. ${step.title}. ${driftLabel(step.drift)}`}
                    />
                </label>
                <button type="button" onClick={() => go(index + 1)} disabled={index === driftSteps.length - 1}>
                    Next day
                </button>
            </div>

            <div className="cl-board-body">
                <ol className="cl-days" aria-label="Sample days" onKeyDown={onListKey}>
                    {driftSteps.map((item, i) => (
                        <li key={item.id}>
                            <button
                                type="button"
                                ref={el => {
                                    dayRefs.current[i] = el;
                                }}
                                aria-pressed={i === index}
                                aria-controls={readoutId}
                                onClick={() => go(i)}
                            >
                                <span className="cl-day-date">{item.date}</span>
                                <span className="cl-day-title">{item.title}</span>
                                <span className={`cl-day-gap cl-tone-${driftTone(item.drift)}`}>{driftLabel(item.drift)}</span>
                            </button>
                        </li>
                    ))}
                </ol>

                <div id={readoutId} className={`cl-readout${step.memo ? ' is-memo' : ''}`} aria-live="polite">
                    <p className="cl-kicker">{step.memo ? 'Morning memo' : 'Reading'}</p>
                    <h3>{step.memo ? 'Where execution moved' : step.title}</h3>
                    <p className="cl-readout-date">
                        {SAMPLE_ORG}
                        <span aria-hidden="true"> · </span>
                        {step.date}
                        <span aria-hidden="true"> · </span>
                        day {step.day}
                    </p>
                    <p>{step.detail}</p>
                    {step.memo ? (
                        <ul className="cl-memo-lines">
                            {step.memo.map(line => (
                                <li key={line}>{line}</li>
                            ))}
                        </ul>
                    ) : (
                        <p className="cl-reading">{step.reading}</p>
                    )}
                </div>
            </div>
        </div>
    );
}
