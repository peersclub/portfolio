import type { Pt } from './moves';

/** Ease-in-out cubic. Slow at the ends, faster through the middle. */
export function easeInOutCubic(t: number): number {
    const x = Math.min(1, Math.max(0, t));
    return x < 0.5 ? 4 * x * x * x : 1 - ((-2 * x + 2) ** 3) / 2;
}

export function clamp01(n: number): number {
    return Math.min(1, Math.max(0, n));
}

/** Uniform Catmull-Rom, sampled. Two-point strokes stay straight. */
export function catmullRom(pts: Pt[], samplesPerSeg = 10): Pt[] {
    if (pts.length < 3) return pts.map((p) => ({ x: clamp01(p.x), y: clamp01(p.y) }));
    const p = [pts[0], ...pts, pts[pts.length - 1]];
    const out: Pt[] = [];
    for (let i = 1; i < p.length - 2; i++) {
        const p0 = p[i - 1];
        const p1 = p[i];
        const p2 = p[i + 1];
        const p3 = p[i + 2];
        for (let s = 0; s < samplesPerSeg; s++) {
            const t = s / samplesPerSeg;
            const t2 = t * t;
            const t3 = t2 * t;
            out.push({
                x: clamp01(
                    0.5 *
                        (2 * p1.x +
                            (-p0.x + p2.x) * t +
                            (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
                            (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
                ),
                y: clamp01(
                    0.5 *
                        (2 * p1.y +
                            (-p0.y + p2.y) * t +
                            (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
                            (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3),
                ),
            });
        }
    }
    out.push({ x: clamp01(pts[pts.length - 1].x), y: clamp01(pts[pts.length - 1].y) });
    return out;
}

export function arcLengths(pts: Pt[]): number[] {
    const acc = [0];
    for (let i = 1; i < pts.length; i++) {
        acc.push(acc[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
    }
    return acc;
}

export function pointAt(
    pts: Pt[],
    acc: number[],
    distance: number,
): { x: number; y: number; angle: number } {
    const last = pts.length - 1;
    const angleBetween = (a: Pt, b: Pt) => Math.atan2(b.y - a.y, b.x - a.x);
    if (last < 0) return { x: 0.5, y: 0.5, angle: 0 };
    if (last === 0) return { x: pts[0].x, y: pts[0].y, angle: 0 };
    if (distance <= 0) return { x: pts[0].x, y: pts[0].y, angle: angleBetween(pts[0], pts[1]) };
    const total = acc[last] ?? 0;
    if (distance >= total) {
        return { x: pts[last].x, y: pts[last].y, angle: angleBetween(pts[last - 1], pts[last]) };
    }
    let i = 1;
    while (i < acc.length && acc[i] < distance) i++;
    const span = (acc[i] ?? 0) - (acc[i - 1] ?? 0) || 1;
    const t = (distance - (acc[i - 1] ?? 0)) / span;
    const a = pts[i - 1];
    const b = pts[i];
    return {
        x: a.x + (b.x - a.x) * t,
        y: a.y + (b.y - a.y) * t,
        angle: angleBetween(a, b),
    };
}

export function toSvgPath(pts: Pt[]): string {
    return pts
        .map((p, i) => `${i === 0 ? 'M' : 'L'}${(p.x * 100).toFixed(2)} ${(p.y * 100).toFixed(2)}`)
        .join(' ');
}

/** Triangle wave in 0..1 over a ping-pong cycle of 2× duration. */
export function pingpong(elapsed: number, duration: number): number {
    const cycle = duration * 2;
    const m = ((elapsed % cycle) + cycle) % cycle;
    return m <= duration ? m / duration : (cycle - m) / duration;
}
