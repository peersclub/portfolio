'use client';

import { useEffect, useRef, useState } from 'react';
import { PLAYBOOK_SENDER, actionNote } from './sample';

type Step = 0 | 1 | 2;

export default function PlaybookWalk() {
    const [step, setStep] = useState<Step>(0);
    const [opened, setOpened] = useState(false);
    const [live, setLive] = useState('');
    const [focusTarget, setFocusTarget] = useState<'rule' | 'next' | 'start' | null>(null);
    const ruleRef = useRef<HTMLHeadingElement>(null);
    const nextRef = useRef<HTMLHeadingElement>(null);
    const startRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (focusTarget === 'rule') ruleRef.current?.focus();
        else if (focusTarget === 'next') nextRef.current?.focus();
        else if (focusTarget === 'start') startRef.current?.focus();
        if (focusTarget) setFocusTarget(null);
    }, [focusTarget, step]);

    function advance(next: Step) {
        setStep(next);
        if (next === 1) {
            setLive('A sample sender rule is written. Later syncs use the rule and do not call AI.');
            setFocusTarget('rule');
        } else if (next === 2) {
            setLive('The next sample message is extracted from the rule, without AI.');
            setFocusTarget('next');
        }
    }

    function restart() {
        setStep(0);
        setOpened(false);
        setLive('Walkthrough reset.');
        setFocusTarget('start');
    }

    return (
        <div className="nm-play">
            <p className="nm-live" aria-live="polite">
                {live}
            </p>
            <article className="nm-play-card" aria-labelledby="nm-play-unrecognised">
                <p className="nm-card-kicker">
                    <span>Sample</span>
                    <span>Does not match a shape</span>
                </p>
                <h3 id="nm-play-unrecognised">Unrecognised message</h3>
                <p className="nm-play-from">Lantern Room · {PLAYBOOK_SENDER}</p>
                <p className="nm-play-subject">Your table is confirmed</p>
                <p>
                    Saturday, 8:00 in the evening. Four guests. Confirmation LR-558. This message does not
                    match a shape the app knows.
                </p>
                {step === 0 && (
                    <button
                        ref={startRef}
                        type="button"
                        className="nm-btn nm-btn-accent"
                        onClick={() => advance(1)}
                    >
                        Write a sender rule
                    </button>
                )}
            </article>

            {step >= 1 && (
                <article className="nm-play-rule nm-step" aria-labelledby="nm-play-rule">
                    <p className="nm-card-kicker">
                        <span>Sample recipe</span>
                        <span>Runs without AI</span>
                    </p>
                    <h3 id="nm-play-rule" tabIndex={-1} ref={ruleRef}>
                        A new recipe
                    </h3>
                    <pre className="nm-recipe">
                        <code>
                            {`sender  ${PLAYBOOK_SENDER}\nshape   Meeting\nfields  place, time, party size\nnext    no AI`}
                        </code>
                    </pre>
                    <p>The next sync uses this rule. The model is not called again for this sender.</p>
                    {step === 1 && (
                        <button type="button" className="nm-btn nm-btn-accent" onClick={() => advance(2)}>
                            Show the next message
                        </button>
                    )}
                </article>
            )}

            {step >= 2 && (
                <article className="nm-play-next nm-glass nm-step" aria-labelledby="nm-play-next">
                    <p className="nm-card-kicker">
                        <span>Sample</span>
                        <span>Extracted without AI</span>
                    </p>
                    <h3 id="nm-play-next" tabIndex={-1} ref={nextRef}>
                        The next message
                    </h3>
                    <p className="nm-play-from">Lantern Room · {PLAYBOOK_SENDER}</p>
                    <p className="nm-card-title">Meeting · Lantern Room</p>
                    <p>Sunday · 6:30 · two guests. Taken from the rule above.</p>
                    {opened && <p className="nm-action-note">{actionNote('Join')}</p>}
                    <button type="button" className="nm-btn nm-btn-accent" onClick={() => {
                        setOpened(true);
                        setLive(actionNote('Join'));
                    }}>
                        Join
                    </button>
                </article>
            )}

            {step > 0 && (
                <button type="button" className="nm-btn nm-btn-ghost nm-reset" onClick={restart}>
                    Start again
                </button>
            )}
        </div>
    );
}
