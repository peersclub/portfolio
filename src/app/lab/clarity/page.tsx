import type { Metadata } from 'next';
import { Instrument_Serif } from 'next/font/google';
import ClarityPage from '@/components/Lab/Clarity/ClarityPage';
import { labProjects } from '@/data/lab';
import './clarity.css';

const clarity = labProjects.find(p => p.slug === 'clarity');

const serif = Instrument_Serif({
    subsets: ['latin'],
    weight: '400',
    style: ['normal', 'italic'],
    variable: '--cl-serif',
    display: 'swap',
});

const title = 'Clarity | Lab | Suresh Victor';
const description = clarity
    ? `${clarity.oneLine} ${clarity.credit ?? 'Co-founded with Ram S.'} Live at needclarity.ai.`
    : 'Clarity, a Lab product by Suresh Victor.';

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: '/lab/clarity' },
    openGraph: {
        title,
        description,
        type: 'article',
        url: '/lab/clarity',
    },
    twitter: {
        card: 'summary_large_image',
        title,
        description,
    },
};

export default function ClarityRoute() {
    return (
        <div className={`clarity-page ${serif.variable}`}>
            <ClarityPage />
        </div>
    );
}
