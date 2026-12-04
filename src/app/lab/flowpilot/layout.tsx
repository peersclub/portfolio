import type { Viewport } from 'next';
import './flowpilot.css';

export const viewport: Viewport = {
    themeColor: '#000000',
};

export default function FlowPilotLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="fp">
            <div className="fp-wrap">{children}</div>
        </div>
    );
}
