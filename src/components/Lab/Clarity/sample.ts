/**
 * One illustrative story shared by the drift board and the graph.
 * Northwind Studio is not a customer. Nothing here is product telemetry.
 */

export const SAMPLE_ORG = 'Northwind Studio';

export const sampleDecision = {
    title: 'Keep the first-run path to two screens.',
    reason: 'The leadership review named first-week drop-off as the constraint.',
    recorded: '4 Mar 2026',
};

export interface DriftStep {
    id: string;
    /** Days after the sample decision was recorded. */
    day: number;
    date: string;
    title: string;
    detail: string;
    /** Sample events that have left the decision. Zero means still aligned. */
    drift: number;
    reading: string;
    memo?: string[];
}

export const driftSteps: DriftStep[] = [
    {
        id: 'recorded',
        day: 0,
        date: '4 Mar 2026',
        title: 'Decision recorded',
        detail: 'Keep the first-run path to two screens. The reason sits beside it: first-week drop-off. Design and product are on the same note.',
        drift: 0,
        reading: 'Nothing has moved. The build in this sample still matches the decision.',
    },
    {
        id: 'screen',
        day: 4,
        date: '8 Mar 2026',
        title: 'A third screen opens',
        detail: 'Design adds an empty-state screen. The decision had left that screen out of the first run.',
        drift: 1,
        reading: 'One step off the decision. A screen was added that the note did not include.',
    },
    {
        id: 'checklist',
        day: 9,
        date: '13 Mar 2026',
        title: 'A checklist screen lands',
        detail: 'Growth adds a checklist on its own screen, a step the review had deferred until the first-run path was shorter.',
        drift: 2,
        reading: 'Two steps off. The decision still says two screens. The work now has four: the original two, the empty state, and the checklist.',
    },
    {
        id: 'notes',
        day: 16,
        date: '20 Mar 2026',
        title: 'The constraint leaves the notes',
        detail: 'The launch date moves. Sprint notes no longer mention the two-screen constraint.',
        drift: 3,
        reading: 'Three steps off. The reason is still on the decision, and it is no longer in the sprint notes.',
    },
    {
        id: 'memo',
        day: 22,
        date: '26 Mar 2026',
        title: 'Morning memo',
        detail: 'The decision still says two screens. The build in this sample has four.',
        drift: 4,
        reading: 'The gap is open. The morning memo names it.',
        memo: [
            'Decision, 4 Mar 2026. Keep the first-run path to two screens, because of first-week drop-off.',
            'Execution has moved. Day 4 added an empty-state screen. Day 9 added a checklist screen. By day 16 the constraint was gone from the sprint notes.',
            'The build in this sample has four screens. The decision still says two.',
        ],
    },
];

export function driftLabel(drift: number): string {
    if (drift === 0) return 'On the decision';
    if (drift === 1) return '1 step off';
    return `${drift} steps off`;
}

export function driftTone(drift: number): 'on' | 'off' | 'far' {
    if (drift === 0) return 'on';
    if (drift < 3) return 'off';
    return 'far';
}

const investigate = [
    'Signal. In this sample the build has four screens.',
    'The decision still says two. The reason, first-week drop-off, is still attached to that decision.',
    'Design added an empty-state screen on day 4. Growth added a checklist screen on day 9.',
    'By day 16 the two-screen constraint is no longer in the sprint notes.',
    'The morning memo names that gap. It does not rewrite the decision.',
];

export interface GraphNode {
    id: string;
    kind: string;
    label: string;
    x: number;
    y: number;
    drifted?: boolean;
    heading: string;
    intro?: string;
    body?: string;
    steps?: string[];
}

export const graphNodes: GraphNode[] = [
    {
        id: 'reason',
        kind: 'Reason',
        label: 'Drop-off',
        x: 18,
        y: 16,
        heading: 'Why it was decided',
        body: 'The leadership review named first-week drop-off as the constraint. Nothing new until the first-run path was shorter.',
    },
    {
        id: 'decision',
        kind: 'Decision',
        label: 'Two screens',
        x: 18,
        y: 48,
        heading: 'What was decided',
        body: 'Keep the first-run path to two screens. Recorded 4 Mar 2026 in this sample. The drifted outcome and the morning memo open the investigate trace.',
    },
    {
        id: 'log',
        kind: 'Log',
        label: 'Decision log',
        x: 18,
        y: 80,
        heading: 'Decision log',
        body: 'The log keeps the decision, the reasoning, and what came of it. In this sample, what came of it is a four-screen build.',
    },
    {
        id: 'product',
        kind: 'Team',
        label: 'Product',
        x: 50,
        y: 26,
        heading: 'Product',
        body: 'The team that owns the decision in this sample. The note still says two screens.',
    },
    {
        id: 'design',
        kind: 'Team',
        label: 'Design',
        x: 50,
        y: 54,
        heading: 'Design',
        body: 'On day 4, design added an empty-state screen the decision had left out of the first run.',
    },
    {
        id: 'growth',
        kind: 'Team',
        label: 'Growth',
        x: 50,
        y: 82,
        heading: 'Growth',
        body: 'On day 9, growth added a checklist screen the review had deferred.',
    },
    {
        id: 'third',
        kind: 'Event',
        label: 'Third screen',
        x: 82,
        y: 20,
        heading: 'Day 4',
        body: 'The first execution event off the decision. An empty-state screen, added by design.',
    },
    {
        id: 'outcome',
        kind: 'Outcome',
        label: 'Four screens',
        x: 82,
        y: 50,
        drifted: true,
        heading: 'Investigate',
        intro: 'Opened from the drifted outcome.',
        steps: investigate,
    },
    {
        id: 'memo',
        kind: 'Signal',
        label: 'Morning memo',
        x: 82,
        y: 80,
        drifted: true,
        heading: 'Investigate',
        intro: 'Opened from the morning memo.',
        steps: investigate,
    },
];

export interface GraphEdge {
    from: string;
    to: string;
    dashed?: boolean;
}

export const graphEdges: GraphEdge[] = [
    { from: 'decision', to: 'reason' },
    { from: 'decision', to: 'log' },
    { from: 'decision', to: 'product' },
    { from: 'decision', to: 'design' },
    { from: 'decision', to: 'growth' },
    { from: 'design', to: 'third' },
    { from: 'third', to: 'outcome' },
    { from: 'growth', to: 'outcome' },
    { from: 'decision', to: 'outcome', dashed: true },
    { from: 'outcome', to: 'memo' },
];

const DIRS = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'] as const;
export type ArrowDir = (typeof DIRS)[number];

export function isArrowDir(key: string): key is ArrowDir {
    return (DIRS as readonly string[]).includes(key);
}

/** Nearest node in the arrow's direction, using the laid-out coordinates. */
export function neighbor(currentId: string, dir: ArrowDir): string | null {
    const current = graphNodes.find(n => n.id === currentId);
    if (!current) return null;
    const pool = graphNodes.filter(n => {
        if (n.id === current.id) return false;
        if (dir === 'ArrowLeft') return n.x < current.x - 1;
        if (dir === 'ArrowRight') return n.x > current.x + 1;
        if (dir === 'ArrowUp') return n.y < current.y - 1;
        return n.y > current.y + 1;
    });
    if (pool.length === 0) return null;
    pool.sort((a, b) => {
        const da = (a.x - current.x) ** 2 + (a.y - current.y) ** 2;
        const db = (b.x - current.x) ** 2 + (b.y - current.y) ** 2;
        return da - db;
    });
    return pool[0].id;
}
