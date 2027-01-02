/* eslint-disable @typescript-eslint/no-require-imports -- EAS Metadata reads this file with require(). */
// Binweigh's App Store listing, en-US only. No App Store Connect record yet. A working name: not cleared.
// Demand is not validated; no competitor complaint is named (BRIEF.md). Screenshots do not exist yet.
const { appleMetadata } = require('../../scripts/apple-store-metadata.cjs');

const description = `Binweigh is a kitchen food waste log for cafés, bakeries and restaurants. Weigh what goes in the bin, give it a reason, and read the week in weight and money.

AT THE BIN
Pick the item, tap a weight or type it in grams or ounces, choose why: overmade, spoiled, trim, expired, dropped or plate.

THE WEEK
Total weight and estimated cost, one bar split by reason, a table of reasons and the three costliest items. Compare with last week.

YOUR RECORDS
The log stays on your device and works offline, with no account. Export CSV, make a backup and restore it. Costs are estimates from the price per kilogram you type; they are not accounting figures.

We receive anonymous usage statistics: app opens, session length and feature counts. They go to our own server, are not linked to you and never include what you enter. You can turn them off in Settings.`;

module.exports = appleMetadata({
  dir: __dirname,
  slug: 'binweigh',
  name: 'Binweigh',
  title: 'Binweigh: Food Waste Log',
  subtitle: 'Weigh kitchen discards',
  categories: ['BUSINESS', 'FOOD_AND_DRINK'],
  free: true,
  locales: require('./store-locales.cjs'),
  reminders: true,
  automaticRelease: true,
  promoText: 'Weigh it before the bag is tied. See the week by reason, item and cost.',
  keywords: [
    'kitchen',
    'waste',
    'cafe',
    'bakery',
    'restaurant',
    'bin',
    'offline',
    'tracker',
    'cost',
  ],
  description,
  purpose:
    'Binweigh records food discards in a kitchen: item, weight, reason and an estimated cost, and shows totals for the week.',
  audience: 'café, bakery and restaurant kitchen managers and shift leads.',
  tryIt:
    'tap Log discard, type Bread in Find or add item, tap Add Bread, tap 500 g, tap Save discard. Answer the reminder question either way. Tap the chart symbol for the week.',
  services:
    'one, our own: a server that counts how many installs are in use. Items, weights and prices are not sent to it. There is no sign-in, advertising, AI or other outside service. Reminders are local notifications, requested only after the first saved discard, and can be turned off in Settings.',
  regulated:
    'not applicable. The app adds up weights and prices the user enters. It makes no food-safety, legal or tax statement.',
});
