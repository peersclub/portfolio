'use client';

import { useRef, useState } from 'react';
import {
    SAMPLE_PLAN_TOTAL_CENTS,
    SAMPLE_PLANS,
    SAMPLE_PRICE_HIKE,
    SAMPLE_RULES,
    TABS,
    usdFromCents,
    type TabId,
} from './sample';

type RuleState = 'on' | 'off' | 'forgotten';

export default function PhoneFrame() {
    const [tab, setTab] = useState<TabId>('today');
    const [rules, setRules] = useState<Record<string, RuleState>>({});
    const [live, setLive] = useState('');
    const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

    const index = TABS.findIndex(item => item.id === tab);

    function selectTab(next: number, focus: boolean) {
        const wrapped = (next + TABS.length) % TABS.length;
        setTab(TABS[wrapped].id);
        if (focus) tabsRef.current[wrapped]?.focus();
    }

    function onTabKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
        if (event.key === 'ArrowRight') {
            event.preventDefault();
            selectTab(index + 1, true);
        } else if (event.key === 'ArrowLeft') {
            event.preventDefault();
            selectTab(index - 1, true);
        } else if (event.key === 'Home') {
            event.preventDefault();
            selectTab(0, true);
        } else if (event.key === 'End') {
            event.preventDefault();
            selectTab(TABS.length - 1, true);
        }
    }

    function ruleState(id: string): RuleState {
        return rules[id] ?? 'on';
    }

    function setRule(id: string, sender: string, next: RuleState) {
        setRules(current => ({ ...current, [id]: next }));
        if (next === 'off') {
            setLive(`${sender} is off. The next sync skips this sample rule. Mail stays in Gmail.`);
        } else if (next === 'on') {
            setLive(`${sender} is on again.`);
        } else {
            setLive(`${sender} forgotten in this sample. Mail stays in Gmail. You can undo it.`);
        }
    }

    return (
        <div className="nm-device">
            <div className="nm-screen nm-glass">
                <div className="nm-screen-top">
                    <p className="nm-wordmark">NoMail</p>
                    <p className="nm-sample-pill">Sample</p>
                </div>
                <div className="nm-sr" aria-live="polite">
                    {live}
                </div>

                <div
                    className="nm-panel"
                    role="tabpanel"
                    id="nm-panel"
                    aria-labelledby={`nm-tab-${tab}`}
                    tabIndex={tab === 'settings' ? undefined : 0}
                >
                    {tab === 'today' && <TodayPanel />}
                    {tab === 'money' && <MoneyPanel />}
                    {tab === 'timeline' && <TimelinePanel />}
                    {tab === 'settings' && (
                        <SettingsPanel
                            ruleState={ruleState}
                            onToggle={(id, sender, on) => setRule(id, sender, on ? 'off' : 'on')}
                            onForget={(id, sender) => setRule(id, sender, 'forgotten')}
                            onUndo={(id, sender) => setRule(id, sender, 'on')}
                        />
                    )}
                </div>

                <div className="nm-tablist" role="tablist" aria-label="NoMail tabs">
                    {TABS.map((item, i) => {
                        const selected = item.id === tab;
                        return (
                            <button
                                key={item.id}
                                ref={node => {
                                    tabsRef.current[i] = node;
                                }}
                                type="button"
                                role="tab"
                                id={`nm-tab-${item.id}`}
                                className={selected ? 'nm-tab is-selected' : 'nm-tab'}
                                aria-selected={selected}
                                aria-controls="nm-panel"
                                tabIndex={selected ? 0 : -1}
                                onClick={() => selectTab(i, false)}
                                onKeyDown={onTabKeyDown}
                            >
                                {item.label}
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

function TodayPanel() {
    return (
        <div className="nm-panel-body">
            <p className="nm-panel-label">Sample data</p>
            <ul className="nm-group">
                <li>
                    <span className="nm-kind">Arriving</span>
                    <span className="nm-row-title">Northwind Goods</span>
                    <span className="nm-row-detail">Stoneware mug · track</span>
                </li>
                <li>
                    <span className="nm-kind">Due soon</span>
                    <span className="nm-row-title">Lumen Electric</span>
                    <span className="nm-row-detail">$64.20 · pay</span>
                </li>
                <li>
                    <span className="nm-kind">Invite</span>
                    <span className="nm-row-title">Harbor &amp; Rye</span>
                    <span className="nm-row-detail">Friday · 7:30 · join</span>
                </li>
            </ul>
        </div>
    );
}

function MoneyPanel() {
    return (
        <div className="nm-panel-body">
            <p className="nm-panel-label">Sample data · a year</p>
            <p className="nm-money-hero">{usdFromCents(SAMPLE_PLAN_TOTAL_CENTS)}</p>
            <ul className="nm-plans">
                {SAMPLE_PLANS.map(plan => (
                    <li key={plan.id}>
                        <span>{plan.name}</span>
                        <span>{usdFromCents(plan.cents)}</span>
                    </li>
                ))}
            </ul>
            <p className="nm-hike">{SAMPLE_PRICE_HIKE}</p>
        </div>
    );
}

function TimelinePanel() {
    return (
        <div className="nm-panel-body">
            <p className="nm-panel-label">Sample data</p>
            <ul className="nm-timeline">
                <li>
                    <span className="nm-kind">Arriving</span>
                    <span>Northwind Goods · this afternoon</span>
                </li>
                <li>
                    <span className="nm-cap nm-cap--due">Due soon</span>
                    <span>Lumen Electric · $64.20</span>
                </li>
                <li>
                    <span className="nm-cap nm-cap--overdue">Overdue</span>
                    <span>Northline Water · $18.40</span>
                </li>
                <li>
                    <span className="nm-kind">Renewing</span>
                    <span>Paperlane Plus</span>
                </li>
                <li>
                    <span className="nm-kind">Invite</span>
                    <span>Harbor &amp; Rye · Friday 7:30</span>
                </li>
            </ul>
        </div>
    );
}

function SettingsPanel({
    ruleState,
    onToggle,
    onForget,
    onUndo,
}: {
    ruleState: (id: string) => RuleState;
    onToggle: (id: string, sender: string, on: boolean) => void;
    onForget: (id: string, sender: string) => void;
    onUndo: (id: string, sender: string) => void;
}) {
    return (
        <div className="nm-panel-body">
            <p className="nm-panel-label">Sample data</p>
            <p className="nm-trust">
                Read-only. Never sends, moves, or deletes mail. AI audit, user corrections, and link
                feedback are visible here, and reversible. With no key, rules carry the load.
            </p>
            <p className="nm-trust-note">
                Sample rules. Turning one off, or forgetting it, does not delete mail.
            </p>
            <ul className="nm-rules">
                {SAMPLE_RULES.map(rule => {
                    const state = ruleState(rule.id);
                    const nameId = `nm-rule-${rule.id}`;
                    if (state === 'forgotten') {
                        return (
                            <li key={rule.id} className="nm-rule nm-rule--quiet">
                                <p>Forgotten. The messages stay in Gmail.</p>
                                <button
                                    type="button"
                                    className="nm-btn nm-btn-ghost"
                                    onClick={() => onUndo(rule.id, rule.sender)}
                                >
                                    Undo
                                    <span className="nm-sr"> forget for {rule.sender}</span>
                                </button>
                            </li>
                        );
                    }
                    const on = state === 'on';
                    return (
                        <li key={rule.id} className="nm-rule">
                            <p id={nameId} className="nm-rule-sender">
                                {rule.sender}
                            </p>
                            <p className="nm-rule-shape">{rule.shape}</p>
                            {state === 'off' && (
                                <p className="nm-rule-note">Off. The next sync skips this rule.</p>
                            )}
                            <div className="nm-rule-actions">
                                <button
                                    type="button"
                                    role="switch"
                                    className="nm-btn nm-btn-ghost"
                                    aria-checked={on}
                                    aria-label={`${on ? 'On' : 'Off'}. Rule for ${rule.sender}, ${rule.shape}.`}
                                    onClick={() => onToggle(rule.id, rule.sender, on)}
                                >
                                    {on ? 'On' : 'Off'}
                                </button>
                                <button
                                    type="button"
                                    className="nm-btn nm-btn-ghost"
                                    onClick={() => onForget(rule.id, rule.sender)}
                                >
                                    Forget
                                    <span className="nm-sr"> rule for {rule.sender}</span>
                                </button>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
