import type { Strings } from '../types.ts';

export const en: Strings = {
  color: { brass: 'Brass', signal: 'Red', teal: 'Teal', cobalt: 'Blue', moss: 'Green', plum: 'Plum' },

  countersTitle: 'Counters',
  addCounter: 'Add counter',
  defaultName: 'Counter',
  emptyTitle: 'Count anything',
  emptyHint: 'People at the door, laps, reps, rows. One tap each.',
  openSettings: 'Settings',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count} of ${goal}`),
  openHint: 'Opens the counter.',
  goalShort: (goal) => `Goal ${goal}`,

  back: 'Back',
  plateHint: (step) => `Tap anywhere to add ${step}. Swipe up or down to change the count.`,
  minus: (step) => `Take away ${step}`,
  undo: 'Undo last tap',
  edit: 'Edit counter',
  history: 'History',
  reset: 'Reset',
  resetHint: 'Hold to reset',
  savedToHistory: 'Saved to history',
  undoReset: 'Undo',
  goalReached: 'Goal reached',
  pace: (perMinute) => `${perMinute} per min`,
  lastMinute: (n) => `${n} in the last minute`,
  sinceLast: (clock) => `Last tap ${clock} ago`,
  sessionTime: (clock) => `Session ${clock}`,
  notStarted: 'Tap to start counting',
  atLimit: 'This is the highest count.',

  editTitle: 'Edit counter',
  name: 'Name',
  step: 'Step',
  stepSpoken: (n) => `Step ${n}`,
  goal: 'Goal',
  noGoal: 'No goal',
  goalValue: (n) => `Goal ${n}`,
  lessGoal: 'Lower goal',
  moreGoal: 'Raise goal',
  colorLabel: 'Colour',
  save: 'Save',
  cancel: 'Cancel',
  deleteCounter: 'Delete',
  deleteTitle: (name) => `Delete ${name}?`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `Its count of ${count} will be gone for good.`
      : `Its count of ${count} and ${sessions} saved ${sessions === 1 ? 'session' : 'sessions'} will be gone for good.`,

  historyEmptyTitle: 'No sessions yet',
  historyEmptyHint: 'Reset a counter to save its session here.',
  sessionRow: (when, count, duration) => `${when} · ${count} in ${duration}`,
  shareCsv: 'Share CSV',
  runningNow: 'Now counting',

  settingsTitle: 'Settings',
  counting: 'Counting',
  tapClick: 'Tap click',
  tapClickHint: 'A light vibration on every count.',
  keepAwake: 'Keep screen on',
  keepAwakeHint: 'While a counter is open.',
  data: 'Your data',
  exportAll: 'Export all',
  exportHint: 'Every session as a CSV file for a spreadsheet.',
  about: 'About',
  privacy: 'Privacy',
  support: 'Support',
  terms: 'Terms of Use',
  footer: 'No ads, no account. Works offline.',
  unreadable: 'Saved data could not be read. It is kept aside and nothing was written over it.',
  shareFailed: 'The file could not be shared.',

  csv: {
    counter: 'Counter', started: 'Started', ended: 'Ended', count: 'Count', taps: 'Taps', perMinute: 'Per minute',
    status: 'Status', running: 'running', filed: 'saved',
  },
};

export default en;
