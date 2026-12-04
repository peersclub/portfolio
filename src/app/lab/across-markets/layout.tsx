import type { Viewport } from 'next';
import { Anek_Latin } from 'next/font/google';
import './across-markets.css';

const anek = Anek_Latin({
    subsets: ['latin'],
    weight: 'variable',
    display: 'swap',
    variable: '--am-font',
    adjustFontFallback: true,
});

export const viewport: Viewport = {
    themeColor: '#07080C',
};

export default function AcrossMarketsLayout({ children }: { children: React.ReactNode }) {
    return <div className={`am-page ${anek.className} ${anek.variable}`}>{children}</div>;
}
