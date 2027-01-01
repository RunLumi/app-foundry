/* eslint-disable @typescript-eslint/no-require-imports -- EAS Metadata reads this file with require(). */
// Clicktick's App Store listing: en-US here, 37 more locales in store-locales.cjs.
// App Privacy, entered by hand: Data Not Linked to You: Identifiers (Device ID), Usage Data (Product Interaction) and
// Location (Coarse Location), purpose Analytics, no tracking. The same three stand in app.json.
const { appleMetadata } = require('../../scripts/apple-store-metadata.cjs');

module.exports = appleMetadata({
  dir: __dirname,
  slug: 'clicktick',
  name: 'Clicktick',
  free: true,
  automaticRelease: true,
  reminders: true,
  locales: require('./store-locales.cjs'),
  title: 'Tally Counter: Clicktick',
  subtitle: 'Tap to count. Undo. History.',
  categories: ['UTILITIES', 'PRODUCTIVITY'],
  promoText:
    'The whole screen is the button, so a fast thumb never drops a count. Every tap is logged: undo the last one, see your pace, and reset into history, not into nothing.',
  keywords: ['clicker', 'counter', 'click', 'people', 'lap', 'rep', 'headcount', 'knitting', 'row', 'inventory', 'offline'],
  tryIt:
    'tap Add counter: a counter opens with four digit windows. Tap anywhere on the coloured plate a few times; each tap adds one. The arrow at the top takes the last tap back, the minus takes one away. The pencil opens Edit: choose step +5, set a goal and a colour, tap Save. Press and hold Reset at the bottom for about half a second: the session goes to History and a banner offers Undo for six seconds. The clock symbol opens History with a Share CSV button. Back on Counters, a card offers nudges once; either answer is fine. Settings has tap click, keep screen on, nudge switches, Export all, Back up, Restore and the usage statistics switch.',
  purpose:
    'Clicktick is a tally counter: a person taps the screen to count things they are watching, such as people coming in, laps, repetitions, knitted rows or stock. It keeps several counters, logs the time of each tap for undo and pace, files a session in a local history when it is reset, and exports CSV files.',
  audience:
    'anyone who counts by hand: door and event staff, coaches and swimmers, knitters, birders and survey volunteers, teachers taking a headcount, and people doing stocktakes.',
  services:
    'Only our own anonymous usage statistics, described at the end of this answer. No account, login, advertising, AI service or payment processor. Nudges are local notifications about the user\'s own counts, offered only after the first saved session, and each kind can be switched off in Settings. The system review prompt may appear after repeat use, never while counting.',
  regulated:
    'not applicable. The app counts taps. It makes no claim of certified accuracy and gives no advice.',
  description:
    'A tally counter with the whole screen as its button.\n\nTouch the plate and it counts, on the touch itself, so a fast thumb never drops one. Each digit sits in its own window, like the wheels of a hand clicker. Nothing else ever appears on that screen: no ads, no pop-ups.\n\nEVERY TAP IS WRITTEN DOWN\nUndo takes back the last tap. The session shows how long it has run, how long since the last tap, and the pace per minute.\n\nRESET WITHOUT REGRET\nReset is a press-and-hold on its own button, away from the plate. It files the session in history with its start, end and total, and a banner offers Undo for six seconds. Deleting a counter asks first and says what will go.\n\nAS MANY COUNTERS AS YOU NEED\nPeople in, laps, rows, robins. Each has its own colour, a step of 1, 2, 5 or 10, and an optional goal with a progress bar.\n\nHISTORY AND CSV\nEvery saved session with date, duration, total and pace. Share one counter or everything as a CSV file for a spreadsheet, or make a backup file and restore it later.\n\nMADE FOR COUNTING WITHOUT LOOKING\nA light click on every count, which you can switch off. The screen stays on while a counter is open. VoiceOver users swipe up and down on the plate to count.\n\nNUDGES, ONLY IF YOU WANT THEM\nAfter your first saved session Clicktick offers a nudge now and then, about your own counts: a count left running, a goal within reach, the weekday you usually count on. At most every few days, and each kind can be switched off.\n\nIn 34 languages, light and dark. No account, no ads, no subscription; everything is free. Counts stay on your phone. Anonymous usage statistics (app opens, session length, feature counts, never what you count) go to our own server unless you turn them off in Settings.',
});
