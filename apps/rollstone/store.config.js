/* eslint-disable @typescript-eslint/no-require-imports -- EAS Metadata reads this file with require(). */
// Rollstone's App Store listing: en-US here, 37 more locales in store-locales.cjs.
// App Privacy, entered by hand: Data Not Linked to You: Identifiers (Device ID), Usage Data (Product Interaction) and
// Location (Coarse Location), purpose Analytics, no tracking. The same three stand in app.json.
const { appleMetadata } = require('../../scripts/apple-store-metadata.cjs');

module.exports = appleMetadata({
  dir: __dirname,
  slug: 'rollstone',
  name: 'Rollstone',
  free: true,
  automaticRelease: true,
  reminders: true,
  locales: require('./store-locales.cjs'),
  title: 'Dice Roller: Rollstone',
  subtitle: 'RPG dice, advantage, saves',
  categories: ['ENTERTAINMENT', 'UTILITIES'],
  promoText:
    'Tap the dice, tap Roll, read the total from across the table. Advantage, keep-highest and bonuses built in, your usual rolls one tap away, and no ads between rolls.',
  keywords: ['roleplay', 'rpg', 'd20', 'tabletop', 'polyhedral', 'dm', 'dungeon', 'board', 'game', 'd6', 'offline', 'percentile'],
  tryIt:
    'the tray opens holding 1d20; tap Roll at the bottom and the total appears in the dark well with the die under it. Tap the d6 chip twice and the Bonus plus button three times: the formula reads 1d20 + 2d6 + 3. Tap the eraser to empty the tray, tap d20 once, and choose Advantage: it becomes 2d20 keep highest 1, and the dropped die is shown as a dashed outline marked "dropped". The pencil opens Type dice: enter 4d6kh3 and tap Use dice. Save roll names the tray (for example "Stats") and puts it under Saved rolls, where one tap rolls it. The clock symbol opens History with every roll, Share CSV and Clear. After five rolls a card offers nudges once; either answer is fine. Settings has Roll click, nudge switches, Export all, Back up, Restore and the usage statistics switch.',
  purpose:
    'Rollstone is a dice roller for tabletop games: a person builds a formula of polyhedral dice (d4 to d100, or any size up to 1000 sides) with a bonus, advantage or keep-highest, rolls it, and reads the total and every die. It keeps saved rolls, a local history and exports CSV files.',
  audience:
    'tabletop role-playing players and game masters (D&D and similar games), board gamers who lost or lack a die, and families playing dice games.',
  services:
    'Only our own anonymous usage statistics, described at the end of this answer. No account, login, advertising, AI service or payment processor. Nudges are local notifications about the user\'s own rolls, offered only after the fifth roll, and each kind can be switched off in Settings. The system review prompt may appear after repeat use, never while a sheet is open.',
  regulated:
    'not applicable. The app rolls virtual dice for games. There is no gambling, betting, wagering, prizes or real money, and it makes no claim of certified randomness.',
  description:
    'A dice roller that reads like a dice tray.\n\nTap the dice you need, tap Roll, and the total lands big enough to read from across the table, with every die under it. No 3D table to wait for, no ads between rolls.\n\nSPEAKS TABLETOP\nd4, d6, d8, d10, d12, d20 and d100 one tap each, a bonus stepper, and Advantage or Disadvantage for a d20. Or type any notation: 4d6kh3, 2d20kl1, 1d12+1d6-1, d%. What you tap and what you type are the same formula.\n\nSEE EVERY DIE\nKept dice in bone, dropped dice as dashed outlines marked "dropped". A natural 20 gets a star and the words Natural 20; a natural 1 is marked too. Under each roll: the range, the average and where your total landed.\n\nYOUR USUAL ROLLS, ONE TAP AWAY\nSave a roll with a name, like Sword hit or Fireball, and roll it straight from the tray. Edit or delete it any time.\n\nHISTORY AND CSV\nEvery roll with its time, name, formula and faces. Tap one to roll it again. Share everything as a CSV file, or make a backup file and restore it later.\n\nFAIR DICE\nFaces come from your phone\'s secure random source, with no bias toward any face.\n\nNUDGES, ONLY IF YOU WANT THEM\nAfter a few rolls Rollstone offers a nudge now and then, about your own rolls: the weekday you usually play, a session with a natural 20, a saved roll you never rolled. At most every few days, and each kind can be switched off.\n\nIn 34 languages, light and dark, with VoiceOver support. No account, no ads, no subscription; everything is free. Your rolls stay on your phone. Anonymous usage statistics (app opens, session length, feature counts, never your rolls) go to our own server unless you turn them off in Settings.',
});
