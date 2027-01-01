import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: 'Want a nudge now and then?',
  offerBody: 'Only about your own counts, at most every few days. Turn off in Settings.',
  offerYes: 'Nudge me',
  offerNo: 'Not now',
  section: 'Nudges',
  turnOn: 'Turn on',
  kind: { open: 'Count left running', close: 'Goal within reach', rhythm: 'Usual day' },
  kindHint: {
    open: 'A count untouched for a few days.',
    close: 'A goal that is almost reached.',
    rhythm: 'The weekday you usually count on.',
  },
  hour: 'Time of day',
  hours: { 9: 'Morning', 13: 'Midday', 18: 'Evening' },
  lines: {
    open: [
      ['{name} stopped at {count}', 'Last tap on {day}. Keep going, or reset to file it.'],
      ['Still clicked to {count}', '{name} has waited since {day}. One hold on Reset puts it in history.'],
      ['{count} and holding', '{name}, untouched since {day}. Finished? File it. Not yet? Carry on.'],
      ['A count left on the counter', '{name}: {count}, since {day}. The wheels do not mind. Your history might.'],
      ['{name} is mid-count', '{count} so far, last tap {day}. Pick it up where you left it.'],
      ['Left at {count}', 'That was {name} on {day}. Reset files it with its times; nothing is lost.'],
    ],
    close: [
      ['{left} to go', '{name} is at {count} of {goal}.'],
      ['{name}: {count} of {goal}', 'The last {left} are the shortest.'],
      ['Close to {goal}', '{name} needs {left} more.'],
      ['Almost a full bar', '{name}, {count} of {goal}. {left} left.'],
      ['{left} taps from done', '{name} stopped at {count}. The goal is {goal}.'],
      ['Within reach: {goal}', '{name} has {count}. That leaves {left}.'],
    ],
    rhythm: [
      ['{day} again', 'Your last {day} count for {name} was {last}.'],
      ['It is {day}', '{name} usually gets counted today. Last time: {last}.'],
      ['A {day} habit', '{name} reached {last} last time. Ready when you are.'],
      ['{name}, on schedule', 'You count it most {day}s. The last one ended at {last}.'],
      ['Same day, new tally', 'Last {day}, {name} ended at {last}.'],
      ['Your {day} count', '{name} reached {last} the last time.'],
    ],
  },
};

export default n;
