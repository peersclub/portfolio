'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
    CURRENCIES,
    MODE_COPY,
    POSITIONS,
    SAMPLE_SOURCE,
    VENUE_FILTERS,
    formatMoney,
    formatPct,
    tone,
    toneWord,
    type BookMode,
    type Currency,
    type SamplePosition,
    type Venue,
} from './sampleBook';

type VenueFilter = 'all' | Venue;

function sum(rows: SamplePosition[], mode: BookMode): number {
    return rows.reduce((total, row) => total + row[mode], 0);
}

export default function Book() {
    const [mode, setMode] = useState<BookMode>('today');
    const [venue, setVenue] = useState<VenueFilter>('all');
    const [selectedId, setSelectedId] = useState(POSITIONS[0].id);
    const [locked, setLocked] = useState(false);
    const [holding, setHolding] = useState(false);
    const eventRef = useRef<HTMLElement>(null);
    const firstPaint = useRef(true);
    const holdTimer = useRef<number | null>(null);
    const suppressClick = useRef(false);
    const baseId = useId();

    const visible = useMemo(
        () => (venue === 'all' ? POSITIONS : POSITIONS.filter((row) => row.venue === venue)),
        [venue],
    );

    const selected = visible.find((row) => row.id === selectedId) ?? visible[0] ?? null;
    const optionVisible = visible.some((row) => row.id === 'option');

    useEffect(() => {
        if (!optionVisible) {
            setLocked(false);
            setHolding(false);
        }
    }, [optionVisible]);

    useEffect(() => {
        return () => {
            if (holdTimer.current !== null) window.clearTimeout(holdTimer.current);
        };
    }, []);

    useEffect(() => {
        if (firstPaint.current) {
            firstPaint.current = false;
            return;
        }
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        eventRef.current?.scrollIntoView({
            block: 'nearest',
            behavior: reduce ? 'auto' : 'smooth',
        });
    }, [selected?.id]);
    const showingUnderlying = Boolean(selected?.underlying && (locked || holding));

    function clearHold() {
        if (holdTimer.current !== null) {
            window.clearTimeout(holdTimer.current);
            holdTimer.current = null;
        }
        setHolding(false);
    }

    return (
        <div className="am-book">
            <p className="am-sample-banner" role="note">
                <strong>Sample data — not a live book.</strong>
                <span> These rows, totals and moves are sample figures. They are not a quote, a position, or a result.</span>
            </p>
            <p className="am-legal">
                Read-only. Never places orders. Does not give investment advice. Not registered with SEBI as an
                investment adviser or research analyst.
            </p>

            <div className="am-book-bar">
                <RadioGroup
                    name={`${baseId}-venue`}
                    label="Sample venue"
                    value={venue}
                    options={VENUE_FILTERS}
                    onChange={setVenue}
                />
                <RadioGroup
                    name={`${baseId}-mode`}
                    label="P&L basis"
                    value={mode}
                    options={[
                        { value: 'today', label: 'Today' },
                        { value: 'overall', label: 'Overall' },
                    ]}
                    onChange={setMode}
                />
            </div>
            <p className="am-mode-copy" aria-live="polite">
                {MODE_COPY[mode]}
            </p>
            <p className="am-hint">
                Select a row for the sample event pinned to it. On the option, hold Underlying, or activate it, to
                see the sample underlying.
            </p>

            <div className="am-book-grid">
                <div className="am-table-scroll">
                    {CURRENCIES.map((currency) => {
                        const rows = visible.filter((row) => row.currency === currency);
                        if (rows.length === 0) return null;
                        return (
                            <table className="am-table" key={currency}>
                                <caption>
                                    {currency} sample book — not a live book. This currency is not added to the others.
                                </caption>
                                <thead>
                                    <tr>
                                        <th scope="col">Position</th>
                                        <th scope="col">Venue</th>
                                        <th scope="col" className={mode === 'today' ? 'is-active' : undefined}>
                                            Today
                                        </th>
                                        <th scope="col" className={mode === 'overall' ? 'is-active' : undefined}>
                                            Overall
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {rows.map((row) => {
                                        const open = row.id === selected?.id;
                                        const peek = open && showingUnderlying && row.underlying ? row.underlying : null;
                                        const today = peek ? peek.today : row.today;
                                        const overall = peek ? peek.overall : row.overall;
                                        const primary = mode === 'today' ? today : overall;
                                        return (
                                            <tr key={row.id} className={open ? 'is-open' : undefined} data-open={open ? 'true' : 'false'}>
                                                <th scope="row">
                                                    <button
                                                        type="button"
                                                        className="am-rowbtn"
                                                        aria-expanded={open}
                                                        aria-controls="am-pinned-event"
                                                        onClick={() => {
                                                            setSelectedId(row.id);
                                                            if (row.id !== 'option') {
                                                                setLocked(false);
                                                                clearHold();
                                                            }
                                                        }}
                                                    >
                                                        <span className="am-pos-name">
                                                            {peek ? peek.name : row.name}
                                                        </span>
                                                        <span className="am-pos-sub">
                                                            {peek ? 'Underlying of the sample option' : row.detail}
                                                        </span>
                                                        <span className={`am-pos-primary am-num am-${tone(primary)}`} aria-hidden="true">
                                                            {formatMoney(primary, row.currency)}
                                                        </span>
                                                    </button>
                                                    {row.underlying && (
                                                        <button
                                                            type="button"
                                                            className="am-peek"
                                                            aria-pressed={locked && open}
                                                            aria-describedby="am-peek-help"
                                                            onPointerDown={(event) => {
                                                                if (event.pointerType === 'mouse' && event.button !== 0) return;
                                                                setSelectedId(row.id);
                                                                suppressClick.current = false;
                                                                event.currentTarget.setPointerCapture(event.pointerId);
                                                                holdTimer.current = window.setTimeout(() => {
                                                                    setHolding(true);
                                                                    suppressClick.current = true;
                                                                }, 180);
                                                            }}
                                                            onPointerUp={clearHold}
                                                            onPointerCancel={clearHold}
                                                            onLostPointerCapture={clearHold}
                                                            onClick={() => {
                                                                setSelectedId(row.id);
                                                                if (suppressClick.current) {
                                                                    suppressClick.current = false;
                                                                    return;
                                                                }
                                                                setLocked((value) => !value);
                                                            }}
                                                        >
                                                            {open && locked ? 'Hide underlying' : open && holding ? 'Showing underlying' : 'Hold for underlying'}
                                                        </button>
                                                    )}
                                                </th>
                                                <td>
                                                    <span className="am-venue">{row.venue}</span>
                                                    {row.delayed && <span className="am-tag">Delayed</span>}
                                                </td>
                                                <MoneyCell value={today} currency={row.currency} active={mode === 'today'} />
                                                <MoneyCell value={overall} currency={row.currency} active={mode === 'overall'} />
                                            </tr>
                                        );
                                    })}
                                </tbody>
                                <tfoot>
                                    <tr>
                                        <th scope="row">Sample total, {currency} only</th>
                                        <td />
                                        <MoneyCell
                                            value={sum(rows, 'today')}
                                            currency={currency}
                                            active={mode === 'today'}
                                        />
                                        <MoneyCell
                                            value={sum(rows, 'overall')}
                                            currency={currency}
                                            active={mode === 'overall'}
                                        />
                                    </tr>
                                </tfoot>
                            </table>
                        );
                    })}
                    {visible.length === 0 && <p className="am-empty">No sample rows for this venue.</p>}
                </div>

                <aside
                    className="am-event"
                    id="am-pinned-event"
                    ref={eventRef}
                    aria-live="polite"
                    aria-atomic="true"
                >
                    {selected ? (
                        <>
                            <p className="am-event-kicker">Sample event — not a live feed</p>
                            <p className="am-event-kind">{selected.event.kind}</p>
                            <h3 className="am-event-title">{selected.event.title}</h3>
                            <p className="am-event-line">
                                <span>Pinned to</span>
                                <strong>{selected.name}</strong>
                            </p>
                            <p className="am-event-line">
                                <span>Move since</span>
                                <strong className={`am-num am-${tone(selected.event.moveSince)}`}>
                                    <span className="am-sr">{toneWord(selected.event.moveSince)} </span>
                                    {formatPct(selected.event.moveSince)}
                                    <span className="am-sr"> sample</span>
                                </strong>
                            </p>
                            <p className="am-event-source">Source: {SAMPLE_SOURCE}</p>
                            <p className="am-event-cause">
                                No single cause is claimed. Prices on the live product can move after or around an
                                event. Information only, not a recommendation or a forecast.
                            </p>
                        </>
                    ) : (
                        <p>No sample row selected.</p>
                    )}
                </aside>
            </div>
            <p id="am-peek-help" className="am-hint">
                Underlying is sample data for the option row. A Delayed tag is how Across marks a delayed price.
                Currencies stay apart and are never converted at a guessed rate.
            </p>
        </div>
    );
}

