import { ImageResponse } from 'next/og';

export const alt = 'Across Markets. Know what moved your money, and why. A read-only P&L tracker, in beta.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    background: '#07080C',
                    color: '#F4F5FA',
                    padding: '72px',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                        <div
                            style={{
                                width: 64,
                                height: 64,
                                borderRadius: 16,
                                background: '#FAB843',
                                display: 'flex',
                            }}
                        />
                        <div style={{ display: 'flex', fontSize: 36, letterSpacing: -0.5 }}>Across</div>
                    </div>
                    <div style={{ display: 'flex', fontSize: 22, color: '#FAB843' }}>In beta · Read-only</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div
                        style={{
                            display: 'flex',
                            fontSize: 68,
                            lineHeight: 1.02,
                            letterSpacing: -1.5,
                            maxWidth: 920,
                        }}
                    >
                        Know what moved your money, and why.
                    </div>
                    <div style={{ display: 'flex', marginTop: 22, fontSize: 28, color: '#B2B7C9' }}>
                        A read-only P&L tracker, built India-first.
                    </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22, color: '#8C92A8' }}>
                    <div style={{ display: 'flex' }}>Lab · Suresh Victor</div>
                    <div style={{ display: 'flex', color: '#FAB843' }}>acrossmarkets.app</div>
                </div>
            </div>
        ),
        { ...size },
    );
}
