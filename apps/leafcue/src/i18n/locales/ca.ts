import type { Strings } from '../types.ts';

const count = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;
const plants = (n: number): string => count(n, 'planta', 'plantes');
const days = (n: number): string => count(n, 'dia', 'dies');
const every = (n: number): string => (n === 1 ? 'cada dia' : `cada ${n} dies`);

const s: Strings = {
  today: 'Avui',
  addPlant: 'Afegeix planta',
  settings: 'Configuració',
  allWatered: 'Tot regat',
  nextUp: (name, due) => `Següent: ${name} · ${due.toLowerCase()}`,
  allWateredSpoken: (name, due) => `Tot regat. Següent: ${name}, ${due}`,
  needWater: (n) => (n === 1 ? 'planta necessita aigua' : 'plantes necessiten aigua'),
  needWaterSpoken: (n) => `${plants(n)} ${n === 1 ? 'necessita' : 'necessiten'} aigua avui`,
  waterAll: 'Rega-ho tot',
  waterOneSpoken: (name) => `Rega ${name}`,
  waterAllSpoken: (n) => (n === 1 ? 'Rega 1 planta' : `Rega les ${n} plantes`),
  waterNow: 'Rega ara',
  comingUp: 'Properament',
  yourPlants: 'Les teves plantes',
  due: (d) =>
    d < 0
      ? `${days(-d)} de retard`
      : d === 0
        ? 'Toca avui'
        : d === 1
          ? 'Demà'
          : `D’aquí a ${d} dies`,
  everyShort: (n) => (n === 1 ? 'cada dia' : `cada ${n} d`),
  rowSpoken: (name, due, n) => `${name}, ${due}, ${every(n)}`,
  water: 'Rega',
  snoozeDay: 'Ajorna un dia',
  rowHintActions: 'Obre la planta. Hi ha més accions disponibles.',
  rowHintEdit: 'Edita la planta',
  wateredTodaySpoken: (name) => `Has regat ${name} avui`,
  emptyTitle: 'Encara no hi ha plantes',
  emptyBody: 'Afegeix-ne una i rep un recordatori quan tingui set.',
  wateredOne: (name) => `Has regat ${name}`,
  wateredMany: (n) => `Has regat ${plants(n)}`,
  snoozedOne: (name) => `Has ajornat ${name}`,
  undo: 'Desfés',
  undoWatering: 'Desfés el reg',
  undoSnooze: 'Desfés l’ajornament',

  plant: 'Planta',
  editPlant: 'Edita la planta',
  newPlant: 'Planta nova',
  name: 'Nom',
  namePlaceholder: 'Monstera, alfàbrega…',
  plantName: 'Nom de la planta',
  livesIn: 'Ubicació',
  spots: {
    living: 'Sala d’estar',
    bedroom: 'Dormitori',
    kitchen: 'Cuina',
    bath: 'Bany',
    office: 'Despatx',
    outdoor: 'Exterior',
  },
  waterEvery: 'Rega cada',
  days,
  daysShort: (n) => `${n} d`,
  daysBetweenSpoken: 'Dies entre regs',
  lastWatered: 'Últim reg',
  ago: (n) => (n === 0 ? 'Avui' : n === 1 ? 'Ahir' : `Fa ${n} dies`),
  daysSinceSpoken: 'Dies des de l’últim reg',
  less: (what) => `Menys: ${what}`,
  more: (what) => `Més: ${what}`,
  recentWaterings: 'Regs recents',
  wateredOnSpoken: (dates) => `Regada: ${dates}`,
  habit: (n) => `Acostumes a regar ${every(n)} aproximadament`,
  useHabit: (n) => `Usa ${days(n)}`,
  nextWatering: 'Pròxim reg',
  save: 'Desa',
  removePlant: 'Elimina la planta',
  removeTitle: (name) => `Vols eliminar ${name}?`,
  removeBody: 'També se n’esborrarà l’historial de reg.',
  keep: 'Conserva',
  remove: 'Elimina',
  maxPlants: (max) => `Leafcue admet fins a ${max} plantes.`,
  couldNotSave: 'No s’ha pogut desar aquesta planta.',
  errName: 'Posa un nom a la planta.',
  errNameLong: (max) => `El nom ha de tenir menys de ${max} caràcters.`,
  errSpot: 'Tria on és la planta.',
  errInterval: (min, max) => `Rega cada ${min}–${max} dies.`,
  errDay: 'Tria una data vàlida per a l’últim reg.',
  errFuture: 'L’últim reg no pot ser en el futur.',

  reminders: 'Recordatoris',
  wateringReminders: 'Recordatoris de reg',
  remindersHint: 'Un avís cada dia de reg.',
  remindAt: 'Avisa’m a les',
  reminderTime: 'Hora del recordatori',
  notificationsOffTitle: 'Notificacions desactivades',
  notificationsOffBody:
    'Permet les notificacions de Leafcue a Configuració per rebre recordatoris de reg.',
  notNow: 'Ara no',
  openSettings: 'Obre Configuració',
  data: 'Dades',
  saveBackup: 'Desa còpia',
  restoreBackup: 'Restaura còpia',
  saveBackupDialog: 'Desa la còpia de Leafcue',
  about: 'Quant a',
  privacy: 'Privadesa',
  support: 'Assistència',
  deleteAllPlants: 'Elimina les plantes',
  deleteAllTitle: 'Vols eliminar totes les plantes?',
  deleteAllBody: (n) =>
    n === 1
      ? 'S’eliminaran 1 planta i el seu historial de reg. Aquesta acció no es pot desfer.'
      : `S’eliminaran ${n} plantes i el seu historial de reg. Aquesta acció no es pot desfer.`,
  cancel: 'Cancel·la',
  deleteAll: 'Elimina-ho tot',
  nothingToBackUp: 'Res per copiar',
  addFirst: 'Primer afegeix una planta.',
  couldNotSaveBackup: 'No s’ha pogut desar',
  tryAgain: 'Torna-ho a provar.',
  couldNotRestore: 'No s’ha pogut restaurar',
  couldNotRead: 'No s’ha pogut llegir aquest fitxer.',
  nothingToRestore: 'Res per restaurar',
  backupEmpty: 'Aquesta còpia no té plantes.',
  restoreTitle: (n) => `Vols restaurar ${plants(n)}?`,
  backupFrom: (date) => `Còpia del ${date}${date.endsWith('.') ? '' : '.'}`,
  restoreAdds: 'Les plantes de la còpia s’afegeixen a Leafcue.',
  restoreReplaces: (n) =>
    `${n === 1 ? 'Se substituirà la planta actual' : `Se substituiran les ${n} plantes actuals`}. Aquesta acció no es pot desfer.`,
  restore: 'Restaura',
  errNotBackup: 'Aquest fitxer no és una còpia de Leafcue.',
  errNewerBackup:
    'Aquesta còpia s’ha fet amb una versió més nova de Leafcue. Primer actualitza l’app.',
  errTooManyInBackup: (max) => `Una còpia pot contenir fins a ${max} plantes.`,
  errDamagedBackup:
    'Algunes plantes d’aquesta còpia estan malmeses, així que no s’ha restaurat res.',
  errBackupTooLarge: 'Aquest fitxer és massa gran per ser una còpia de Leafcue.',
  errSharing: 'Aquest dispositiu no permet compartir fitxers.',
  footer: (version) =>
    `Leafcue ${version} · Sense anuncis ni compte. Les plantes es queden en aquest dispositiu.`,

  remindOneTitle: (name) => `${name} necessita aigua`,
  remindOneDue: (n) => `Toca avui · ${every(n)}`,
  remindOneLate: 'Encara espera aigua',
  remindManyTitle: (n) => `${plants(n)} ${n === 1 ? 'necessita' : 'necessiten'} aigua`,
  remindManyBody: (names, more) => (more > 0 ? `${names} i ${more} més` : names),
};

export default s;
