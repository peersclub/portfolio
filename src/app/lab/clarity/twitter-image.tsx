import { clarityAlt, clarityContentType, claritySize, renderClarityCard } from './og-card';

export const runtime = 'nodejs';
export const alt = clarityAlt;
export const size = claritySize;
export const contentType = clarityContentType;

export default function TwitterImage() {
    return renderClarityCard();
}
