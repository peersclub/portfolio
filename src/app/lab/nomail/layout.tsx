import type { Viewport } from 'next';

export const viewport: Viewport = {
    themeColor: '#0A0C12',
};

export default function NoMailLayout({ children }: { children: React.ReactNode }) {
    return children;
}
