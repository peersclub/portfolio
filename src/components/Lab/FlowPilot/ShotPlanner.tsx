'use client';

import { useId, useState } from 'react';
import { SAMPLE_SCENES, moveById } from './moves';

export default function ShotPlanner() {
    const inputId = useId();
    const hintId = useId();
    const [text, setText] = useState('');
    const [result, setResult] = useState<'idle' | 'miss' | string>('idle');

    const scene = SAMPLE_SCENES.find((s) => s.id === result);

    function show(nextText = text) {
        const found = SAMPLE_SCENES.find((s) => s.prompt.toLowerCase() === nextText.trim().toLowerCase());
        setResult(found ? found.id : 'miss');
    }

    function pick(prompt: string) {
        setText(prompt);
        show(prompt);
    }

    return (
        <div className="fp-planner">
            <form
                className="fp-card"
                onSubmit={(event) => {
                    event.preventDefault();
                    show();
                }}
            >
                <label htmlFor={inputId}>Scene</label>
                <textarea
                    id={inputId}
                    className="fp-input"
                    rows={3}
                    value={text}
                    placeholder="Pick a sample scene."
                    autoComplete="off"
                    aria-describedby={hintId}
                    onChange={(event) => {
                        setText(event.target.value);
                        setResult('idle');
                    }}
                />
                <p id={hintId} className="fp-note">
                    Three sample scenes. The plan is pre-written. This page does not call a model.
                </p>
                <div className="fp-chips">
                    {SAMPLE_SCENES.map((sample) => {
                        const on = text === sample.prompt;
                        return (
                            <button
                                key={sample.id}
                                type="button"
                                className="fp-chip"
                                aria-pressed={on}
                                onClick={() => pick(sample.prompt)}
                            >
                                {sample.prompt}
                            </button>
                        );
                    })}
                </div>
                <button type="submit" className="fp-btn fp-btn--amber">
                    Show sample plan
                </button>
            </form>

            <div className="fp-card" aria-live="polite">
                <p className="fp-bet-label">Sample plan, not a live model</p>
                {scene ? (
                    <>
                        <ol className="fp-plan">
                            {scene.shots.map((id, index) => {
                                const move = moveById(id);
                                return (
                                    <li key={`${id}-${index}`}>
                                        <button
                                            type="button"
                                            className="fp-shotbtn"
                                            onClick={() => {
                                                window.dispatchEvent(new CustomEvent('fp-select-move', { detail: id }));
                                            }}
                                        >
                                            <span className="fp-shotn">{index + 1}</span>
                                            <span>
                                                <strong>{move.name}</strong>
                                                <span className="fp-read">Show on the viewfinder</span>
                                            </span>
                                        </button>
                                    </li>
                                );
                            })}
                        </ol>
                        <p className="fp-note">
                            Built only from the two sample names on this page. The planner in the app is limited to the
                            catalogue of 21, and it was smoke-tested via OpenRouter to Claude Sonnet 4.5. This list is
                            not that run.
                        </p>
                    </>
                ) : result === 'miss' ? (
                    <p>This demo only plays the three sample scenes. It does not call a model.</p>
                ) : (
                    <p>Pick a sample scene to see an ordered list.</p>
                )}
            </div>
        </div>
    );
}
