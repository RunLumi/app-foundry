import type { DataStrings } from '../dataTypes.ts';

const d: DataStrings = {
  backup: 'Varmuuskopioi',
  backupHint: 'Kaikki laskurit ja historia yhdessä tiedostossa, jonka säilytät itse.',
  restore: 'Palauta',
  restoreHint: 'Korvaa tämänhetkiset tiedot varmuuskopiotiedostolla.',
  restoreTitle: (counters, sessions) =>
    `Palautetaanko ${counters} ${counters === 1 ? 'laskuri' : 'laskuria'} ja ${sessions} ${sessions === 1 ? 'istunto' : 'istuntoa'}?`,
  restoreMessage: 'Kaikki tässä puhelimessa nyt oleva korvataan. Siitä säilytetään kopio puhelimessa.',
  restoreConfirm: 'Korvaa',
  restoreBad: 'Tiedosto ei ole Clicktick-varmuuskopio, tai se on vioittunut. Mitään ei muutettu.',
  restoreDone: 'Varmuuskopio palautettu.',
};

export default d;
