import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { labProjects } from '@/data/lab';

const clarity = labProjects.find(p => p.slug === 'clarity');

export const clarityAlt = clarity?.oneLine ?? 'Clarity';
export const claritySize = { width: 1200, height: 630 };
export const clarityContentType = 'image/png';

export async function renderClarityCard() {
    const [serif, mono] = await Promise.all([
        readFile(join(process.cwd(), 'src/app/lab/clarity/fonts/InstrumentSerif-Regular.ttf')),
        readFile(join(process.cwd(), 'src/app/lab/clarity/fonts/JetBrainsMono-Medium.ttf')),
    ]);
    const line = clarityAlt;

    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    background: '#05070B',
                    color: '#EBEFF5',
                }}
            >
                <div style={{ width: 14, height: '100%', background: '#00A88B', display: 'flex' }} />
                <div
                    style={{
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        padding: '68px 72px 60px 64px',
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontFamily: 'JetBrains Mono',
                            fontSize: 22,
                            letterSpacing: 4,
                            color: '#00A88B',
                        }}
                    >
                        <span>CLARITY</span>
                        <span style={{ color: '#A1A5AB' }}>LAB · LIVE</span>
                    </div>
                    <div
                        style={{
                            display: 'flex',
                            fontFamily: 'Instrument Serif',
                            fontSize: 52,
                            lineHeight: 1.08,
                            letterSpacing: -1,
                            maxWidth: 960,
                        }}
                    >
                        {line}
                    </div>
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontFamily: 'JetBrains Mono',
                            fontSize: 22,
                            color: '#A1A5AB',
                        }}
                    >
                        <span>Suresh Victor · with Ram S.</span>
                        <span style={{ color: '#00A88B' }}>needclarity.ai</span>
                    </div>
                </div>
            </div>
        ),
        {
            ...claritySize,
            fonts: [
                { name: 'Instrument Serif', data: serif, weight: 400, style: 'normal' },
                { name: 'JetBrains Mono', data: mono, weight: 500, style: 'normal' },
            ],
        }
    );
}
