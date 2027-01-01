import type { Lines } from '../core/nudge.ts';

/**
 * Nudge copy for one language: the in-app offer, the Settings section and the notification lines. Lines are written
 * by hand in the app's voice (dry, exact, a little wry, like the clicker itself), never translated word for word.
 * Each kind has at least six lines. Placeholders in braces are filled by the app and must all stay:
 *   open:   {name} counter name, {count} its count, {day} weekday of the last tap ("Tuesday")
 *   close:  {name}, {count}, {goal}, {left} (goal minus count)
 *   rhythm: {name}, {day} today's weekday, {last} the count of the last session on that weekday
 */
export interface NudgeStrings {
  offerTitle: string; // card title after the first saved session: "Want a nudge now and then?"
  offerBody: string; // one line: "Only about your own counts, at most every few days. Turn off in Settings."
  offerYes: string; // button, 1–3 words: "Nudge me"
  offerNo: string; // button, 1–3 words: "Not now"
  section: string; // Settings section: "Nudges"
  turnOn: string; // button when nudges are off, 1–3 words: "Turn on"
  kind: { open: string; close: string; rhythm: string }; // switch labels: "Count left running", "Goal within reach", "Usual day"
  kindHint: { open: string; close: string; rhythm: string }; // one line each
  hour: string; // label "Time of day"
  hours: { 9: string; 13: string; 18: string }; // "Morning", "Midday", "Evening"
  lines: Lines;
}
