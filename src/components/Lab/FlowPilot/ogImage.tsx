import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };
export const ogAlt =
    'FlowPilot. An iPhone in a motorized gimbal, turned into a camera robot that performs the move you ask for.';

export function FlowPilotOg() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    background: '#000000',
                    color: '#FFFFFF',
                    padding: '68px 72px',
                    fontFamily: 'sans-serif',
                }}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, color: '#B3B3B3' }}>
                    <span>Lab · Suresh Victor</span>
                    <span style={{ color: '#FFB300' }}>In build</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', fontSize: 92, letterSpacing: -2, lineHeight: 1 }}>FlowPilot</div>
                    <div
                        style={{
                            display: 'flex',
                            marginTop: 22,
                            fontSize: 32,
                            lineHeight: 1.35,
                            color: '#B3B3B3',
                            maxWidth: 860,
                        }}
                    >
                        An iPhone in a motorized gimbal, turned into a camera robot that performs the move you ask for.
                    </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div style={{ display: 'flex', width: 16, height: 16, borderRadius: 8, background: '#FFB300' }} />
                    <div style={{ display: 'flex', width: 280, height: 3, background: '#FFB300' }} />
                </div>
            </div>
        ),
        { ...ogSize },
    );
}
