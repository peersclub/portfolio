'use client';

import { useEffect, useRef, useState } from 'react';
import { clockSnapshot, clockValueText, formatHm, istMinuteOfDay } from './sessions';

const HOURS = [0, 6, 12, 18, 24];

export default function MarketClock() {
    const trackRef = useRef<HTMLDivElement>(null);
    const [now, setNow] = useState<Date | null>(null);
    const [minute, setMinute] = useState<number | null>(null);
    const [live, setLive] = useState(true);
    const liveRef = useRef(true);

    useEffect(() => {
        liveRef.current = live;
    }, [live]);

    useEffect(() => {
        const apply = () => {
            const date = new Date();
            setNow(date);
            if (liveRef.current) setMinute(istMinuteOfDay(date));
        };
        apply();
        const id = window.setInterval(apply, 20000);
        return () => window.clearInterval(id);
    }, []);

    function scrubTo(clientX: number) {
        const track = trackRef.current;
        if (!track) return;
        const rect = track.getBoundingClientRect();
        if (rect.width <= 0) return;
        const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
        setLive(false);
        setMinute(Math.round(ratio * 1439));
    }

    function nudge(delta: number) {
        setLive(false);
        setMinute((current) => {
            const base = current ?? 0;
            return Math.min(1439, Math.max(0, base + delta));
        });
    }

    function snapNow() {
        const date = new Date();
        setNow(date);
        setMinute(istMinuteOfDay(date));
        setLive(true);
    }

    const ready = minute !== null && now !== null;
    const cities = ready ? clockSnapshot(minute, now) : [];
    const valueText = ready ? clockValueText(minute, now) : 'Loading Indian Standard Time';

    return (
        <div className="am-clock">
            <div className="am-clock-head">
                <p className="am-clock-readout">
                    <span className="am-num am-clock-time">{ready ? formatHm(minute) : '––:––'}</span>
                    <span className="am-clock-zone">IST · Asia/Calcutta</span>
                </p>
                <button type="button" className="am-now" aria-pressed={live} onClick={snapNow} disabled={!ready}>
                    {live ? 'Following now' : 'Back to now'}
                </button>
            </div>

            <div className="am-clock-body">
                <ul className="am-clock-names">
                    {(ready ? cities : [
                        { id: 'tokyo', name: 'Tokyo' },
                        { id: 'mumbai', name: 'Mumbai' },
                        { id: 'london', name: 'London' },
                        { id: 'newyork', name: 'New York' },
                    ]).map((city) => {
                        const full = cities.find((item) => item.id === city.id);
                        return (
                            <li key={city.id}>
                                <span className="am-city-name">{city.name}</span>
                                <span className="am-num am-city-local">{full ? full.local : '––:––'}</span>
                                <span className={full?.open ? 'am-state is-open' : 'am-state'}>
                                    {full ? (full.open ? 'Open' : 'Closed') : '…'}
                                </span>
                            </li>
                        );
                    })}
                </ul>

                <div
                    className="am-clock-track"
                    ref={trackRef}
                    onPointerDown={(event) => {
                        if (event.button !== 0) return;
                        event.currentTarget.setPointerCapture(event.pointerId);
                        scrubTo(event.clientX);
                    }}
                    onPointerMove={(event) => {
                        if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
                        scrubTo(event.clientX);
                    }}
                >
                    <div className="am-lanes" aria-hidden="true">
                        {cities.map((city) => (
                            <div className="am-lane" key={city.id}>
                                {city.segments.map((segment) => (
                                    <span
                                        key={`${city.id}-${segment.start}`}
                                        className="am-band"
                                        style={{
                                            left: `${(segment.start / 1440) * 100}%`,
                                            width: `${((segment.end - segment.start) / 1440) * 100}%`,
                                        }}
                                    />
                                ))}
                            </div>
                        ))}
                    </div>
                    <div className="am-hours" aria-hidden="true">
                        {HOURS.map((hour) => (
                            <span key={hour} style={{ left: `${(hour / 24) * 100}%` }}>
                                {String(hour).padStart(2, '0')}
                            </span>
                        ))}
                    </div>
                    <button
                        type="button"
                        role="slider"
                        className="am-needle"
                        style={{ left: ready ? `${(minute / 1439) * 100}%` : '0%' }}
                        aria-label="Time of day in Indian Standard Time"
                        aria-orientation="horizontal"
                        aria-valuemin={0}
                        aria-valuemax={1439}
                        aria-valuenow={minute ?? 0}
                        aria-valuetext={valueText}
                        aria-disabled={!ready}
                        disabled={!ready}
                        onKeyDown={(event) => {
                            const step = event.shiftKey ? 60 : 15;
                            if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
                                event.preventDefault();
                                nudge(step);
                            } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
                                event.preventDefault();
                                nudge(-step);
                            } else if (event.key === 'PageUp') {
                                event.preventDefault();
                                nudge(60);
                            } else if (event.key === 'PageDown') {
                                event.preventDefault();
                                nudge(-60);
                            } else if (event.key === 'Home') {
                                event.preventDefault();
                                setLive(false);
                                setMinute(0);
                            } else if (event.key === 'End') {
                                event.preventDefault();
                                setLive(false);
                                setMinute(1439);
                            }
                        }}
                    >
                        <span className="am-needle-line" />
                    </button>
                </div>
            </div>

            <p className="am-hint">
                Drag the needle, or focus it and use the arrow keys. Shift moves by an hour. Home and End reach the
                ends of the day.
            </p>
            <p className="am-clock-note">
                Sample session windows, not the live clock. Filled bars are cash hours: Mumbai 9:15–15:30 IST, Tokyo
                9:00–11:30 and 12:30–15:00 Japan time, London 8:00–16:30 local, New York 9:30–16:00 local. London and
                New York follow civil daylight saving for today. Crypto does not keep these hours. The live clock
                needs no sign-in.
            </p>
        </div>
    );
}
