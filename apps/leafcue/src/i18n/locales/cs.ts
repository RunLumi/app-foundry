import type { Strings } from '../types.ts';

const pl = (n: number, one: string, few: string, many: string): string =>
  n === 1 ? one : n >= 2 && n <= 4 ? few : many;
const dayCount = (n: number): string => `${n} ${pl(n, 'den', 'dny', 'dní')}`;
const plantCount = (n: number): string => `${n} ${pl(n, 'rostlinu', 'rostliny', 'rostlin')}`;
const every = (n: number): string => (n === 1 ? 'každý den' : `jednou za ${dayCount(n)}`);

const s: Strings = {
  today: 'Dnes',
  addPlant: 'Přidat rostlinu',
  settings: 'Nastavení',
  allWatered: 'Vše zalito',
  nextUp: (name, due) => `Další: ${name} · ${due.toLowerCase()}`,
  allWateredSpoken: (name, due) => `Vše zalito. Další: ${name}, ${due}`,
  needWater: (n) =>
    pl(n, 'rostlina potřebuje zalít', 'rostliny potřebují zalít', 'rostlin potřebuje zalít'),
  needWaterSpoken: (n) => `Dnes je potřeba zalít ${plantCount(n)}`,
  waterAll: 'Zalít vše',
  waterOneSpoken: (name) => `Zalít: ${name}`,
  waterAllSpoken: (n) => (n === 1 ? 'Zalít 1 rostlinu' : `Zalít všechny rostliny (${n})`),
  waterNow: 'Zalít teď',
  comingUp: 'Brzy',
  yourPlants: 'Vaše rostliny',
  due: (d) =>
    d < 0
      ? `${dayCount(-d)} po termínu`
      : d === 0
        ? 'Zalít dnes'
        : d === 1
          ? 'Zítra'
          : `Za ${dayCount(d)}`,
  everyShort: (n) => `po ${n} d.`,
  rowSpoken: (name, due, n) => `${name}, ${due}, ${every(n)}`,
  water: 'Zalít',
  snoozeDay: 'Odložit o den',
  rowHintActions: 'Otevře rostlinu. K dispozici jsou další akce.',
  rowHintEdit: 'Upravit rostlinu',
  wateredTodaySpoken: (name) => `${name}: dnes zalito`,
  emptyTitle: 'Zatím žádné rostliny',
  emptyBody: 'Přidejte rostlinu a dostanete připomínku, až bude potřebovat vodu.',
  wateredOne: (name) => `Zalito: ${name}`,
  wateredMany: (n) => `Zalito: ${n} ${pl(n, 'rostlina', 'rostliny', 'rostlin')}`,
  snoozedOne: (name) => `Odloženo: ${name}`,
  undo: 'Zpět',
  undoWatering: 'Vrátit zalití',
  undoSnooze: 'Vrátit odložení',

  plant: 'Rostlina',
  editPlant: 'Upravit rostlinu',
  newPlant: 'Nová rostlina',
  name: 'Název',
  namePlaceholder: 'Monstera, bazalka…',
  plantName: 'Název rostliny',
  livesIn: 'Umístění',
  spots: {
    living: 'Obývací pokoj',
    bedroom: 'Ložnice',
    kitchen: 'Kuchyně',
    bath: 'Koupelna',
    office: 'Pracovna',
    outdoor: 'Venku',
  },
  waterEvery: 'Interval zálivky',
  days: dayCount,
  daysShort: (n) => `${n} d.`,
  daysBetweenSpoken: 'Počet dní mezi zálivkami',
  lastWatered: 'Poslední zálivka',
  ago: (n) => (n === 0 ? 'Dnes' : n === 1 ? 'Včera' : `Před ${n} dny`),
  daysSinceSpoken: 'Počet dní od poslední zálivky',
  less: (what) => `Méně: ${what}`,
  more: (what) => `Více: ${what}`,
  recentWaterings: 'Nedávné zálivky',
  wateredOnSpoken: (days) => `Dny zálivky: ${days}`,
  habit: (n) => `Zaléváte přibližně ${every(n)}`,
  useHabit: (n) => `Použít ${dayCount(n)}`,
  nextWatering: 'Další zálivka',
  save: 'Uložit',
  removePlant: 'Odstranit rostlinu',
  removeTitle: (name) => `Odstranit „${name}“?`,
  removeBody: 'Smaže se i historie zálivek.',
  keep: 'Ponechat',
  remove: 'Odstranit',
  maxPlants: (max) =>
    `Do Leafcue se vejde nejvýše ${max} ${pl(max, 'rostlina', 'rostliny', 'rostlin')}.`,
  couldNotSave: 'Rostlinu se nepodařilo uložit.',
  errName: 'Pojmenujte rostlinu.',
  errNameLong: (max) => `Název musí mít méně než ${max} ${pl(max, 'znak', 'znaky', 'znaků')}.`,
  errSpot: 'Vyberte, kde rostlina stojí.',
  errInterval: (min, max) => `Interval zálivky je ${min}–${max} dní.`,
  errDay: 'Vyberte platný den poslední zálivky.',
  errFuture: 'Poslední zálivka nemůže být v budoucnosti.',

  reminders: 'Připomínky',
  wateringReminders: 'Připomínky zálivky',
  remindersHint: 'Jedno upozornění v každý den zálivky.',
  remindAt: 'Připomenout v',
  reminderTime: 'Čas připomínky',
  notificationsOffTitle: 'Oznámení jsou vypnutá',
  notificationsOffBody:
    'Chcete-li dostávat připomínky zálivky, povolte v Nastavení oznámení pro Leafcue.',
  notNow: 'Teď ne',
  openSettings: 'Otevřít Nastavení',
  data: 'Data',
  saveBackup: 'Uložit zálohu',
  restoreBackup: 'Obnovit zálohu',
  saveBackupDialog: 'Uložit zálohu Leafcue',
  about: 'O aplikaci',
  privacy: 'Soukromí',
  support: 'Podpora',
  deleteAllPlants: 'Smazat všechny rostliny',
  deleteAllTitle: 'Smazat všechny rostliny?',
  deleteAllBody: (n) =>
    `Smažou se rostliny (${n}) a jejich historie zálivek. Tuto akci nelze vrátit zpět.`,
  cancel: 'Zrušit',
  deleteAll: 'Smazat vše',
  nothingToBackUp: 'Není co zálohovat',
  addFirst: 'Nejdřív přidejte rostlinu.',
  couldNotSaveBackup: 'Zálohu se nepodařilo uložit',
  tryAgain: 'Zkuste to znovu.',
  couldNotRestore: 'Obnovení se nezdařilo',
  couldNotRead: 'Tento soubor se nepodařilo přečíst.',
  nothingToRestore: 'Není co obnovit',
  backupEmpty: 'Tato záloha neobsahuje žádné rostliny.',
  restoreTitle: (n) => `Obnovit ${plantCount(n)}?`,
  backupFrom: (date) => `Záloha z data ${date}.`,
  restoreAdds: 'Rostliny ze zálohy se přidají do Leafcue.',
  restoreReplaces: (n) =>
    n === 1
      ? 'Vaše současná rostlina bude nahrazena. Tuto akci nelze vrátit zpět.'
      : `Vaše současné rostliny (${n}) budou nahrazeny. Tuto akci nelze vrátit zpět.`,
  restore: 'Obnovit',
  errNotBackup: 'Tento soubor není záloha Leafcue.',
  errNewerBackup: 'Tuto zálohu vytvořila novější verze Leafcue. Nejdřív aplikaci aktualizujte.',
  errTooManyInBackup: (max) =>
    `Záloha může obsahovat nejvýše ${max} ${pl(max, 'rostlinu', 'rostliny', 'rostlin')}.`,
  errDamagedBackup: 'Některé rostliny v této záloze jsou poškozené, takže se nic neobnovilo.',
  errBackupTooLarge: 'Tento soubor je na zálohu Leafcue příliš velký.',
  errSharing: 'Sdílení souborů není na tomto zařízení dostupné.',
  footer: (version) =>
    `Leafcue ${version} · Bez reklam a účtu. Rostliny zůstávají v tomto zařízení.`,

  remindOneTitle: (name) => `${name}: čas zalít`,
  remindOneDue: (n) => `Zalít dnes · ${every(n)}`,
  remindOneLate: 'Stále čeká na vodu',
  remindManyTitle: (n) =>
    `${n} ${pl(n, 'rostlina potřebuje', 'rostliny potřebují', 'rostlin potřebuje')} zalít`,
  remindManyBody: (names, more) => (more > 0 ? `${names} a další (${more})` : names),
};

export default s;
