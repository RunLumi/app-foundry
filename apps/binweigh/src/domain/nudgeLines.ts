/**
 * Nudge copy: dry, kitchen-literate, never guilt. A line may only claim what the ledger shows:
 * weights, counts, days, reasons and totals the app worked out. No item names.
 */
import type { Reason } from './reasons.ts';
import type { Trigger } from './types.ts';

export { TRIGGERS } from './settings.ts';

export type LineContext = Readonly<{
  /** Repeat: how often one item went in this week. */
  count: number;
  /** Recap: the biggest reason of last week. */
  reason: Reason;
  /** Recap: last week's cost, or its weight when any discard has no price. */
  amount: string;
  /** Heavy: the weight of the day before. */
  weight: string;
}>;

const NAMES: Readonly<Record<Reason, string>> = {
  overmade: 'overmade food',
  spoiled: 'spoilage',
  trim: 'trim',
  expired: 'expired stock',
  dropped: 'dropped food',
  plate: 'plate waste',
};

export const LINES: Readonly<Record<Trigger, readonly string[]>> = {
  heavy: [
    'Yesterday the bin took {weight}, well above your recent days. Worth a look at the prep list?',
    'Yesterday ran heavy at {weight}. The prep sheet may want a word.',
    '{weight} went in yesterday. That is well over your recent average.',
    'A big bin day yesterday: {weight}. Worth two minutes before prep.',
    'Yesterday weighed in at {weight}. The log shows what did it.',
    'Heavy bin yesterday, {weight}. Order, prep or bad luck?',
    'Well above your recent days: {weight} yesterday. See the reasons.',
  ],
  quiet: [
    'Three days of weighing, then nothing today. The bin has questions.',
    'No entries today. Either a spotless shift or an unweighed bag.',
    'The scale has been quiet today. Anything go out the back?',
    'Today’s sheet is still blank. One weigh fixes that.',
    'Bin round yet? The log is holding a line for today.',
    'Nothing logged so far today. Weigh it before the bag is tied.',
    'A blank day on the sheet so far. Worth a glance at the bin.',
  ],
  repeat: [
    'One item has hit the bin {count} times this week. Worth making less of it?',
    'Same item, {count} times this week. Try a smaller batch.',
    'One item shows up {count} times this week. Check the par level.',
    '{count} entries for one item this week. The log knows which.',
    'A repeat on the sheet: one item, {count} times this week.',
    'The bin has a favourite: {count} visits from one item this week.',
    '{count} times this week for the same item. The prep list can fix that.',
  ],
  recap: [
    'Last week in the bin: {amount}. The biggest reason was {reason}.',
    'Sunday count: {amount} binned last week, led by {reason}.',
    'Last week came to {amount}. Start with {reason}.',
    '{amount} went in the bin last week. Top of the sheet: {reason}.',
    'Last week’s log is closed: {amount}. Biggest reason, {reason}.',
    '{amount} last week, and {reason} was first in line.',
  ],
};

export const render = (template: string, context: LineContext): string => {
  const values = { ...context, reason: NAMES[context.reason] };
  const text = template.replace(/\{(count|reason|amount|weight)\}/g, (_, key: keyof LineContext) =>
    String(values[key]),
  );
  // A line may start with a reason or a figure.
  return text.charAt(0).toUpperCase() + text.slice(1);
};

/** True when `line` is this template with any figures filled in. */
function cameFrom(template: string, line: string): boolean {
  const parts = template.split(/\{\w+\}/).map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  return new RegExp(`^${parts.join('.+?')}$`).test(line);
}

/** Walks the pool in order from the last line of this kind, so a line never comes twice in a row. */
export function pickLine(
  trigger: Trigger,
  context: LineContext,
  delivered: readonly Readonly<{ trigger: Trigger; line: string }>[],
): string {
  const pool = LINES[trigger];
  const fired = delivered.filter((d) => d.trigger === trigger);
  const last = fired.at(-1)?.line;
  const previous = last === undefined ? -1 : pool.findIndex((t) => cameFrom(t, last));
  // A line from an older version matches nothing; the count of firings picks the place then.
  const next = previous >= 0 ? previous + 1 : fired.length;
  return render(pool[next % pool.length] ?? '', context);
}
