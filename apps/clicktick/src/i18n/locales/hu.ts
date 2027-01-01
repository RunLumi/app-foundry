import type { Strings } from '../types.ts';

const s: Strings = {
  color: { brass: 'Sárgaréz', signal: 'Piros', teal: 'Pávakék', cobalt: 'Kék', moss: 'Zöld', plum: 'Szilvakék' },

  countersTitle: 'Számlálók',
  addCounter: 'Számláló hozzáadása',
  defaultName: 'Számláló',
  emptyTitle: 'Számolj bármit',
  emptyHint: 'Belépők, körök, ismétlések, sorok. Mindegyik egy koppintás.',
  openSettings: 'Beállítások',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count}, cél: ${goal}`),
  openHint: 'Megnyitja a számlálót.',
  goalShort: (goal) => `Cél: ${goal}`,

  back: 'Vissza',
  plateHint: (step) => `Koppints bárhová a hozzáadáshoz: ${step}. Az érték módosításához húzd fel vagy le az ujjad.`,
  minus: (step) => `Levonás: ${step}`,
  undo: 'Utolsó koppintás visszavonása',
  edit: 'Számláló szerkesztése',
  history: 'Előzmények',
  reset: 'Nullázás',
  resetHint: 'Tartsd nyomva a nullázáshoz',
  savedToHistory: 'Mentve az előzményekbe',
  undoReset: 'Visszavonás',
  goalReached: 'Cél elérve',
  pace: (perMinute) => `${perMinute} percenként`,
  lastMinute: (n) => `${n} az utolsó percben`,
  sinceLast: (clock) => `Utolsó koppintás: ${clock} ideje`,
  sessionTime: (clock) => `Munkamenet: ${clock}`,
  notStarted: 'Koppints a számolás indításához',
  atLimit: 'Ez a legnagyobb számolható érték.',

  editTitle: 'Számláló szerkesztése',
  name: 'Név',
  step: 'Lépésköz',
  stepSpoken: (n) => `Lépésköz: ${n}`,
  goal: 'Cél',
  noGoal: 'Nincs cél',
  goalValue: (n) => `Cél: ${n}`,
  lessGoal: 'Cél csökkentése',
  moreGoal: 'Cél növelése',
  colorLabel: 'Szín',
  save: 'Mentés',
  cancel: 'Mégse',
  deleteCounter: 'Törlés',
  deleteTitle: (name) => `Törlöd ezt: ${name}?`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `A számláló értéke (${count}) végleg elvész.`
      : `A számláló értéke (${count}) és ${sessions} mentett munkamenet végleg elvész.`,

  historyEmptyTitle: 'Még nincs munkamenet',
  historyEmptyHint: 'Nullázz le egy számlálót, és a munkamenete ide kerül.',
  sessionRow: (when, count, duration) => `${when} · ${count}, időtartam: ${duration}`,
  shareCsv: 'CSV megosztása',
  runningNow: 'Számolás folyamatban',

  settingsTitle: 'Beállítások',
  counting: 'Számolás',
  tapClick: 'Rezgés koppintáskor',
  tapClickHint: 'Enyhe rezgés minden számolásnál.',
  keepAwake: 'Kijelző ébren tartása',
  keepAwakeHint: 'Amíg egy számláló nyitva van.',
  data: 'Adataid',
  exportAll: 'Összes exportálása',
  exportHint: 'Minden munkamenet CSV-fájlban, táblázatkezelőhöz.',
  about: 'Névjegy',
  privacy: 'Adatvédelem',
  support: 'Támogatás',
  terms: 'Felhasználási feltételek',
  footer: 'Nincs reklám, nincs fiók. Internet nélkül is működik.',
  unreadable: 'A mentett adatokat nem sikerült beolvasni. Félretettük őket, és semmit nem írtunk rájuk.',
  shareFailed: 'A fájlt nem sikerült megosztani.',

  csv: {
    counter: 'Számláló', started: 'Kezdés', ended: 'Befejezés', count: 'Érték', taps: 'Koppintások', perMinute: 'Percenként',
    status: 'Állapot', running: 'folyamatban', filed: 'mentve',
  },
};

export default s;
