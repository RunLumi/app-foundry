import { BARE, faceOf, inside, samePlace, spotAt } from './board.ts';
import { walkFrom } from './walk.ts';
import { clearSerial, placeSerial, withFace, type Outcome, type Refusal } from './job.ts';
import type { Face, Job, Place, Spot, Way } from './types.ts';

/** What a run just did, so that it can be taken back. */
export type Step = {
  readonly did: 'land' | 'skip';
  readonly faceId: string;
  readonly place: Place;
  readonly serial: string;
};
export type Stepped = { ok: true; job: Job; step: Step } | { ok: false; why: Refusal };

export const walk = (face: Face): Place[] =>
  face.run === null ? [] : walkFrom(face, face.run.from, face.run.way);

const open = (face: Face): Place[] => {
  const skipped = face.run?.skipped ?? [];
  return walk(face).filter(
    (p) => spotAt(face, p)?.serial === '' && !skipped.some((s) => samePlace(s, p)),
  );
};
/** Where the next serial lands: the first empty place of the walk. Null when the run is over or none was started. */
export const nextPlace = (face: Face): Place | null => open(face)[0] ?? null;
export const runLeft = (face: Face): number => open(face).length;

export function startRun(job: Job, faceId: string, from: Place, way: Way, now: number) {
  const face = faceOf(job, faceId);
  if (face === undefined || !inside(face, from)) return { ok: false, why: 'gone' } as const;
  return withFace(job, faceId, (f) => ({ ...f, run: { from, way, skipped: [] } }), now, true);
}

/** A run over the whole face, from the corner where this way of walking begins. What is mapped is passed over. */
export function cornerRun(job: Job, faceId: string, way: Way, now: number) {
  const face = faceOf(job, faceId);
  if (face === undefined) return { ok: false, why: 'gone' } as const;
  const from = { row: way.down ? 0 : face.rows - 1, col: way.right ? 0 : face.cols - 1 };
  return startRun(job, faceId, from, way, now);
}

export function landNext(
  job: Job,
  faceId: string,
  serial: string,
  now: number,
  okay = false,
): Stepped {
  const face = faceOf(job, faceId);
  if (face === undefined) return { ok: false, why: 'gone' };
  const place = nextPlace(face);
  if (place === null) return { ok: false, why: 'run-over' };
  const done = placeSerial(job, faceId, place, serial, now, okay);
  return done.ok ? { ...done, step: { did: 'land', faceId, place, serial } } : done;
}

export function skipNext(job: Job, faceId: string, now: number): Stepped {
  const face = faceOf(job, faceId);
  const place = face === undefined ? null : nextPlace(face);
  if (place === null) return { ok: false, why: 'run-over' };
  const done = withFace(
    job,
    faceId,
    (f) => (f.run === null ? f : { ...f, run: { ...f.run, skipped: [...f.run.skipped, place] } }),
    now,
    true,
  );
  return done.ok ? { ...done, step: { did: 'skip', faceId, place, serial: '' } } : done;
}

/** Shift on: the walk from `place` to the first empty place after it. The serials in between move one place on. */
function shiftSpan(face: Face, place: Place): { path: Place[]; i: number; j: number } | Refusal {
  if (face.run === null) return 'no-start';
  const path = walk(face);
  const i = path.findIndex((p) => samePlace(p, place));
  if (i < 0) return 'gone';
  if (spotAt(face, place)?.serial === '') return 'no-serial';
  const j = path.findIndex((p, k) => k > i && spotAt(face, p)?.serial === '');
  return j < 0 ? 'full' : { path, i, j };
}

/** How many serials Shift on would move from this place, or why it cannot. */
export function shiftCount(face: Face, place: Place): number | Refusal {
  const span = shiftSpan(face, place);
  return typeof span === 'string' ? span : span.j - span.i;
}

