'use client';

import { useEffect, useRef, useState } from 'react';
import { SAMPLE_MESSAGES, actionNote, type SampleMessage } from './sample';

type Resolution = 'pending' | 'kept' | 'corrected';

export default function InboxTriage() {
    const [resolution, setResolution] = useState<Record<string, Resolution>>({});
    const [opened, setOpened] = useState<Record<string, boolean>>({});
    const [live, setLive] = useState('');
    const [focusUndoId, setFocusUndoId] = useState<string | null>(null);
    const undoRefs = useRef<Record<string, HTMLButtonElement | null>>({});

    useEffect(() => {
        if (!focusUndoId) return;
        undoRefs.current[focusUndoId]?.focus();
        setFocusUndoId(null);
    }, [focusUndoId, resolution]);

    const pending = SAMPLE_MESSAGES.filter(message => (resolution[message.id] ?? 'pending') === 'pending').length;

    function resolve(message: SampleMessage, next: Resolution) {
        setResolution(current => ({ ...current, [message.id]: next }));
        setOpened(current => ({ ...current, [message.id]: false }));
        if (next === 'kept') {
            setLive(`${message.title} kept in the sample. The message stays in Gmail.`);
        } else if (next === 'corrected') {
            setLive(`${message.correction}. Reversible. The email stays in Gmail.`);
        } else {
            setLive(`${message.title} restored to the sample inbox.`);
        }
        if (next !== 'pending') setFocusUndoId(message.id);
    }

    function openAction(message: SampleMessage) {
        setOpened(current => ({ ...current, [message.id]: true }));
        setLive(actionNote(message.action));
    }

    function reset() {
        setResolution({});
        setOpened({});
        setLive('Sample inbox reset.');
    }

    return (
        <div className="nm-triage">
            <p className="nm-live" aria-live="polite">
                {live}
            </p>
            <p className="nm-pending">
                {pending === 0
                    ? 'Every sample message has been kept or corrected. No mailbox was connected.'
                    : `${pending} of ${SAMPLE_MESSAGES.length} sample messages still waiting.`}
            </p>
            <ul className="nm-stack">
                {SAMPLE_MESSAGES.map(message => {
                    const state = resolution[message.id] ?? 'pending';
                    return (
                        <li key={message.id}>
                            <article className="nm-card" aria-labelledby={`nm-card-${message.id}-title`}>
                                <div className="nm-card-raw">
                                    <p className="nm-card-kicker">
                                        <span>Sample</span>
                                        <span>{message.fromEmail}</span>
                                    </p>
                                    <p className="nm-card-subject">{message.subject}</p>
                                    <p className="nm-card-snippet">{message.snippet}</p>
                                    {message.caption === 'due' && <p className="nm-cap nm-cap--due">Due soon</p>}
                                </div>
                                {state === 'corrected' ? (
                                    <div className="nm-card-out nm-glass">
                                        <p id={`nm-card-${message.id}-title`} className="nm-card-title">
                                            {message.correction}
                                        </p>
                                        <p className="nm-card-detail">
                                            Reversible. The email stays in Gmail. NoMail does not delete mail.
                                        </p>
                                        <button
                                            type="button"
                                            className="nm-btn nm-btn-accent"
                                            ref={node => {
                                                undoRefs.current[message.id] = node;
                                            }}
                                            onClick={() => resolve(message, 'pending')}
                                        >
                                            Undo
                                        </button>
                                    </div>
                                ) : (
                                    <div className="nm-card-out nm-glass">
                                        <p className="nm-card-kind">{message.kind}</p>
                                        <h3 id={`nm-card-${message.id}-title`} className="nm-card-title">
                                            {message.title}
                                        </h3>
                                        <p className="nm-card-detail">{message.detail}</p>
                                        {state === 'kept' ? (
                                            <>
                                                <p className="nm-card-detail">Kept. The message stays in Gmail.</p>
                                                <button
                                                    type="button"
                                                    className="nm-btn nm-btn-ghost"
                                                    ref={node => {
                                                        undoRefs.current[message.id] = node;
                                                    }}
                                                    onClick={() => resolve(message, 'pending')}
                                                >
                                                    Undo
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                {opened[message.id] && (
                                                    <p className="nm-action-note">{actionNote(message.action)}</p>
                                                )}
                                                <div className="nm-actions">
                                                    <button
                                                        type="button"
                                                        className="nm-btn nm-btn-accent"
                                                        onClick={() => openAction(message)}
                                                    >
                                                        {message.action}
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className="nm-btn nm-btn-ghost"
                                                        onClick={() => resolve(message, 'kept')}
                                                    >
                                                        Keep
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className="nm-btn nm-btn-ghost"
                                                        onClick={() => resolve(message, 'corrected')}
                                                    >
                                                        {message.correction}
                                                    </button>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                )}
                            </article>
                        </li>
                    );
                })}
            </ul>
            <button type="button" className="nm-btn nm-btn-ghost nm-reset" onClick={reset}>
                Reset the sample
            </button>
        </div>
    );
}
