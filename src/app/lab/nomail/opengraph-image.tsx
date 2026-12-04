import { ImageResponse } from 'next/og';

export const alt =
    'NoMail. An email client that reads Gmail and hands back what you have to do: what is arriving, what is due, what renews.';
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
                    background: '#0A0C12',
                    color: '#F2F3F5',
                    padding: '72px',
                    fontFamily: 'sans-serif',
                }}
            >
                <div style={{ display: 'flex', fontSize: 22, letterSpacing: 3, color: '#A8ADB8' }}>
                    LAB · IN BUILD
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', fontSize: 92, fontWeight: 700, letterSpacing: -2 }}>
                        NoMail
                    </div>
                    <div
                        style={{
                            display: 'flex',
                            marginTop: 18,
                            maxWidth: 860,
                            fontSize: 32,
                            lineHeight: 1.35,
                            color: '#F2F3F5',
                        }}
                    >
                        An email client that reads Gmail and hands back what you have to do.
                    </div>
                </div>
                <div style={{ display: 'flex', gap: 28, fontSize: 26, color: '#F2F3F5' }}>
                    <span>Arriving</span>
                    <span>Due</span>
                    <span>Renewing</span>
                    <span>Subscriptions</span>
                    <span>Invites</span>
                </div>
            </div>
        ),
        { ...size },
    );
}