function MoneyCell({
    value,
    currency,
    active,
}: {
    value: number;
    currency: Currency;
    active: boolean;
}) {
    return (
        <td className={active ? 'is-active' : undefined} aria-label={`${toneWord(value)} ${formatMoney(value, currency)}, sample`}>
            <span className={`am-num am-${tone(value)}`} aria-hidden="true">
                {formatMoney(value, currency)}
            </span>
        </td>
    );
}

function RadioGroup<T extends string>({
    name,
    label,
    value,
    options,
    onChange,
}: {
    name: string;
    label: string;
    value: T;
    options: Array<{ value: T; label: string }>;
    onChange: (next: T) => void;
}) {
    return (
        <div role="radiogroup" aria-label={label} className="am-radios">
            {options.map((option) => {
                const selected = option.value === value;
                return (
                    <button
                        key={option.value}
                        type="button"
                        role="radio"
                        id={`${name}-${option.value}`}
                        aria-checked={selected}
                        tabIndex={selected ? 0 : -1}
                        className={selected ? 'is-on' : undefined}
                        onClick={() => onChange(option.value)}
                        onKeyDown={(event) => {
                            const index = options.findIndex((item) => item.value === value);
                            let next = index;
                            if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % options.length;
                            else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + options.length) % options.length;
                            else if (event.key === 'Home') next = 0;
                            else if (event.key === 'End') next = options.length - 1;
                            else return;
                            event.preventDefault();
                            const nextValue = options[next].value;
                            onChange(nextValue);
                            requestAnimationFrame(() => {
                                document.getElementById(`${name}-${nextValue}`)?.focus();
                            });
                        }}
                    >
                        {option.label}
                    </button>
                );
            })}
        </div>
    );
}
