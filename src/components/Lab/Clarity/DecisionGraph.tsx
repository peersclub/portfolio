'use client';

import { useId, useRef, useState, type CSSProperties } from 'react';
import SampleMark from './SampleMark';
import { graphEdges, graphNodes, isArrowDir, neighbor, type GraphNode } from './sample';

export default function DecisionGraph() {
    const [activeId, setActiveId] = useState('decision');
    const hintId = useId();
    const refs = useRef<Record<string, HTMLButtonElement | null>>({});
    const active = graphNodes.find(n => n.id === activeId) ?? graphNodes[0];
    const byId = Object.fromEntries(graphNodes.map(n => [n.id, n])) as Record<string, GraphNode>;

    const focusNode = (id: string) => {
        setActiveId(id);
        refs.current[id]?.focus();
    };

    return (
        <div className="cl-graph">
            <SampleMark />
            <div className="cl-graph-layout">
                <div className="cl-stage" role="group" aria-label="Sample decision graph" aria-describedby={hintId}>
                    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                        {graphEdges.map(edge => {
                            const a = byId[edge.from];
                            const b = byId[edge.to];
                            const hot = activeId === edge.from || activeId === edge.to;
                            return (
                                <line
                                    key={`${edge.from}-${edge.to}`}
                                    x1={a.x}
                                    y1={a.y}
                                    x2={b.x}
                                    y2={b.y}
                                    stroke={hot ? '#00A88B' : 'rgba(235, 239, 245, 0.2)'}
                                    strokeWidth={hot ? 1.6 : 1}
                                    strokeDasharray={edge.dashed ? '2.2 1.8' : undefined}
                                    vectorEffect="non-scaling-stroke"
                                />
                            );
                        })}
                    </svg>
                    {graphNodes.map(node => (
                        <button
                            key={node.id}
                            type="button"
                            className={`cl-node${node.drifted ? ' is-drift' : ''}`}
                            style={{ '--x': `${node.x}%`, '--y': `${node.y}%` } as CSSProperties}
                            aria-pressed={node.id === activeId}
                            tabIndex={node.id === activeId ? 0 : -1}
                            ref={el => {
                                refs.current[node.id] = el;
                            }}
                            onClick={() => setActiveId(node.id)}
                            onKeyDown={event => {
                                if (event.key === 'Home') {
                                    event.preventDefault();
                                    focusNode(graphNodes[0].id);
                                    return;
                                }
                                if (event.key === 'End') {
                                    event.preventDefault();
                                    focusNode(graphNodes[graphNodes.length - 1].id);
                                    return;
                                }
                                if (!isArrowDir(event.key)) return;
                                const next = neighbor(node.id, event.key);
                                if (!next) return;
                                event.preventDefault();
                                focusNode(next);
                            }}
                        >
                            <span className="cl-node-kind">{node.kind}</span>
                            <span className="cl-node-label">{node.label}</span>
                            {node.drifted && <span className="cl-node-flag">Drift</span>}
                        </button>
                    ))}
                </div>

                <div className="cl-trace" aria-live="polite">
                    <p className="cl-kicker">{active.kind}</p>
                    <h3>{active.heading}</h3>
                    {active.intro && <p className="cl-trace-intro">{active.intro}</p>}
                    {active.steps ? (
                        <ol className="cl-trace-steps">
                            {active.steps.map(item => (
                                <li key={item}>{item}</li>
                            ))}
                        </ol>
                    ) : (
                        <p>{active.body}</p>
                    )}
                </div>
            </div>
            <p id={hintId} className="cl-hint">
                Arrow keys move between nodes. The dashed line is the decision that should still hold. Nodes marked Drift open the investigate trace.
            </p>
        </div>
    );
}
