/** Public Cine Guide names only. The Lab text names these two.
 *  Readings describe the sample paths on this page, not copy from the app.
 *  The catalogue has 21 moves, 52 variants and 6 categories; this is not that list.
 */

export type MoveId = 'tilt-up' | 'room-sweep';

export interface Pt {
    x: number;
    y: number;
}

export interface SampleMove {
    id: MoveId;
    name: string;
    /** Sample reading of the name. Not a line from the app. */
    reads: string;
    /** Normalized stand-in path. Not the app's spline. */
    points: Pt[];
}

export const SAMPLE_MOVES: SampleMove[] = [
    {
        id: 'tilt-up',
        name: 'Tilt-Up Hero Reveal',
        reads: 'A rise through the frame, from low to high.',
        points: [
            { x: 0.5, y: 0.8 },
            { x: 0.5, y: 0.2 },
        ],
    },
    {
        id: 'room-sweep',
        name: 'Room Sweep',
        reads: 'One sideways pass across the frame.',
        points: [
            { x: 0.16, y: 0.5 },
            { x: 0.84, y: 0.5 },
        ],
    },
];

export function moveById(id: MoveId): SampleMove {
    const move = SAMPLE_MOVES.find((m) => m.id === id);
    if (!move) throw new Error(`Unknown sample move: ${id}`);
    return move;
}

export const SAMPLE_SCENES: { id: string; prompt: string; shots: MoveId[] }[] = [
    {
        id: 'face',
        prompt: 'The subject steps into frame and the camera rises to their face.',
        shots: ['tilt-up'],
    },
    {
        id: 'room',
        prompt: 'Show the room in one pass.',
        shots: ['room-sweep'],
    },
    {
        id: 'both',
        prompt: 'Rise to the subject, then sweep the room they are standing in.',
        shots: ['tilt-up', 'room-sweep'],
    },
];
