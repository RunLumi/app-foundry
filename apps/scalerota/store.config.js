/* eslint-disable @typescript-eslint/no-require-imports -- EAS Metadata loads this file with require() (CommonJS). */
// App Store listing for EAS Metadata (`eas metadata:push`). Review contact name and phone come from env vars.
const fs = require('node:fs');
const path = require('node:path');
const { appleMetadata } = require('../../scripts/apple-store-metadata.cjs');

const localesFile = path.join(__dirname, 'store-locales.cjs');

module.exports = appleMetadata({
  "dir": __dirname,
  "slug": "scalerota",
  "name": "ScaleRota",
  "title": "Reptile Tracker: ScaleRota",
  "subtitle": "Snake feeding, shed & weights",
  "locales": fs.existsSync(localesFile) ? require(localesFile) : undefined,
  "categories": [
    "LIFESTYLE",
    "PRODUCTIVITY"
  ],
  "assetNoun": "animal",
  "promoText": "One-tap Fed, Refused, Shed and Weigh buttons for every animal, with days since the last meal and the next feeding day.",
  "keywords": [
    "gecko",
    "ball",
    "python",
    "lizard",
    "bearded dragon",
    "tortoise",
    "turtle",
    "chameleon",
    "pet care",
    "enclosure",
    "vivarium",
    "herp"
  ],
  "releaseNotes": "• ScaleRota now speaks your language: screens, reminders and the Pro screen follow your phone's language (34 languages).\n• Weights, lengths and dates are written the way your language writes them, and lengths accept a decimal comma, such as 92,5 cm.\n• Restoring a backup shows the day it was made before anything is replaced.\n• Better layout for right-to-left languages.",
  "tryIt": "tap Add your first animal, enter a name and feeding interval, then use the Fed, Refused, Shed and Weigh buttons on its tile. Undo is offered after each tap.",
  "description": "ScaleRota is a fast care log for reptile keepers. Every animal gets a roster tile with one-tap Fed, Refused, Shed and Weigh buttons — log it the moment it happens, undo if you tapped the wrong one.\n\n• Days since the last meal and the next feeding day from your own interval\n• Refusals in a row, last shed and the days between recent sheds\n• Weights in grams and length in cm, with the change since the last weigh-in and a chart of the last 12 weigh-ins\n• Filter an animal's care log to feeds, sheds, weights, enclosure care or notes\n• Enclosure care: spot clean, full clean, substrate, water, bulb/UVB\n• Restored the wrong backup or deleted everything by mistake? Put your records back from the recovery copy\n• Screens and reminders in 34 languages, following your phone's language\n• No account. Your records stay on your device.\n\nScaleRota Pro adds more animals, feeding-day reminders, CSV export and backup & restore.\n\nScaleRota is a record keeper. It does not give veterinary, health or husbandry advice and does not suggest feeding schedules. If you're worried about your animal, contact a reptile veterinarian."
});
