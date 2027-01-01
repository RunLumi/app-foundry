/* eslint-disable @typescript-eslint/no-require-imports -- EAS Metadata loads these files with require() (CommonJS). */
// Translated App Store listings for Clicktick (37 locales), loaded by store.config.js. Written natively, not word for
// word, on 2027-01-01 from the English listing; the app itself is in 34 languages. Native-speaker review is still
// pending. Split in two files only to keep each one readable.
// Google Play (scripts/store/play-upload.mjs) reads playTitle, playShort and playFull from the same entries: the title,
// the translated subtitle as the short description (Play allows 80 characters) and the full description.
const all = { ...require('./store-locales-a.cjs'), ...require('./store-locales-b.cjs') };
module.exports = Object.fromEntries(
  Object.entries(all).map(([locale, l]) => [locale, { ...l, playTitle: l.title, playShort: l.subtitle, playFull: l.description }]),
);
