'use client';

import { useState } from 'react';

const ROLES = [
    {
        id: 'gimbal',
        name: 'Gimbal phone',
        kicker: 'Camera and motion',
        body: 'The docked iPhone is the camera: preview, zoom ramps, and recording to Photos. It is the phone in the gimbal.',
        limit: 'DockKit only works while the phone is physically docked, the app is in the foreground, and the hardware is DockKit-certified. The non-Pro Insta360 Flow is not certified.',
        tone: 'limit' as const,
    },
    {
        id: 'remote',
        name: 'Remote phone',
        kicker: 'Wi-Fi monitor',
        body: 'A second phone is a monitor and a control surface over Wi-Fi. It can start and stop a take from across the room.',
        limit: 'Built. A real-LAN check with two phones is still pending.',
        tone: 'open' as const,
    },
    {
        id: 'watch',
        name: 'Apple Watch',
        kicker: 'On the wrist',
        body: 'The Watch app can start and stop a take from across the room.',
        limit: null,
        tone: 'open' as const,
    },
    {
        id: 'widget',
        name: 'Widgets',
        kicker: '3 widgets, 5 controls',
        body: 'Three Home Screen widgets and five Control Center controls can start and stop a take.',
        limit: 'A widget cannot touch DockKit directly.',
        tone: 'limit' as const,
    },
];

export default function RigPicker() {
    const [active, setActive] = useState(ROLES[0].id);
    const current = ROLES.find((role) => role.id === active) ?? ROLES[0];

    function onKeyDown(event: React.KeyboardEvent) {
        const index = ROLES.findIndex((role) => role.id === active);
        if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        let next = index;
        if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = ROLES.length - 1;
        else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % ROLES.length;
        else next = (index - 1 + ROLES.length) % ROLES.length;
        const role = ROLES[next];
        setActive(role.id);
        document.getElementById(`fp-role-${role.id}`)?.focus();
    }

    return (
        <div>
            <div className="fp-roles" role="tablist" aria-label="Who can start or stop a take" onKeyDown={onKeyDown}>
                {ROLES.map((role) => {
                    const on = role.id === active;
                    return (
                        <button
                            key={role.id}
                            id={`fp-role-${role.id}`}
                            type="button"
                            role="tab"
                            aria-selected={on}
                            aria-controls="fp-role-panel"
                            tabIndex={on ? 0 : -1}
                            className={`fp-role fp-role--${role.id}${on ? ' is-on' : ''}`}
                            onClick={() => setActive(role.id)}
                        >
                            <span className={`fp-device fp-device--${role.id}`} aria-hidden="true" />
                            <span className="fp-role-name">{role.name}</span>
                            <span className="fp-role-kicker">{role.kicker}</span>
                        </button>
                    );
                })}
            </div>
            <div className="fp-card fp-role-detail" id="fp-role-panel" role="tabpanel" aria-labelledby={`fp-role-${current.id}`} tabIndex={0}>
                <h3>{current.name}</h3>
                <p>{current.body}</p>
                {current.limit && <p className={`fp-limit fp-limit--${current.tone}`}>{current.limit}</p>}
            </div>
        </div>
    );
}
