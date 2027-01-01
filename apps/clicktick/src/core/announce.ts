import { crossedGoal } from './counters.ts';
import { MAX_COUNT, type Counter } from './types.ts';

/**
 * What a screen reader should hear after a count changed, beyond the number itself: the goal when this change
 * crossed it, the limit when this change reached the highest count the step allows. Null otherwise.
 */
export type Announcement = 'goal' | 'limit' | null;

export function announcement(before: Counter | undefined, after: Counter | undefined): Announcement {
  if (!before || !after || before.count === after.count) return null;
  if (crossedGoal(before, after)) return 'goal';
  const atLimit = (c: Counter) => c.count + c.step > MAX_COUNT;
  if (atLimit(after) && !atLimit(before)) return 'limit';
  return null;
}
