import type { Strings } from '../types.ts';

const s: Strings = {
  color: { brass: 'Messinki', signal: 'Punainen', teal: 'Sinivihreä', cobalt: 'Sininen', moss: 'Vihreä', plum: 'Luumu' },

  countersTitle: 'Laskurit',
  addCounter: 'Lisää laskuri',
  defaultName: 'Laskuri',
  emptyTitle: 'Laske mitä vain',
  emptyHint: 'Ihmiset ovella, kierrokset, toistot, kerrokset. Yksi napautus kutakin.',
  openSettings: 'Asetukset',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count}/${goal}`),
  openHint: 'Avaa laskurin.',
  goalShort: (goal) => `Tavoite ${goal}`,

  back: 'Takaisin',
  plateHint: (step) => `Lisää ${step} napauttamalla mitä tahansa kohtaa. Muuta lukemaa pyyhkäisemällä ylös tai alas.`,
  minus: (step) => `Vähennä ${step}`,
  undo: 'Kumoa viime napautus',
  edit: 'Muokkaa laskuria',
  history: 'Historia',
  reset: 'Nollaa',
  resetHint: 'Nollaa pitämällä painettuna',
  savedToHistory: 'Tallennettu historiaan',
  undoReset: 'Kumoa',
  goalReached: 'Tavoite saavutettu',
  pace: (perMinute) => `${perMinute} / min`,
  lastMinute: (n) => `${n} viime minuutin aikana`,
  sinceLast: (clock) => `Viime napautus ${clock} sitten`,
  sessionTime: (clock) => `Istunto ${clock}`,
  notStarted: 'Aloita napauttamalla',
  atLimit: 'Tämä on suurin mahdollinen lukema.',

  editTitle: 'Muokkaa laskuria',
  name: 'Nimi',
  step: 'Askel',
  stepSpoken: (n) => `Askel ${n}`,
  goal: 'Tavoite',
  noGoal: 'Ei tavoitetta',
  goalValue: (n) => `Tavoite ${n}`,
  lessGoal: 'Pienennä tavoitetta',
  moreGoal: 'Suurenna tavoitetta',
  colorLabel: 'Väri',
  save: 'Tallenna',
  cancel: 'Peruuta',
  deleteCounter: 'Poista',
  deleteTitle: (name) => `Poistetaanko ${name}?`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `Lukema ${count} poistetaan pysyvästi.`
      : `Lukema ${count} ja ${sessions} ${sessions === 1 ? 'tallennettu istunto' : 'tallennettua istuntoa'} poistetaan pysyvästi.`,

  historyEmptyTitle: 'Ei vielä istuntoja',
  historyEmptyHint: 'Nollaa laskuri, niin sen istunto tallentuu tänne.',
  sessionRow: (when, count, duration) => `${when} · ${count} ajassa ${duration}`,
  shareCsv: 'Jaa CSV',
  runningNow: 'Laskenta käynnissä',

  settingsTitle: 'Asetukset',
  counting: 'Laskeminen',
  tapClick: 'Napautusvärinä',
  tapClickHint: 'Kevyt värinä jokaisella laskulla.',
  keepAwake: 'Pidä näyttö päällä',
  keepAwakeHint: 'Kun laskuri on auki.',
  data: 'Omat tiedot',
  exportAll: 'Vie kaikki',
  exportHint: 'Kaikki istunnot CSV-tiedostona taulukkolaskentaan.',
  about: 'Tietoja',
  privacy: 'Tietosuoja',
  support: 'Tuki',
  terms: 'Käyttöehdot',
  footer: 'Ei mainoksia eikä tiliä. Toimii ilman verkkoa.',
  unreadable: 'Tallennettuja tietoja ei voitu lukea. Ne on siirretty sivuun, eikä niiden päälle ole kirjoitettu.',
  shareFailed: 'Tiedostoa ei voitu jakaa.',

  csv: {
    counter: 'Laskuri', started: 'Alkoi', ended: 'Päättyi', count: 'Lukema', taps: 'Napautukset', perMinute: 'Minuutissa',
    status: 'Tila', running: 'käynnissä', filed: 'tallennettu',
  },
};

export default s;