/** Moves the serial at `place` and every following one along the run's walk one place on, up to the first empty place. `place` is left empty. Strings are not touched: they are wired to places. */
export function shiftOn(job: Job, faceId: string, place: Place, now: number): Outcome {
  const face = faceOf(job, faceId);
  if (face === undefined) return { ok: false, why: 'gone' };
  const span = shiftSpan(face, place);
  if (typeof span === 'string') return { ok: false, why: span };
  const { path, i, j } = span;
  const index = ({ row, col }: Place): number => row * face.cols + col;
  // Destination index -> the index its spot comes from.
  const from = new Map<number, number>(
    path.slice(i, j).map((p, k) => [index(path[i + k + 1] ?? p), index(p)] as const),
  );
  const spots: Spot[] = face.spots.map((s, n) => {
    const source = from.get(n);
    if (source !== undefined) return face.spots[source] ?? s;
    return n === index(place) ? BARE : s;
  });
  return withFace(
    job,
    faceId,
    (f) => ({
      ...f,
      spots,
      run:
        f.run === null
          ? null
          : { ...f.run, skipped: f.run.skipped.filter((p) => !samePlace(p, place)) },
    }),
    now,
  );
}

/** Shift back: the walk from `place` to the first empty place after it, or to the end of the walk. `end` is exclusive. */
function backSpan(face: Face, place: Place): { path: Place[]; i: number; end: number } | Refusal {
  if (face.run === null) return 'no-start';
  const path = walk(face);
  const i = path.findIndex((p) => samePlace(p, place));
  if (i < 0) return 'gone';
  if (spotAt(face, place)?.serial === '') return 'no-serial';
  const j = path.findIndex((p, k) => k > i && spotAt(face, p)?.serial === '');
  const end = j < 0 ? path.length : j;
  return end - i < 2 ? 'nothing-left' : { path, i, end };
}

/** How many serials Shift back would move from this place, or why it cannot. */
export function shiftBackCount(face: Face, place: Place): number | Refusal {
  const span = backSpan(face, place);
  return typeof span === 'string' ? span : span.end - span.i - 1;
}

/** Removes the serial at `place` and moves every following one along the walk one place back, up to the first empty place. The last place of that span is left empty. Strings are not touched. */
export function shiftBack(job: Job, faceId: string, place: Place, now: number): Outcome {
  const face = faceOf(job, faceId);
  if (face === undefined) return { ok: false, why: 'gone' };
  const span = backSpan(face, place);
  if (typeof span === 'string') return { ok: false, why: span };
  const { path, i, end } = span;
  const last = path[end - 1] ?? place;
  const index = ({ row, col }: Place): number => row * face.cols + col;
  // Destination index -> the index its spot comes from. The removed spot at `place` is overwritten.
  const from = new Map<number, number>(
    path.slice(i, end - 1).map((p, k) => [index(p), index(path[i + k + 1] ?? p)] as const),
  );
  const spots: Spot[] = face.spots.map((s, n) => {
    const source = from.get(n);
    if (source !== undefined) return face.spots[source] ?? s;
    return n === index(last) ? BARE : s;
  });
  return withFace(
    job,
    faceId,
    (f) => ({
      ...f,
      spots,
      run:
        f.run === null
          ? null
          : { ...f.run, skipped: f.run.skipped.filter((p) => !samePlace(p, last)) },
    }),
    now,
  );
}

/** Undo. A serial is only taken off if it is still the one that landed. */
export function takeBack(job: Job, { did, faceId, place, serial }: Step, now: number) {
  const face = faceOf(job, faceId);
  const spot = face === undefined ? undefined : spotAt(face, place);
  if (spot === undefined) return { ok: false, why: 'gone' } as const;
  if (did === 'land')
    return spot.serial === serial
      ? clearSerial(job, faceId, place, now)
      : ({ ok: false, why: 'moved-on' } as const);
  const back = (f: Face): Face =>
    f.run === null
      ? f
      : { ...f, run: { ...f.run, skipped: f.run.skipped.filter((s) => !samePlace(s, place)) } };
  return withFace(job, faceId, back, now, true);
}
